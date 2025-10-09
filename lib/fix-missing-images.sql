-- Fix missing image URLs in products table
-- This will set image URLs to null for products with missing images

UPDATE products 
SET images = NULL 
WHERE images::text LIKE '%/uploads/%';

-- Alternative: Set to empty array
-- UPDATE products 
-- SET images = '[]'::jsonb 
-- WHERE images::text LIKE '%/uploads/%';

-- Check the results
SELECT id, name, images FROM products WHERE images IS NOT NULL;
