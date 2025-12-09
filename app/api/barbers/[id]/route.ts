import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET single barber by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(
      `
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
      WHERE id = ?
    `,
      [params.id]
    );

    connection.release();
    const rowsArray = rows as any[];
    if (rowsArray.length === 0) {
      return NextResponse.json({ error: 'Barber not found' }, { status: 404 });
    }

    const row = rowsArray[0];
    const barber = {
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
    };

    return NextResponse.json({ barber }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching barber:', error);
    return NextResponse.json(
      { error: 'Failed to fetch barber', details: error.message },
      { status: 500 }
    );
  }
}

// PUT update barber
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      role,
      specialty,
      experience,
      status,
      bio,
      instagram,
      imageUrl,
      schedule,
      holidays,
      offDays,
      awards,
      rating,
      clientsToday,
      revenueToday,
    } = body;

    const avatar = name
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const revenueValue = revenueToday
      ? parseFloat(revenueToday.replace('$', ''))
      : null;

    const connection = await pool.getConnection();
    await connection.query(
      `
      UPDATE barbers SET
        name = ?,
        email = ?,
        phone = ?,
        role = ?,
        specialty = ?,
        experience = ?,
        avatar = ?,
        status = ?,
        bio = ?,
        instagram = ?,
        image_url = ?,
        schedule_monday_start = ?,
        schedule_monday_end = ?,
        schedule_monday_available = ?,
        schedule_tuesday_start = ?,
        schedule_tuesday_end = ?,
        schedule_tuesday_available = ?,
        schedule_wednesday_start = ?,
        schedule_wednesday_end = ?,
        schedule_wednesday_available = ?,
        schedule_thursday_start = ?,
        schedule_thursday_end = ?,
        schedule_thursday_available = ?,
        schedule_friday_start = ?,
        schedule_friday_end = ?,
        schedule_friday_available = ?,
        schedule_saturday_start = ?,
        schedule_saturday_end = ?,
        schedule_saturday_available = ?,
        schedule_sunday_start = ?,
        schedule_sunday_end = ?,
        schedule_sunday_available = ?,
        holidays = ?,
        off_days = ?,
        awards = ?,
        rating = COALESCE(?, rating),
        clients_today = COALESCE(?, clients_today),
        revenue_today = COALESCE(?, revenue_today)
      WHERE id = ?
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
        bio || '',
        instagram || '',
        imageUrl || '',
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
        JSON.stringify(holidays || []),
        JSON.stringify(offDays || []),
        JSON.stringify(awards || []),
        rating || null,
        clientsToday || null,
        revenueValue,
        params.id,
      ]
    );

    connection.release();
    return NextResponse.json(
      { message: 'Barber updated successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating barber:', error);
    return NextResponse.json(
      { error: 'Failed to update barber', details: error.message },
      { status: 500 }
    );
  }
}

// DELETE barber
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM barbers WHERE id = ?', [params.id]);
    connection.release();

    return NextResponse.json(
      { message: 'Barber deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting barber:', error);
    return NextResponse.json(
      { error: 'Failed to delete barber', details: error.message },
      { status: 500 }
    );
  }
}

