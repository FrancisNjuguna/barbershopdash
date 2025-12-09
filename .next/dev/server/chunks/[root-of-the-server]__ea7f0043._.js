module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/timers [external] (timers, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("timers", () => require("timers"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/string_decoder [external] (string_decoder, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("string_decoder", () => require("string_decoder"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[project]/dashboard/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "initializeDatabase",
    ()=>initializeDatabase,
    "testConnection",
    ()=>testConnection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/mysql2/promise.js [app-route] (ecmascript)");
;
// Database connection configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ldcbarber',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};
// Create connection pool
const pool = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createPool(dbConfig);
async function testConnection() {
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
async function initializeDatabase() {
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
const __TURBOPACK__default__export__ = pool;
}),
"[project]/dashboard/app/api/barbers/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/dashboard/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/dashboard/lib/db.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    // Default stats in case of error
    const defaultBarbers = [];
    try {
        // Test connection first
        let connection;
        try {
            connection = await __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].getConnection();
        } catch (connError) {
            console.error('Database connection error:', connError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Database connection failed',
                details: connError.message,
                message: 'Please check your database configuration in .env.local file',
                barbers: defaultBarbers
            }, {
                status: 200
            });
        }
        // Check if table exists
        try {
            const [tables] = await connection.query("SHOW TABLES LIKE 'barbers'");
            if (tables.length === 0) {
                connection.release();
                return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Table not found',
                    message: 'Please import the SQL file (ldcbarber.sql) into phpMyAdmin or visit /api/init-db to create tables',
                    barbers: defaultBarbers
                }, {
                    status: 200
                });
            }
        } catch (tableError) {
            connection.release();
            console.error('Table check error:', tableError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Database error',
                details: tableError.message,
                barbers: defaultBarbers
            }, {
                status: 200
            });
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
        } finally{
            connection.release();
        }
        // Transform the data to match the frontend format
        const barbers = rows.map((row)=>({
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
                        available: row.scheduleMondayAvailable !== 0
                    },
                    tuesday: {
                        start: row.scheduleTuesdayStart || '',
                        end: row.scheduleTuesdayEnd || '',
                        available: row.scheduleTuesdayAvailable !== 0
                    },
                    wednesday: {
                        start: row.scheduleWednesdayStart || '',
                        end: row.scheduleWednesdayEnd || '',
                        available: row.scheduleWednesdayAvailable !== 0
                    },
                    thursday: {
                        start: row.scheduleThursdayStart || '',
                        end: row.scheduleThursdayEnd || '',
                        available: row.scheduleThursdayAvailable !== 0
                    },
                    friday: {
                        start: row.scheduleFridayStart || '',
                        end: row.scheduleFridayEnd || '',
                        available: row.scheduleFridayAvailable !== 0
                    },
                    saturday: {
                        start: row.scheduleSaturdayStart || '',
                        end: row.scheduleSaturdayEnd || '',
                        available: row.scheduleSaturdayAvailable !== 0
                    },
                    sunday: {
                        start: row.scheduleSundayStart || '',
                        end: row.scheduleSundayEnd || '',
                        available: row.scheduleSundayAvailable !== 0
                    }
                },
                holidays: row.holidays ? JSON.parse(row.holidays) : [],
                offDays: row.offDays ? JSON.parse(row.offDays) : [],
                awards: row.awards ? JSON.parse(row.awards) : []
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            barbers
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Error fetching barbers:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch barbers',
            details: error.message,
            barbers: defaultBarbers
        }, {
            status: 200
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { name, email, phone, role, specialty, experience, status = 'active', bio = '', instagram = '', imageUrl = '', schedule, holidays = [], offDays = [], awards = [] } = body;
        // Generate avatar initials
        const avatar = name.split(' ').map((n)=>n[0]).join('').toUpperCase().slice(0, 2);
        const connection = await __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].getConnection();
        const [result] = await connection.query(`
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
    `, [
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
            JSON.stringify(awards)
        ]);
        connection.release();
        const insertResult = result;
        return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Barber created successfully',
            id: insertResult.insertId
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Error creating barber:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to create barber',
            details: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ea7f0043._.js.map