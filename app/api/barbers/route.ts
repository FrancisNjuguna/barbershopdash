import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// This is the same as the main app's route, but in dashboard folder
// GET all barbers
export async function GET(request: NextRequest) {
  // Default stats in case of error
  const defaultBarbers: any[] = [];

  try {
    // Test connection first
    let connection;
    try {
      connection = await pool.getConnection();
    } catch (connError: any) {
      console.error('Database connection error:', connError);
      return NextResponse.json(
        { 
          error: 'Database connection failed', 
          details: connError.message,
          message: 'Please check your database configuration in .env.local file',
          barbers: defaultBarbers
        },
        { status: 200 }
      );
    }

    // Check if table exists
    try {
      const [tables] = await connection.query(
        "SHOW TABLES LIKE 'barbers'"
      ) as any[];
      
      if (tables.length === 0) {
        connection.release();
        return NextResponse.json(
          { 
            error: 'Table not found', 
            message: 'Please import the SQL file (ldcbarber.sql) into phpMyAdmin or visit /api/init-db to create tables',
            barbers: defaultBarbers
          },
          { status: 200 }
        );
      }
    } catch (tableError: any) {
      connection.release();
      console.error('Table check error:', tableError);
      return NextResponse.json(
        { 
          error: 'Database error', 
          details: tableError.message,
          barbers: defaultBarbers
        },
        { status: 200 }
      );
    }

    let rows;
    try {
      [rows] = await connection.query(`
        SELECT 
          id,
          name,
          email,
          phone,
          role,
          specialty,
          experience,
          avatar,
          status,
          rating,
          clients_today as clientsToday,
          revenue_today as revenueToday,
          bio,
          instagram,
          image_url as imageUrl,
          schedule_monday_start as scheduleMondayStart,
          schedule_monday_end as scheduleMondayEnd,
          schedule_monday_available as scheduleMondayAvailable,
          schedule_tuesday_start as scheduleTuesdayStart,
          schedule_tuesday_end as scheduleTuesdayEnd,
          schedule_tuesday_available as scheduleTuesdayAvailable,
          schedule_wednesday_start as scheduleWednesdayStart,
          schedule_wednesday_end as scheduleWednesdayEnd,
          schedule_wednesday_available as scheduleWednesdayAvailable,
          schedule_thursday_start as scheduleThursdayStart,
          schedule_thursday_end as scheduleThursdayEnd,
          schedule_thursday_available as scheduleThursdayAvailable,
          schedule_friday_start as scheduleFridayStart,
          schedule_friday_end as scheduleFridayEnd,
          schedule_friday_available as scheduleFridayAvailable,
          schedule_saturday_start as scheduleSaturdayStart,
          schedule_saturday_end as scheduleSaturdayEnd,
          schedule_saturday_available as scheduleSaturdayAvailable,
          schedule_sunday_start as scheduleSundayStart,
          schedule_sunday_end as scheduleSundayEnd,
          schedule_sunday_available as scheduleSundayAvailable,
          holidays,
          off_days as offDays,
          awards,
          created_at as createdAt,
          updated_at as updatedAt
        FROM barbers
        ORDER BY created_at DESC
      `);
    } finally {
      connection.release();
    }

    // Transform the data to match the frontend format
    const barbers = (rows as any[]).map((row: any) => ({
      id: row.id.toString(),
      name: row.name,
      email: row.email,
      phone: row.phone,
      role: row.role,
      specialty: row.specialty,
      experience: row.experience,
      avatar: row.avatar,
      status: row.status,
      rating: parseFloat(row.rating) || 0,
      clientsToday: row.clientsToday || 0,
      revenueToday: `$${parseFloat(row.revenueToday || 0).toFixed(0)}`,
      bio: row.bio || '',
      instagram: row.instagram || '',
      image: row.imageUrl || '/placeholder.svg?height=600&width=500',
      schedule: {
        monday: {
          start: row.scheduleMondayStart || '',
          end: row.scheduleMondayEnd || '',
          available: row.scheduleMondayAvailable !== 0,
        },
        tuesday: {
          start: row.scheduleTuesdayStart || '',
          end: row.scheduleTuesdayEnd || '',
          available: row.scheduleTuesdayAvailable !== 0,
        },
        wednesday: {
          start: row.scheduleWednesdayStart || '',
          end: row.scheduleWednesdayEnd || '',
          available: row.scheduleWednesdayAvailable !== 0,
        },
        thursday: {
          start: row.scheduleThursdayStart || '',
          end: row.scheduleThursdayEnd || '',
          available: row.scheduleThursdayAvailable !== 0,
        },
        friday: {
          start: row.scheduleFridayStart || '',
          end: row.scheduleFridayEnd || '',
          available: row.scheduleFridayAvailable !== 0,
        },
        saturday: {
          start: row.scheduleSaturdayStart || '',
          end: row.scheduleSaturdayEnd || '',
          available: row.scheduleSaturdayAvailable !== 0,
        },
        sunday: {
          start: row.scheduleSundayStart || '',
          end: row.scheduleSundayEnd || '',
          available: row.scheduleSundayAvailable !== 0,
        },
      },
      holidays: row.holidays ? JSON.parse(row.holidays) : [],
      offDays: row.offDays ? JSON.parse(row.offDays) : [],
      awards: row.awards ? JSON.parse(row.awards) : [],
    }));

    return NextResponse.json({ barbers }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching barbers:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch barbers', 
        details: error.message,
        barbers: defaultBarbers
      },
      { status: 200 }
    );
  }
}

// POST create new barber
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      role,
      specialty,
      experience,
      status = 'active',
      bio = '',
      instagram = '',
      imageUrl = '',
      schedule,
      holidays = [],
      offDays = [],
      awards = [],
    } = body;

    // Generate avatar initials
    const avatar = name
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const connection = await pool.getConnection();
    
    const [result] = await connection.query(
      `
      INSERT INTO barbers (
        name, email, phone, role, specialty, experience, avatar, status,
        bio, instagram, image_url,
        schedule_monday_start, schedule_monday_end, schedule_monday_available,
        schedule_tuesday_start, schedule_tuesday_end, schedule_tuesday_available,
        schedule_wednesday_start, schedule_wednesday_end, schedule_wednesday_available,
        schedule_thursday_start, schedule_thursday_end, schedule_thursday_available,
        schedule_friday_start, schedule_friday_end, schedule_friday_available,
        schedule_saturday_start, schedule_saturday_end, schedule_saturday_available,
        schedule_sunday_start, schedule_sunday_end, schedule_sunday_available,
        holidays, off_days, awards
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
      [
        name,
        email,
        phone,
        role,
        specialty,
        experience,
        avatar,
        status,
        bio,
        instagram,
        imageUrl,
        schedule?.monday?.start || '',
        schedule?.monday?.end || '',
        schedule?.monday?.available ? 1 : 0,
        schedule?.tuesday?.start || '',
        schedule?.tuesday?.end || '',
        schedule?.tuesday?.available ? 1 : 0,
        schedule?.wednesday?.start || '',
        schedule?.wednesday?.end || '',
        schedule?.wednesday?.available ? 1 : 0,
        schedule?.thursday?.start || '',
        schedule?.thursday?.end || '',
        schedule?.thursday?.available ? 1 : 0,
        schedule?.friday?.start || '',
        schedule?.friday?.end || '',
        schedule?.friday?.available ? 1 : 0,
        schedule?.saturday?.start || '',
        schedule?.saturday?.end || '',
        schedule?.saturday?.available ? 1 : 0,
        schedule?.sunday?.start || '',
        schedule?.sunday?.end || '',
        schedule?.sunday?.available ? 1 : 0,
        JSON.stringify(holidays),
        JSON.stringify(offDays),
        JSON.stringify(awards),
      ]
    );

    connection.release();
    const insertResult = result as any;
    return NextResponse.json(
      { message: 'Barber created successfully', id: insertResult.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating barber:', error);
    return NextResponse.json(
      { error: 'Failed to create barber', details: error.message },
      { status: 500 }
    );
  }
}
