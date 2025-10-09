-- CareQ Figma-Based Categories and Products
-- Run this in Supabase SQL Editor

-- 1. Add healthcare categories (matching Figma exactly)
INSERT INTO categories (name, description) VALUES 
('Organic Products', 'Natural and organic health products'),
('Supplements', 'Dietary supplements and vitamins'),
('Personal Care', 'Personal hygiene and care products')
ON CONFLICT (name) DO NOTHING;

-- 2. Add products exactly as shown in Figma
INSERT INTO products (name, description, price, discount_price, category_id, stock_quantity, images) VALUES
-- Organic Products Category
('Organic Hand Sanitizer', 'Natural hand sanitizer with 70% alcohol content for effective germ protection', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Organic Products' LIMIT 1), 100, '["/uploads/hand-sanitizer.jpg"]'),

-- Supplements Category  
('Daily Probiotic', 'Probiotic supplement for gut health and digestive wellness', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Supplements' LIMIT 1), 200, '["/uploads/probiotic.jpg"]'),

-- Personal Care Category
('Natural Toothpaste', 'Fluoride-free natural toothpaste with mint flavor', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 150, '["/uploads/toothpaste.jpg"]'),

('Eco-Friendly Soap', 'Organic soap bar made with natural ingredients', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 120, '["/uploads/soap.jpg"]'),

('Organic Sunscreen', 'Natural SPF 30 sunscreen for daily protection', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 80, '["/uploads/sunscreen.jpg"]'),

('Natural Deodorant', 'Aluminum-free deodorant with natural fragrance', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 90, '["/uploads/deodorant.jpg"]'),

('Herbal Body Wash', 'Natural body wash infused with herbal extracts', 199.00, 179.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 110, '["/uploads/body-wash.jpg"]'),

('Eco-Friendly Lotion', 'Organic moisturizing lotion for all skin types', 159.00, 139.00, 
 (SELECT id FROM categories WHERE name = 'Personal Care' LIMIT 1), 95, '["/uploads/lotion.jpg"]')
ON CONFLICT (name) DO NOTHING;

-- 3. Add testimonials as shown in Figma
INSERT INTO testimonials (customer_name, body, rating, is_approved) VALUES
('Dr. Sarah Johnson', 'Excellent products and fast delivery. Highly recommended for healthcare professionals.', 5, true),
('Nurse Priya Patel', 'Great quality organic products. The customer service is outstanding.', 5, true),
('Dr. Rajesh Kumar', 'Reliable supplier for our clinic. Products are always fresh and authentic.', 4, true)
ON CONFLICT (customer_name) DO NOTHING;
