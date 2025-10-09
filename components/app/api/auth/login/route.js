import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPool } from '../../../../lib/database';
import { generateToken } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const { email, password, role = 'customer' } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Query user from database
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
        'SELECT * FROM users WHERE email = $1 AND role = $2',
        [email, role]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      const user = result.rows[0];

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      // Generate JWT token
      const token = generateToken({
        id: user.id,
        userId: user.id, 
        email: user.email, 
        role: user.role 
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return NextResponse.json({
        message: 'Login successful',
        token,
        user: userWithoutPassword
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}