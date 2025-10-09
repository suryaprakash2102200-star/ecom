-- CareQ E-commerce Database Schema
-- Run this in your Supabase SQL editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (updated for dealers)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone VARCHAR(20),
    business_name VARCHAR(255),
    gst_number VARCHAR(50),
    billing_address TEXT,
    role VARCHAR(50) DEFAULT 'customer' CHECK (role IN ('customer', 'dealer', 'admin')),
    dealer_id VARCHAR(50) UNIQUE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Dealer subscriptions table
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

-- Dealer bills table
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

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Products table (updated)
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    discount_price DECIMAL(10,2),
    category_id INTEGER REFERENCES categories(id),
    seller_id INTEGER REFERENCES users(id),
    stock_quantity INTEGER DEFAULT 0,
    images JSONB DEFAULT '[]',
    specifications JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Orders table (updated)
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    shipping_address JSONB NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    transaction_id VARCHAR(255),
    subtotal DECIMAL(10,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
    tracking_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, product_id)
);

-- Wishlist table
CREATE TABLE IF NOT EXISTS wishlist (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, product_id)
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255),
    body TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    location VARCHAR(255),
    is_approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample data
INSERT INTO categories (name, description) VALUES
('Organic Products', 'Natural and organic health products'),
('Supplements', 'Dietary supplements and vitamins'),
('Personal Care', 'Personal hygiene and care products'),
('Herbal Remedies', 'Traditional herbal medicines'),
('Medical Devices', 'Healthcare and medical equipment'),
('Wellness & Fitness', 'Fitness and wellness products');

-- Insert sample products
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images) VALUES
('Organic Hand Sanitizer', 'Natural hand sanitizer with 70% alcohol', 159.00, 139.00, 1, 100, '["/uploads/hand-sanitizer.jpg"]'),
('Natural Toothpaste', 'Fluoride-free natural toothpaste', 199.00, 179.00, 3, 150, '["/uploads/toothpaste.jpg"]'),
('Daily Probiotic', 'Probiotic supplement for gut health', 159.00, 139.00, 2, 200, '["/uploads/probiotic.jpg"]'),
('Eco-Friendly Soap', 'Organic soap bar', 159.00, 139.00, 3, 120, '["/uploads/soap.jpg"]'),
('Organic Sunscreen', 'Natural SPF 30 sunscreen', 199.00, 179.00, 3, 80, '["/uploads/sunscreen.jpg"]'),
('Natural Deodorant', 'Aluminum-free deodorant', 159.00, 139.00, 3, 90, '["/uploads/deodorant.jpg"]'),
('Herbal Body Wash', 'Natural body wash with herbs', 199.00, 179.00, 3, 110, '["/uploads/body-wash.jpg"]'),
('Eco-Friendly Lotion', 'Organic moisturizing lotion', 159.00, 139.00, 3, 95, '["/uploads/lotion.jpg"]');

-- Insert sample testimonials
INSERT INTO testimonials (customer_name, body, rating, location, is_approved) VALUES
('Dr. Sarah Johnson', 'Excellent products and fast delivery. Highly recommended for healthcare professionals.', 5, 'Mumbai, India', true),
('Nurse Priya Patel', 'Great quality organic products. The customer service is outstanding.', 5, 'Delhi, India', true),
('Dr. Rajesh Kumar', 'Reliable supplier for our clinic. Products are always fresh and authentic.', 4, 'Bangalore, India', true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_cart_user ON cart(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_dealer_subscriptions_updated_at BEFORE UPDATE ON dealer_subscriptions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_dealer_bills_updated_at BEFORE UPDATE ON dealer_bills FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
