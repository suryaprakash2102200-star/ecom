# CareQ Database Setup Guide

## 🗄️ Database Schema Setup

### Option 1: Fresh Database (Recommended)
If you're starting with a new Supabase project:

1. **Go to your Supabase Dashboard**
2. **Navigate to SQL Editor**
3. **Copy and paste the entire content of `database-schema.sql`**
4. **Click "Run" to execute the schema**

### Option 2: Existing Database Migration
If you already have a database with some tables:

1. **Go to your Supabase Dashboard**
2. **Navigate to SQL Editor**
3. **Copy and paste the content of `database-migrations.sql`**
4. **Click "Run" to execute the migrations**

## 📋 What the Schema Includes

### **New Tables Created:**
- `dealer_subscriptions` - Dealer subscription plans
- `dealer_bills` - Dealer billing and invoice management
- Updated `users` table with dealer fields
- Updated `orders` table with shipping and payment info
- Updated `products` table with images and specifications

### **New Features Added:**
- **Dealer Management System**
- **Subscription Plans (Monthly/Yearly)**
- **Billing and Invoice System**
- **Enhanced Order Management**
- **Product Image Support**
- **User Role Management (Customer/Dealer/Admin)**

### **Sample Data Included:**
- 6 Product Categories
- 8 Sample Products
- 3 Customer Testimonials
- Proper indexes for performance

## 🔧 Environment Variables

Make sure these are set in your Supabase project:

```env
DATABASE_URL=your_supabase_connection_string
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_URL=your_domain
NEXTAUTH_SECRET=your_nextauth_secret
```

## 🚀 After Database Setup

1. **Test the APIs** - All endpoints should work
2. **Create Admin User** - Register an admin account
3. **Create Dealer Account** - Test dealer registration
4. **Add Products** - Use admin panel to manage products
5. **Test Orders** - Complete order flow

## 📊 Database Structure Overview

```
users (customers, dealers, admins)
├── dealer_subscriptions (dealer plans)
├── dealer_bills (dealer invoices)
├── orders (customer orders)
│   └── order_items (order details)
├── cart (shopping cart)
├── wishlist (saved products)
└── testimonials (customer reviews)

products
├── categories (product categories)
└── images (product photos)
```

## 🔍 Verification Queries

After setup, run these to verify everything works:

```sql
-- Check all tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check sample data
SELECT COUNT(*) as category_count FROM categories;
SELECT COUNT(*) as product_count FROM products;
SELECT COUNT(*) as testimonial_count FROM testimonials;

-- Check user roles
SELECT role, COUNT(*) FROM users GROUP BY role;
```

## 🛠️ Troubleshooting

### Common Issues:

1. **Permission Errors**: Make sure your Supabase user has proper permissions
2. **Foreign Key Errors**: Ensure all referenced tables exist first
3. **Duplicate Data**: The migration script handles existing data safely

### If Something Goes Wrong:

1. **Check Supabase Logs** in the dashboard
2. **Verify Table Structure** using the verification queries
3. **Re-run Migration** - The script is idempotent (safe to run multiple times)

## 📞 Support

If you encounter any issues:
1. Check the Supabase dashboard logs
2. Verify your connection string
3. Ensure all environment variables are set
4. Test individual queries in the SQL editor

The database is now ready to support all the features in your CareQ application! 🎉
