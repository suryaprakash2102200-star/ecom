-- CareQ Database Migrations
-- Run these in your Supabase SQL editor if you have an existing database

-- 1. Add new columns to users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS business_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS gst_number VARCHAR(50),
ADD COLUMN IF NOT EXISTS billing_address TEXT,
ADD COLUMN IF NOT EXISTS dealer_id VARCHAR(50) UNIQUE,
ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'customer' CHECK (role IN ('customer', 'dealer', 'admin'));

-- 2. Create dealer_subscriptions table
CREATE TABLE IF NOT EXISTS dealer_subscriptions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    plan_type VARCHAR(20) NOT NULL CHECK (plan_type IN ('monthly', 'yearly')),
    billing_address TEXT,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Create dealer_bills table
CREATE TABLE IF NOT EXISTS dealer_bills (
    id SERIAL PRIMARY KEY,
    dealer_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    customer_name VARCHAR(255) NOT NULL,
    purchase_date DATE NOT NULL,
    total_items INTEGER NOT NULL,
    listed_items TEXT,
    total_amount DECIMAL(10,2) NOT NULL,
    payment_mode VARCHAR(50) NOT NULL,
    bill_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'cancelled')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 4. Update orders table
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS shipping_address JSONB,
ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50),
ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS subtotal DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS discount DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100);

-- 5. Update products table
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]',
ADD COLUMN IF NOT EXISTS specifications JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS seller_id INTEGER REFERENCES users(id);

-- 6. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_dealer_id ON users(dealer_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_seller ON products(seller_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_dealer_subscriptions_user ON dealer_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_dealer_bills_dealer ON dealer_bills(dealer_id);

-- 7. Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 8. Create triggers for updated_at (only if they don't exist)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_users_updated_at') THEN
        CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_products_updated_at') THEN
        CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_orders_updated_at') THEN
        CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_dealer_subscriptions_updated_at') THEN
        CREATE TRIGGER update_dealer_subscriptions_updated_at BEFORE UPDATE ON dealer_subscriptions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_dealer_bills_updated_at') THEN
        CREATE TRIGGER update_dealer_bills_updated_at BEFORE UPDATE ON dealer_bills FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END $$;

-- 9. Insert sample data if tables are empty
INSERT INTO categories (name, description) 
SELECT * FROM (VALUES 
    ('Organic Products', 'Natural and organic health products'),
    ('Supplements', 'Dietary supplements and vitamins'),
    ('Personal Care', 'Personal hygiene and care products'),
    ('Herbal Remedies', 'Traditional herbal medicines'),
    ('Medical Devices', 'Healthcare and medical equipment'),
    ('Wellness & Fitness', 'Fitness and wellness products')
) AS v(name, description)
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = v.name);

-- 10. Insert sample products if products table is empty
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT * FROM (VALUES 
    ('Organic Hand Sanitizer', 'Natural hand sanitizer with 70% alcohol', 159.00, 139.00, 1, 100, '["/uploads/hand-sanitizer.jpg"]'),
    ('Natural Toothpaste', 'Fluoride-free natural toothpaste', 199.00, 179.00, 3, 150, '["/uploads/toothpaste.jpg"]'),
    ('Daily Probiotic', 'Probiotic supplement for gut health', 159.00, 139.00, 2, 200, '["/uploads/probiotic.jpg"]'),
    ('Eco-Friendly Soap', 'Organic soap bar', 159.00, 139.00, 3, 120, '["/uploads/soap.jpg"]'),
    ('Organic Sunscreen', 'Natural SPF 30 sunscreen', 199.00, 179.00, 3, 80, '["/uploads/sunscreen.jpg"]'),
    ('Natural Deodorant', 'Aluminum-free deodorant', 159.00, 139.00, 3, 90, '["/uploads/deodorant.jpg"]'),
    ('Herbal Body Wash', 'Natural body wash with herbs', 199.00, 179.00, 3, 110, '["/uploads/body-wash.jpg"]'),
    ('Eco-Friendly Lotion', 'Organic moisturizing lotion', 159.00, 139.00, 3, 95, '["/uploads/lotion.jpg"]')
) AS v(name, description, price, discount_price, category_id, stock_quantity, images)
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = v.name);

-- 11. Insert sample testimonials if testimonials table is empty
INSERT INTO testimonials (customer_name, body, rating, location, is_approved)
SELECT * FROM (VALUES 
    ('Dr. Sarah Johnson', 'Excellent products and fast delivery. Highly recommended for healthcare professionals.', 5, 'Mumbai, India', true),
    ('Nurse Priya Patel', 'Great quality organic products. The customer service is outstanding.', 5, 'Delhi, India', true),
    ('Dr. Rajesh Kumar', 'Reliable supplier for our clinic. Products are always fresh and authentic.', 4, 'Bangalore, India', true)
) AS v(customer_name, body, rating, location, is_approved)
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE customer_name = v.customer_name);
