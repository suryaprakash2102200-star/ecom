import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPool } from '../../../../lib/database';
import { generateToken } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const { 
      email, 
      password, 
      fullName, 
      name, // Accept both fullName and name
      phone, 
      businessName, 
      gstNumber, 
      billingAddress,
      address,
      city,
      state,
      pincode,
      role = 'customer' 
    } = await request.json();

    // Use name or fullName, whichever is provided
    const userFullName = fullName || name;

    if (!email || !password || !userFullName) {
      return NextResponse.json(
        { error: 'Email, password, and full name are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      const existingUser = await client.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
      );

      if (existingUser.rows.length > 0) {
        return NextResponse.json(
          { error: 'User already exists with this email' },
          { status: 409 }
        );
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Generate dealer ID
      const dealerId = `DLR-${Date.now().toString().slice(-6)}`;

      // Insert new user
      const result = await client.query(
        `INSERT INTO users (email, password, name, phone, business_name, gst_number, billing_address, address, city, state, pincode, role, dealer_id, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
         RETURNING id, email, name, phone, business_name, gst_number, billing_address, address, city, state, pincode, role, dealer_id, created_at`,
        [email, hashedPassword, userFullName, phone, businessName, gstNumber, billingAddress, address, city, state, pincode, role, dealerId]
      );

      const user = result.rows[0];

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
        message: 'Registration successful',
        token,
        user: userWithoutPassword
      }, { status: 201 });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}