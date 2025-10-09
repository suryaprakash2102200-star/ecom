import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';

export async function POST(request) {
  try {
    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      // Create offers table
      await client.query(`
        CREATE TABLE IF NOT EXISTS offers (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          subtitle VARCHAR(255),
          description TEXT,
          discount_percentage INTEGER,
          discount_amount DECIMAL(10,2),
          start_date TIMESTAMP NOT NULL,
          end_date TIMESTAMP NOT NULL,
          is_active BOOLEAN DEFAULT true,
          background_color VARCHAR(7) DEFAULT '#1e40af',
          accent_color VARCHAR(7) DEFAULT '#fbbf24',
          icon_type VARCHAR(50) DEFAULT 'diya',
          button_text VARCHAR(100) DEFAULT 'SHOP NOW',
          button_color VARCHAR(7) DEFAULT '#1e40af',
          image_url VARCHAR(500),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `);

      // Insert sample offers (only if table is empty)
      const countResult = await client.query('SELECT COUNT(*) FROM offers');
      const count = parseInt(countResult.rows[0].count, 10);

      if (count === 0) {
        await client.query(`
          INSERT INTO offers (title, subtitle, description, discount_percentage, start_date, end_date, background_color, accent_color, icon_type, button_text) VALUES
          ('DIWALI BIGGEST SALE', 'OFFERS', 'Get upto 60% off on all products', 60, '2024-10-20 00:00:00', '2024-11-15 23:59:59', '#1e40af', '#fbbf24', 'diya', 'SHOP NOW'),
          ('PONGAL SPECIAL', 'FESTIVAL OFFERS', 'Celebrate Pongal with amazing deals', 50, '2024-01-10 00:00:00', '2024-01-20 23:59:59', '#059669', '#f59e0b', 'rice', 'SHOP NOW'),
          ('CHRISTMAS SALE', 'HOLIDAY OFFERS', 'Merry Christmas with special discounts', 45, '2024-12-20 00:00:00', '2024-12-31 23:59:59', '#dc2626', '#fbbf24', 'christmas-tree', 'SHOP NOW'),
          ('NEW YEAR SALE', 'NEW YEAR OFFERS', 'Start the year with great savings', 40, '2024-12-30 00:00:00', '2025-01-15 23:59:59', '#7c3aed', '#fbbf24', 'gift', 'SHOP NOW'),
          ('SUMMER SALE', 'SEASONAL OFFERS', 'Beat the heat with cool deals', 35, '2025-04-01 00:00:00', '2025-06-30 23:59:59', '#0891b2', '#fbbf24', 'sun', 'SHOP NOW'),
          ('MONSOON SALE', 'RAINY SEASON OFFERS', 'Stay healthy this monsoon', 30, '2025-07-01 00:00:00', '2025-09-30 23:59:59', '#0ea5e9', '#fbbf24', 'umbrella', 'SHOP NOW')
        `);
      }

      // Create function to get current active offer
      await client.query(`
        CREATE OR REPLACE FUNCTION get_current_offer()
        RETURNS TABLE (
          id INTEGER,
          title VARCHAR(255),
          subtitle VARCHAR(255),
          description TEXT,
          discount_percentage INTEGER,
          background_color VARCHAR(7),
          accent_color VARCHAR(7),
          icon_type VARCHAR(50),
          button_text VARCHAR(100),
          button_color VARCHAR(7),
          image_url VARCHAR(500)
        ) AS $$
        BEGIN
          RETURN QUERY
          SELECT 
            o.id,
            o.title,
            o.subtitle,
            o.description,
            o.discount_percentage,
            o.background_color,
            o.accent_color,
            o.icon_type,
            o.button_text,
            o.button_color,
            o.image_url
          FROM offers o
          WHERE o.is_active = true 
          AND o.start_date <= NOW() 
          AND o.end_date >= NOW()
          ORDER BY o.created_at DESC
          LIMIT 1;
        END;
        $$ LANGUAGE plpgsql;
      `);

      return NextResponse.json({
        message: 'Offers table created successfully',
        offersCount: count === 0 ? 6 : count
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Setup offers error:', error);
    return NextResponse.json(
      { error: 'Failed to setup offers table' },
      { status: 500 }
    );
  }
}
