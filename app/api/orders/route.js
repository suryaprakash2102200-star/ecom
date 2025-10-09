import { NextResponse } from 'next/server';
import { getPool } from '../../../lib/database';

export async function POST(request) {
  try {
    const { 
      shipping_address, 
      payment_method, 
      transaction_id,
      items 
    } = await request.json();

    if (!shipping_address || !payment_method || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Generate order number
      const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;

      // Calculate totals
      const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const discount = subtotal * 0.05; // 5% discount
      const totalAmount = subtotal - discount;

      // Create order
      const orderResult = await client.query(
        `INSERT INTO orders (order_number, shipping_address, payment_method, transaction_id, subtotal, discount, total_amount, status, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', NOW(), NOW())
         RETURNING *`,
        [orderNumber, JSON.stringify(shipping_address), payment_method, transaction_id, subtotal, discount, totalAmount]
      );

      const order = orderResult.rows[0];

      // Create order items
      for (const item of items) {
        await client.query(
          `INSERT INTO order_items (order_id, product_id, quantity, price, created_at)
           VALUES ($1, $2, $3, $4, NOW())`,
          [order.id, item.product_id, item.quantity, item.price]
        );
      }

      await client.query('COMMIT');

      return NextResponse.json({
        message: 'Order created successfully',
        order_id: order.id,
        order_number: order.order_number
      }, { status: 201 });

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const offset = (page - 1) * limit;

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      let query = `
        SELECT o.*, 
               json_agg(
                 json_build_object(
                   'id', oi.id,
                   'product_id', oi.product_id,
                   'quantity', oi.quantity,
                   'price', oi.price,
                   'name', p.name,
                   'images', p.images
                 )
               ) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
      `;

      const params = [];
      let paramCount = 1;

      if (userId) {
        query += ` WHERE o.user_id = $${paramCount}`;
        params.push(userId);
        paramCount++;
      }

      query += ` GROUP BY o.id ORDER BY o.created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
      params.push(limit, offset);

      const result = await client.query(query, params);

      return NextResponse.json({
        orders: result.rows
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}