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
"[project]/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/dashboard/lib/db.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Re-export from main app's db.ts
// This allows dashboard to use the same database connection
__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
;
}),
"[project]/dashboard/app/api/barbers/stats/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/dashboard/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/dashboard/lib/db.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    // Default stats in case of error
    const defaultStats = {
        total: 0,
        active: 0,
        totalClients: 0,
        totalRevenue: '$0.00',
        avgRating: '0.0',
        statusBreakdown: {},
        topPerformers: []
    };
    try {
        // Test connection first
        let connection;
        try {
            connection = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].getConnection();
        } catch (connError) {
            console.error('Database connection error:', connError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Database connection failed',
                details: connError.message,
                stats: defaultStats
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
                    message: 'Please import the SQL file (ldcbarber.sql) into phpMyAdmin',
                    stats: defaultStats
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
                stats: defaultStats
            }, {
                status: 200
            });
        }
        try {
            // Get total barbers count
            const [totalResult] = await connection.query('SELECT COUNT(*) as total FROM barbers');
            const total = totalResult[0]?.total || 0;
            // Get active barbers count
            const [activeResult] = await connection.query("SELECT COUNT(*) as active FROM barbers WHERE status = 'active'");
            const active = activeResult[0]?.active || 0;
            // Get total clients today
            const [clientsResult] = await connection.query('SELECT SUM(clients_today) as totalClients FROM barbers');
            const totalClients = clientsResult[0]?.totalClients || 0;
            // Get total revenue today
            const [revenueResult] = await connection.query('SELECT SUM(revenue_today) as totalRevenue FROM barbers');
            const totalRevenue = parseFloat(revenueResult[0]?.totalRevenue || 0);
            // Get average rating
            const [ratingResult] = await connection.query('SELECT AVG(rating) as avgRating FROM barbers WHERE rating > 0');
            const avgRating = parseFloat(ratingResult[0]?.avgRating || 0);
            // Get status breakdown
            const [statusResult] = await connection.query(`
        SELECT 
          status,
          COUNT(*) as count
        FROM barbers
        GROUP BY status
      `);
            const statusBreakdown = statusResult.reduce((acc, row)=>{
                acc[row.status] = row.count;
                return acc;
            }, {});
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
            return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                stats: {
                    total,
                    active,
                    totalClients,
                    totalRevenue: `$${totalRevenue.toFixed(2)}`,
                    avgRating: avgRating.toFixed(1),
                    statusBreakdown,
                    topPerformers: topPerformers.map((p)=>({
                            id: p.id.toString(),
                            name: p.name,
                            rating: parseFloat(p.rating) || 0,
                            clientsToday: p.clients_today || 0,
                            revenueToday: `$${parseFloat(p.revenue_today || 0).toFixed(0)}`
                        }))
                }
            }, {
                status: 200
            });
        } catch (queryError) {
            connection.release();
            console.error('Query error:', queryError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Failed to fetch stats',
                details: queryError.message,
                stats: defaultStats
            }, {
                status: 200
            });
        }
    } catch (error) {
        console.error('Error fetching stats:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$dashboard$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch stats',
            details: error.message,
            stats: defaultStats
        }, {
            status: 200
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f6524499._.js.map