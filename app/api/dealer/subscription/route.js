import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';

export async function POST(request) {
  try {
    const { 
      userId, 
      planType, 
      billingAddress, 
      paymentMethod, 
      transactionId 
    } = await request.json();

    if (!userId || !planType || !paymentMethod) {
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
      // Calculate subscription dates
      const startDate = new Date();
      const endDate = new Date();
      endDate.setFullYear(endDate.getFullYear() + (planType === 'yearly' ? 1 : 0));
      endDate.setMonth(endDate.getMonth() + (planType === 'monthly' ? 1 : 0));

      // Insert subscription
      const result = await client.query(
        `INSERT INTO dealer_subscriptions (user_id, plan_type, billing_address, payment_method, transaction_id, start_date, end_date, status, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'active', NOW(), NOW())
         RETURNING *`,
        [userId, planType, billingAddress, paymentMethod, transactionId, startDate, endDate]
      );

      const subscription = result.rows[0];

      return NextResponse.json({
        message: 'Subscription created successfully',
        subscription
      }, { status: 201 });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Subscription error:', error);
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

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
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
      const result = await client.query(
        'SELECT * FROM dealer_subscriptions WHERE user_id = $1 ORDER BY created_at DESC',
        [userId]
      );

      return NextResponse.json({
        subscriptions: result.rows
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Get subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
