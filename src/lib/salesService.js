const pool = require('./db');

/**
 * Service untuk mengambil dan memproses data dari table_sales
 */

// Fungsi untuk mengambil semua data sales
async function getAllSales() {
    try {
        const [rows] = await pool.execute('SELECT * FROM table_sales');
        return rows;
    } catch (error) {
        console.error('Error fetching sales data:', error);
        throw error;
    }
}

// Fungsi untuk menghitung KPI Stats
async function getKPIStats() {
    try {
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalProperties,
                SUM(Price) as totalRevenue,
                AVG(Price) as avgPrice,
                COUNT(CASE WHEN Date >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN 1 END) as recentSales
            FROM table_sales
        `);
        
        return {
            totalRevenue: stats[0].totalRevenue || 0,
            totalProperties: stats[0].totalProperties || 0,
            avgPrice: stats[0].avgPrice || 0,
            recentSales: stats[0].recentSales || 0
        };
    } catch (error) {
        console.error('Error fetching KPI stats:', error);
        throw error;
    }
}

// Fungsi untuk mendapatkan data trend berdasarkan tanggal
async function getMarginTrend() {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                DATE_FORMAT(Date, '%b %Y') as month,
                COUNT(*) as count,
                SUM(Price) as revenue,
                AVG(Price) as avgPrice
            FROM table_sales
            WHERE Date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
            GROUP BY DATE_FORMAT(Date, '%Y-%m')
            ORDER BY Date ASC
            LIMIT 6
        `);
        
        return rows;
    } catch (error) {
        console.error('Error fetching margin trend:', error);
        throw error;
    }
}

// Fungsi untuk mendapatkan data berdasarkan tipe properti
async function getPropertyTypeStats() {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Type as category,
                COUNT(*) as count,
                AVG(Price) as avgPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            GROUP BY Type
            ORDER BY count DESC
        `);
        
        return rows;
    } catch (error) {
        console.error('Error fetching property type stats:', error);
        throw error;
    }
}

// Fungsi untuk mendapatkan data berdasarkan suburb
async function getTopSuburbs(limit = 10) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb as name,
                COUNT(*) as deals,
                SUM(Price) as value,
                AVG(Price) as avgPrice
            FROM table_sales
            GROUP BY Suburb
            ORDER BY value DESC
            LIMIT ?
        `, [limit]);
        
        return rows;
    } catch (error) {
        console.error('Error fetching top suburbs:', error);
        throw error;
    }
}

// Fungsi untuk mendapatkan data berdasarkan seller
async function getSellerPerformance() {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                SellerG as name,
                COUNT(*) as deals,
                SUM(Price) as revenue,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice
            FROM table_sales
            WHERE SellerG IS NOT NULL AND SellerG != ''
            GROUP BY SellerG
            ORDER BY revenue DESC
        `);
        
        return rows;
    } catch (error) {
        console.error('Error fetching seller performance:', error);
        throw error;
    }
}

// Fungsi untuk mendapatkan data berdasarkan region
async function getRegionStats() {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Regionname as name,
                COUNT(*) as count,
                SUM(Price) as value
            FROM table_sales
            WHERE Regionname IS NOT NULL
            GROUP BY Regionname
            ORDER BY value DESC
        `);
        
        return rows;
    } catch (error) {
        console.error('Error fetching region stats:', error);
        throw error;
    }
}

module.exports = {
    getAllSales,
    getKPIStats,
    getMarginTrend,
    getPropertyTypeStats,
    getTopSuburbs,
    getSellerPerformance,
    getRegionStats
};
