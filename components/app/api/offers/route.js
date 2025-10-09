import { NextResponse } from 'next/server';
import { getPool } from '../../../lib/database';

// GET - Get current active offer or all offers
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const current = searchParams.get('current');
    const all = searchParams.get('all');

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: 'Database connection not available' },
        { status: 500 }
      );
    }
    const client = await pool.connect();
    try {
      let queryText;
      let queryParams = [];

      if (current === 'true') {
        // Get current active offer
        queryText = `
          SELECT 
            id, title, subtitle, description, discount_percentage, 
            background_color, accent_color, icon_type, button_text, 
            button_color, image_url, start_date, end_date
          FROM offers 
          WHERE is_active = true 
          AND start_date <= NOW() 
          AND end_date >= NOW()
          ORDER BY created_at DESC 
          LIMIT 1
        `;
      } else if (all === 'true') {
        // Get all offers (for admin)
        queryText = `
          SELECT 
            id, title, subtitle, description, discount_percentage, 
            background_color, accent_color, icon_type, button_text, 
            button_color, image_url, start_date, end_date, is_active,
            created_at, updated_at
          FROM offers 
          ORDER BY created_at DESC
        `;
      } else {
        // Get current active offer by default
        queryText = `
          SELECT 
            id, title, subtitle, description, discount_percentage, 
            background_color, accent_color, icon_type, button_text, 
            button_color, image_url, start_date, end_date
          FROM offers 
          WHERE is_active = true 
          AND start_date <= NOW() 
          AND end_date >= NOW()
          ORDER BY created_at DESC 
          LIMIT 1
        `;
      }

      const result = await client.query(queryText, queryParams);
      
      if (current === 'true' || !all) {
        return NextResponse.json({
          offer: result.rows[0] || null
        });
      } else {
        return NextResponse.json({
          offers: result.rows
        });
      }

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Get offers error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create new offer (admin only)
export async function POST(request) {
  try {
    const {
      title,
      subtitle,
      description,
      discount_percentage,
      discount_amount,
      start_date,
      end_date,
      background_color,
      accent_color,
      icon_type,
      button_text,
      button_color,
      image_url
    } = await request.json();

    if (!title || !start_date || !end_date) {
      return NextResponse.json(
        { error: 'Title, start date, and end date are required' },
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
        // Convert empty strings to null for numeric fields
        const cleanDiscountPercentage = discount_percentage && discount_percentage !== '' ? parseInt(discount_percentage) : null;
        const cleanDiscountAmount = discount_amount && discount_amount !== '' ? parseFloat(discount_amount) : null;

        const result = await client.query(
          `INSERT INTO offers (
            title, subtitle, description, discount_percentage, discount_amount,
            start_date, end_date, background_color, accent_color, icon_type,
            button_text, button_color, image_url, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
        RETURNING *`,
          [
            title, subtitle, description, cleanDiscountPercentage, cleanDiscountAmount,
            start_date, end_date, background_color || '#1e40af', accent_color || '#fbbf24',
            icon_type || 'diya', button_text || 'SHOP NOW', button_color || '#1e40af', image_url
          ]
        );

      return NextResponse.json({
        message: 'Offer created successfully',
        offer: result.rows[0]
      }, { status: 201 });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Create offer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update offer (admin only)
export async function PUT(request) {
  try {
    const {
      id,
      title,
      subtitle,
      description,
      discount_percentage,
      discount_amount,
      start_date,
      end_date,
      is_active,
      background_color,
      accent_color,
      icon_type,
      button_text,
      button_color,
      image_url
    } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Offer ID is required' },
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
        // Convert empty strings to null for numeric fields
        const cleanDiscountPercentage = discount_percentage && discount_percentage !== '' ? parseInt(discount_percentage) : null;
        const cleanDiscountAmount = discount_amount && discount_amount !== '' ? parseFloat(discount_amount) : null;

        const result = await client.query(
          `UPDATE offers SET 
            title = COALESCE($2, title),
            subtitle = COALESCE($3, subtitle),
            description = COALESCE($4, description),
            discount_percentage = COALESCE($5, discount_percentage),
            discount_amount = COALESCE($6, discount_amount),
            start_date = COALESCE($7, start_date),
            end_date = COALESCE($8, end_date),
            is_active = COALESCE($9, is_active),
            background_color = COALESCE($10, background_color),
            accent_color = COALESCE($11, accent_color),
            icon_type = COALESCE($12, icon_type),
            button_text = COALESCE($13, button_text),
            button_color = COALESCE($14, button_color),
            image_url = COALESCE($15, image_url),
            updated_at = NOW()
          WHERE id = $1
          RETURNING *`,
          [
            id, title, subtitle, description, cleanDiscountPercentage, cleanDiscountAmount,
            start_date, end_date, is_active, background_color, accent_color,
            icon_type, button_text, button_color, image_url
          ]
        );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Offer not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'Offer updated successfully',
        offer: result.rows[0]
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Update offer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Delete offer (admin only)
export async function DELETE(request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Offer ID is required' },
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
        'DELETE FROM offers WHERE id = $1 RETURNING *',
        [id]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'Offer not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        message: 'Offer deleted successfully'
      });

    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Delete offer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
