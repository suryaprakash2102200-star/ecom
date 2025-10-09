import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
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
      // Check if user exists
      const userResult = await client.query(
        'SELECT id, email, name FROM users WHERE email = $1',
        [email]
      );

      if (userResult.rows.length === 0) {
        // Don't reveal if email exists or not for security
        return NextResponse.json({
          message: 'If an account with that email exists, we have sent a password reset link.'
        });
      }

      const user = userResult.rows[0];

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Store reset token in database
      await client.query(
        'UPDATE users SET reset_token = $1, reset_token_expiry = $2 WHERE id = $3',
        [resetToken, resetTokenExpiry, user.id]
      );

      // In a real application, you would send an email here
      // For now, we'll just return the reset token for testing
      const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

      // TODO: Send email with resetUrl
      console.log('Password reset URL:', resetUrl);

      return NextResponse.json({
        message: 'If an account with that email exists, we have sent a password reset link.',
        // Remove this in production - only for testing
        resetUrl: process.env.NODE_ENV === 'development' ? resetUrl : undefined
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
