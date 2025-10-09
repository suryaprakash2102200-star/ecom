import { NextResponse } from 'next/server';
import { getPool } from '../../../../lib/database';
import { generateToken, verifyToken } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 400 }
      );
    }

    // Verify the current token
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    // Check if user still exists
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
        'SELECT id, email, role FROM users WHERE id = $1',
        [decoded.id || decoded.userId]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const user = result.rows[0];

      // Generate new token
      const newToken = generateToken({
        id: user.id,
        userId: user.id,
        email: user.email,
        role: user.role
      });

      return NextResponse.json({
        message: 'Token refreshed successfully',
        token: newToken,
        user: {
          id: user.id,
          email: user.email,
          role: user.role
        }
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Token refresh error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
