import mysql from 'mysql2/promise';

// Database connection configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ldcbarber',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test connection
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// Initialize database schema
export async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // Create barbers table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS barbers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(50) NOT NULL,
        role VARCHAR(100) NOT NULL,
        specialty VARCHAR(255) NOT NULL,
        experience VARCHAR(50) NOT NULL,
        avatar VARCHAR(10) NOT NULL,
        status ENUM('active', 'on-break', 'off', 'holiday') DEFAULT 'active',
        rating DECIMAL(3,2) DEFAULT 0.00,
        clients_today INT DEFAULT 0,
        revenue_today DECIMAL(10,2) DEFAULT 0.00,
        bio TEXT,
        instagram VARCHAR(255),
        image_url VARCHAR(500),
        schedule_monday_start VARCHAR(10),
        schedule_monday_end VARCHAR(10),
        schedule_monday_available BOOLEAN DEFAULT true,
        schedule_tuesday_start VARCHAR(10),
        schedule_tuesday_end VARCHAR(10),
        schedule_tuesday_available BOOLEAN DEFAULT true,
        schedule_wednesday_start VARCHAR(10),
        schedule_wednesday_end VARCHAR(10),
        schedule_wednesday_available BOOLEAN DEFAULT true,
        schedule_thursday_start VARCHAR(10),
        schedule_thursday_end VARCHAR(10),
        schedule_thursday_available BOOLEAN DEFAULT true,
        schedule_friday_start VARCHAR(10),
        schedule_friday_end VARCHAR(10),
        schedule_friday_available BOOLEAN DEFAULT true,
        schedule_saturday_start VARCHAR(10),
        schedule_saturday_end VARCHAR(10),
        schedule_saturday_available BOOLEAN DEFAULT true,
        schedule_sunday_start VARCHAR(10),
        schedule_sunday_end VARCHAR(10),
        schedule_sunday_available BOOLEAN DEFAULT true,
        holidays JSON,
        off_days JSON,
        awards JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_status (status),
        INDEX idx_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // Create barber_performance table for analytics
    await connection.query(`
      CREATE TABLE IF NOT EXISTS barber_performance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        barber_id INT NOT NULL,
        date DATE NOT NULL,
        clients_count INT DEFAULT 0,
        revenue DECIMAL(10,2) DEFAULT 0.00,
        rating DECIMAL(3,2) DEFAULT 0.00,
        reviews_count INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (barber_id) REFERENCES barbers(id) ON DELETE CASCADE,
        UNIQUE KEY unique_barber_date (barber_id, date),
        INDEX idx_date (date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    connection.release();
    console.log('✅ Database schema initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    return false;
  }
}

export default pool;

