import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET team statistics and analytics
export async function GET(request: NextRequest) {
  // Default stats in case of error
  const defaultStats = {
    total: 0,
    active: 0,
    totalClients: 0,
    totalRevenue: '$0.00',
    avgRating: '0.0',
    statusBreakdown: {},
    topPerformers: [],
  };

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
          stats: defaultStats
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
            message: 'Please import the SQL file (ldcbarber.sql) into phpMyAdmin',
            stats: defaultStats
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
          stats: defaultStats
        },
        { status: 200 }
      );
    }

    try {
      // Get total barbers count
      const [totalResult] = await connection.query(
        'SELECT COUNT(*) as total FROM barbers'
      );
      const total = (totalResult as any[])[0]?.total || 0;

      // Get active barbers count
      const [activeResult] = await connection.query(
        "SELECT COUNT(*) as active FROM barbers WHERE status = 'active'"
      );
      const active = (activeResult as any[])[0]?.active || 0;

      // Get total clients today
      const [clientsResult] = await connection.query(
        'SELECT SUM(clients_today) as totalClients FROM barbers'
      );
      const totalClients = (clientsResult as any[])[0]?.totalClients || 0;

      // Get total revenue today
      const [revenueResult] = await connection.query(
        'SELECT SUM(revenue_today) as totalRevenue FROM barbers'
      );
      const totalRevenue = parseFloat((revenueResult as any[])[0]?.totalRevenue || 0);

      // Get average rating
      const [ratingResult] = await connection.query(
        'SELECT AVG(rating) as avgRating FROM barbers WHERE rating > 0'
      );
      const avgRating = parseFloat((ratingResult as any[])[0]?.avgRating || 0);

      // Get status breakdown
      const [statusResult] = await connection.query(`
        SELECT 
          status,
          COUNT(*) as count
        FROM barbers
        GROUP BY status
      `);
      const statusBreakdown = (statusResult as any[]).reduce(
        (acc: any, row: any) => {
          acc[row.status] = row.count;
          return acc;
        },
        {}
      );

      // Get top performers
      const [topPerformers] = await connection.query(`
        SELECT 
          id,
          name,
          rating,
          clients_today,
          revenue_today
        FROM barbers
        WHERE status = 'active'
        ORDER BY revenue_today DESC, rating DESC
        LIMIT 5
      `);

      connection.release();

      return NextResponse.json(
        {
          stats: {
            total,
            active,
            totalClients,
            totalRevenue: `$${totalRevenue.toFixed(2)}`,
            avgRating: avgRating.toFixed(1),
            statusBreakdown,
            topPerformers: (topPerformers as any[]).map((p: any) => ({
              id: p.id.toString(),
              name: p.name,
              rating: parseFloat(p.rating) || 0,
              clientsToday: p.clients_today || 0,
              revenueToday: `$${parseFloat(p.revenue_today || 0).toFixed(0)}`,
            })),
          },
        },
        { status: 200 }
      );
    } catch (queryError: any) {
      connection.release();
      console.error('Query error:', queryError);
      return NextResponse.json(
        { 
          error: 'Failed to fetch stats', 
          details: queryError.message,
          stats: defaultStats
        },
        { status: 200 }
      );
    }
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch stats', 
        details: error.message,
        stats: defaultStats
      },
      { status: 200 }
    );
  }
}

