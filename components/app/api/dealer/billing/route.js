import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';

export async function POST(request) {
  try {
    const { 
      dealerId, 
      customerName, 
      purchaseDate, 
      totalItems, 
      listedItems, 
      totalAmount, 
      paymentMode 
    } = await request.json();

    if (!dealerId || !customerName || !totalAmount) {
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
      // Generate bill number
      const billNumber = `BILL-${Date.now().toString().slice(-8)}`;

      // Insert new bill
      const result = await client.query(
        `INSERT INTO dealer_bills (dealer_id, customer_name, purchase_date, total_items, listed_items, total_amount, payment_mode, bill_number, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
         RETURNING *`,
        [dealerId, customerName, purchaseDate, totalItems, listedItems, totalAmount, paymentMode, billNumber]
      );

      const bill = result.rows[0];

      return NextResponse.json({
        message: 'Bill created successfully',
        bill
      }, { status: 201 });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Create bill error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const dealerId = searchParams.get('dealerId');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const offset = (page - 1) * limit;

    if (!dealerId) {
      return NextResponse.json(
        { error: 'Dealer ID is required' },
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
      // Get total count
      const countResult = await client.query(
        'SELECT COUNT(*) FROM dealer_bills WHERE dealer_id = $1',
        [dealerId]
      );
      const total = parseInt(countResult.rows[0].count);

      // Get bills with pagination
      const result = await client.query(
        `SELECT * FROM dealer_bills 
         WHERE dealer_id = $1 
         ORDER BY created_at DESC 
         LIMIT $2 OFFSET $3`,
        [dealerId, limit, offset]
      );

      return NextResponse.json({
        bills: result.rows,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Get bills error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const { billId, ...updateData } = await request.json();

    if (!billId) {
      return NextResponse.json(
        { error: 'Bill ID is required' },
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
      // Build dynamic update query
      const updateFields = [];
      const values = [];
      let paramCount = 1;

      Object.entries(updateData).forEach(([key, value]) => {
        if (value !== undefined) {
          updateFields.push(`${key} = $${paramCount}`);
          values.push(value);
          paramCount++;
        }
      });

      if (updateFields.length === 0) {
        return NextResponse.json(
          { error: 'No fields to update' },
          { status: 400 }
        );
      }

      updateFields.push(`updated_at = NOW()`);
      values.push(billId);

      const result = await client.query(
        `UPDATE dealer_bills 
         SET ${updateFields.join(', ')} 
         WHERE id = $${paramCount} 
         RETURNING *`,
        values
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Bill not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'Bill updated successfully',
        bill: result.rows[0]
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Update bill error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
