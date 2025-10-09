import { NextResponse } from 'next/server';
import { getPool } from '../../../../../lib/database';
import { requireAuth } from '../../../../../lib/auth';

export async function GET(request, { params }) {
  try {
    const { user, response } = requireAuth(request);
    if (response) return response;

    // Check if user is admin
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { id } = params;

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT id, name, email, phone, business_name, gst_number, billing_address, 
                role, dealer_id, is_active, created_at, updated_at
         FROM users 
         WHERE id = $1 AND role = 'dealer'`,
        [id]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Dealer not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        dealer: result.rows[0]
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Get dealer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, response } = requireAuth(request);
    if (response) return response;

    // Check if user is admin
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { id } = params;
    const { is_active, business_name, gst_number, billing_address } = await request.json();

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      const result = await client.query(
        `UPDATE users 
         SET is_active = COALESCE($1, is_active),
             business_name = COALESCE($2, business_name),
             gst_number = COALESCE($3, gst_number),
             billing_address = COALESCE($4, billing_address),
             updated_at = NOW()
         WHERE id = $5 AND role = 'dealer'
         RETURNING id, name, email, phone, business_name, gst_number, billing_address, 
                   role, dealer_id, is_active, created_at, updated_at`,
        [is_active, business_name, gst_number, billing_address, id]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Dealer not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'Dealer updated successfully',
        dealer: result.rows[0]
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Update dealer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, response } = requireAuth(request);
    if (response) return response;

    // Check if user is admin
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { id } = params;

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      const result = await client.query(
        'DELETE FROM users WHERE id = $1 AND role = $2 RETURNING id',
        [id, 'dealer']
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Dealer not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'Dealer deleted successfully'
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Delete dealer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
