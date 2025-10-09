import { NextResponse } from 'next/server';
import { getPool } from '../../../lib/database';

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
      // Update products with missing image URLs to null
      const result = await client.query(`
        UPDATE products 
        SET images = NULL 
        WHERE images::text LIKE '%/uploads/%'
        RETURNING id, name
      `);

      return NextResponse.json({
        message: 'Fixed missing image URLs',
        updatedProducts: result.rows.length,
        products: result.rows
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Fix images error:', error);
    return NextResponse.json(
      { error: 'Failed to fix image URLs' },
      { status: 500 }
    );
  }
}
