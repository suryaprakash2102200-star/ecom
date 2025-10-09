-- CareQ Figma-Based Categories and Products (Fixed)
-- Run this in Supabase SQL Editor

-- 1. Add healthcare categories (matching Figma exactly)
-- First check if categories exist, then insert if they don't
INSERT INTO categories (name, description) 
SELECT 'Organic Products', 'Natural and organic health products'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Organic Products');

INSERT INTO categories (name, description) 
SELECT 'Supplements', 'Dietary supplements and vitamins'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Supplements');

INSERT INTO categories (name, description) 
SELECT 'Personal Care', 'Personal hygiene and care products'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Personal Care');

-- 2. Add products exactly as shown in Figma
-- Organic Hand Sanitizer
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Organic Hand Sanitizer', 'Natural hand sanitizer with 70% alcohol content for effective germ protection', 159.00, 139.00, 
       (SELECT id FROM categories WHERE name = 'Organic Products' LIMIT 1), 100, '["/uploads/hand-sanitizer.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Organic Hand Sanitizer');

-- Daily Probiotic
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Daily Probiotic', 'Probiotic supplement for gut health and digestive wellness', 159.00, 139.00, 
       (SELECT id FROM categories WHERE name = 'Supplements' LIMIT 1), 200, '["/uploads/probiotic.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Daily Probiotic');

-- Natural Toothpaste
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Natural Toothpaste', 'Fluoride-free natural toothpaste with mint flavor', 199.00, 179.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 150, '["/uploads/toothpaste.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Natural Toothpaste');

-- Eco-Friendly Soap
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Eco-Friendly Soap', 'Organic soap bar made with natural ingredients', 159.00, 139.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 120, '["/uploads/soap.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Eco-Friendly Soap');

-- Organic Sunscreen
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Organic Sunscreen', 'Natural SPF 30 sunscreen for daily protection', 199.00, 179.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 80, '["/uploads/sunscreen.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Organic Sunscreen');

-- Natural Deodorant
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Natural Deodorant', 'Aluminum-free deodorant with natural fragrance', 159.00, 139.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 90, '["/uploads/deodorant.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Natural Deodorant');

-- Herbal Body Wash
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Herbal Body Wash', 'Natural body wash infused with herbal extracts', 199.00, 179.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 110, '["/uploads/body-wash.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Herbal Body Wash');

-- Eco-Friendly Lotion
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images)
SELECT 'Eco-Friendly Lotion', 'Organic moisturizing lotion for all skin types', 159.00, 139.00, 
       (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 95, '["/uploads/lotion.jpg"]'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Eco-Friendly Lotion');

-- 3. Add testimonials as shown in Figma
INSERT INTO testimonials (customer_name, body, rating, is_approved)
SELECT 'Dr. Sarah Johnson', 'Excellent products and fast delivery. Highly recommended for healthcare professionals.', 5, true
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE customer_name = 'Dr. Sarah Johnson');

INSERT INTO testimonials (customer_name, body, rating, is_approved)
SELECT 'Nurse Priya Patel', 'Great quality organic products. The customer service is outstanding.', 5, true
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE customer_name = 'Nurse Priya Patel');

INSERT INTO testimonials (customer_name, body, rating, is_approved)
SELECT 'Dr. Rajesh Kumar', 'Reliable supplier for our clinic. Products are always fresh and authentic.', 4, true
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE customer_name = 'Dr. Rajesh Kumar');
