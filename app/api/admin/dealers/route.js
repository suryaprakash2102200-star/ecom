import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';
import { requireAuth } from '../../../../lib/auth';

export async function GET(request) {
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
         WHERE role = 'dealer'
         ORDER BY created_at DESC`
      );

      return NextResponse.json({
        dealers: result.rows
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Get dealers error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
