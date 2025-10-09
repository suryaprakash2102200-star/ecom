-- CareQ Schema Updates
-- Add dealer features to existing schema

-- 1. Update users table to add dealer fields
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS business_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS gst_number VARCHAR(50),
ADD COLUMN IF NOT EXISTS billing_address TEXT,
ADD COLUMN IF NOT EXISTS dealer_id VARCHAR(50) UNIQUE,
ADD COLUMN IF NOT EXISTS phone VARCHAR(15);

-- Update role check to include 'dealer'
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check 
CHECK (role IN ('customer', 'admin', 'seller', 'dealer'));

-- 2. Create dealer_subscriptions table
CREATE TABLE IF NOT EXISTS dealer_subscriptions (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    plan_type VARCHAR(20) NOT NULL CHECK (plan_type IN ('monthly', 'yearly')),
    billing_address TEXT,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create dealer_bills table
CREATE TABLE IF NOT EXISTS dealer_bills (
    id SERIAL PRIMARY KEY,
    dealer_id UUID REFERENCES users(id) ON DELETE CASCADE,
    customer_name VARCHAR(255) NOT NULL,
    purchase_date DATE NOT NULL,
    total_items INTEGER NOT NULL,
    listed_items TEXT,
    total_amount DECIMAL(10,2) NOT NULL,
    payment_mode VARCHAR(50) NOT NULL,
    bill_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Update orders table to add missing fields
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS subtotal DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS discount DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100);

-- 5. Create indexes for new tables
CREATE INDEX IF NOT EXISTS idx_users_dealer_id ON users(dealer_id);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_dealer_subscriptions_user ON dealer_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_dealer_bills_dealer ON dealer_bills(dealer_id);

-- 6. Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 7. Create triggers for updated_at (only if they don't exist)
DO $$
BEGIN
    -- Users trigger
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_users_updated_at') THEN
        CREATE TRIGGER update_users_updated_at 
        BEFORE UPDATE ON users 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    -- Products trigger
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_products_updated_at') THEN
        CREATE TRIGGER update_products_updated_at 
        BEFORE UPDATE ON products 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    -- Orders trigger
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_orders_updated_at') THEN
        CREATE TRIGGER update_orders_updated_at 
        BEFORE UPDATE ON orders 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    -- Dealer subscriptions trigger
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_dealer_subscriptions_updated_at') THEN
        CREATE TRIGGER update_dealer_subscriptions_updated_at 
        BEFORE UPDATE ON dealer_subscriptions 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    -- Dealer bills trigger
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_dealer_bills_updated_at') THEN
        CREATE TRIGGER update_dealer_bills_updated_at 
        BEFORE UPDATE ON dealer_bills 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END $$;

-- 8. Insert healthcare categories (update existing categories)
INSERT INTO categories (name, description) VALUES 
('Organic Products', 'Natural and organic health products'),
('Supplements', 'Dietary supplements and vitamins'),
('Personal Care', 'Personal hygiene and care products'),
('Herbal Remedies', 'Traditional herbal medicines'),
('Medical Devices', 'Healthcare and medical equipment'),
('Wellness & Fitness', 'Fitness and wellness products')
ON CONFLICT (name) DO NOTHING;

-- 9. Insert sample healthcare products
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images) VALUES
('Organic Hand Sanitizer', 'Natural hand sanitizer with 70% alcohol', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 100, '["/uploads/hand-sanitizer.jpg"]'),
('Natural Toothpaste', 'Fluoride-free natural toothpaste', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 150, '["/uploads/toothpaste.jpg"]'),
('Daily Probiotic', 'Probiotic supplement for gut health', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Supplements' LIMIT 1), 200, '["/uploads/probiotic.jpg"]'),
('Eco-Friendly Soap', 'Organic soap bar', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 120, '["/uploads/soap.jpg"]'),
('Organic Sunscreen', 'Natural SPF 30 sunscreen', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 80, '["/uploads/sunscreen.jpg"]'),
('Natural Deodorant', 'Aluminum-free deodorant', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 90, '["/uploads/deodorant.jpg"]'),
('Herbal Body Wash', 'Natural body wash with herbs', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 110, '["/uploads/body-wash.jpg"]'),
('Eco-Friendly Lotion', 'Organic moisturizing lotion', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 95, '["/uploads/lotion.jpg"]')
ON CONFLICT DO NOTHING;

-- 10. Insert sample testimonials
INSERT INTO testimonials (customer_name, body, rating, is_approved) VALUES
('Dr. Sarah Johnson', 'Excellent products and fast delivery. Highly recommended for healthcare professionals.', 5, true),
('Nurse Priya Patel', 'Great quality organic products. The customer service is outstanding.', 5, true),
('Dr. Rajesh Kumar', 'Reliable supplier for our clinic. Products are always fresh and authentic.', 4, true)
ON CONFLICT DO NOTHING;
