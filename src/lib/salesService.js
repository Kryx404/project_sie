const pool = require('./db');

/**
 * Service untuk mengambil dan memproses data dari table_sales
 */

// Helper function untuk build WHERE clause berdasarkan filter
function buildWhereClause(filters = {}) {
    const conditions = [];
    const params = [];

    // Filter by property type
    if (filters.propertyType && filters.propertyType !== 'All') {
        conditions.push('Type = ?');
        params.push(filters.propertyType);
    }

    // Filter by region
    if (filters.region && filters.region !== 'All') {
        conditions.push('Regionname = ?');
        params.push(filters.region);
    }

    // Filter by time period
    if (filters.time && filters.time !== 'All') {
        if (filters.time === '2017') {
            conditions.push('YEAR(Date) = 2017');
        } else if (filters.time === '2016') {
            conditions.push('YEAR(Date) = 2016');
        } else if (filters.time === 'Last6Months') {
            conditions.push('Date >= (SELECT DATE_SUB(MAX(Date), INTERVAL 6 MONTH) FROM table_sales)');
        } else if (filters.time === 'Last3Months') {
            conditions.push('Date >= (SELECT DATE_SUB(MAX(Date), INTERVAL 3 MONTH) FROM table_sales)');
        }
    }

    const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';
    return { whereClause, params };
}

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
async function getKPIStats(filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                COUNT(*) as totalProperties,
                SUM(Price) as totalRevenue,
                AVG(Price) as avgPrice,
                COUNT(CASE WHEN Date >= (SELECT DATE_SUB(MAX(Date), INTERVAL 30 DAY) FROM table_sales) THEN 1 END) as recentSales
            FROM table_sales
            ${whereClause}
        `;
        
        const [stats] = await pool.execute(query, params);
        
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

// Fungsi untuk mengambil data margin trend
async function getMarginTrend(filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                DATE_FORMAT(Date, '%b %Y') as month,
                DATE_FORMAT(Date, '%Y-%m') as yearMonth,
                COUNT(*) as count,
                SUM(Price) as revenue,
                AVG(Price) as avgPrice
            FROM table_sales
            ${whereClause}
            ${whereClause ? 'AND' : 'WHERE'} Date >= (SELECT DATE_SUB(MAX(Date), INTERVAL 6 MONTH) FROM table_sales)
            GROUP BY DATE_FORMAT(Date, '%Y-%m'), DATE_FORMAT(Date, '%b %Y')
            ORDER BY yearMonth ASC
            LIMIT 6
        `;
        
        const [rows] = await pool.execute(query, params);
        return rows;
    } catch (error) {
        console.error('Error fetching margin trend:', error);
        throw error;
    }
}

// Fungsi untuk mengambil statistik property type
async function getPropertyTypeStats(filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                Type as category,
                COUNT(*) as count,
                AVG(Price) as avgPrice
            FROM table_sales
            ${whereClause}
            GROUP BY Type
            ORDER BY count DESC
        `;
        
        const [rows] = await pool.execute(query, params);
        return rows;
    } catch (error) {
        console.error('Error fetching property type stats:', error);
        throw error;
    }
}

// Fungsi untuk mengambil top suburbs
async function getTopSuburbs(limit = 20, filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                Suburb as name,
                COUNT(*) as deals,
                SUM(Price) as value
            FROM table_sales
            ${whereClause}
            GROUP BY Suburb
            ORDER BY value DESC
            LIMIT ?
        `;
        
        const [rows] = await pool.execute(query, [...params, limit]);
        return rows;
    } catch (error) {
        console.error('Error fetching top suburbs:', error);
        throw error;
    }
}

// Fungsi untuk mengambil seller performance
async function getSellerPerformance(filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                SellerG as name,
                COUNT(*) as deals,
                SUM(Price) as revenue,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice
            FROM table_sales
            ${whereClause}
            GROUP BY SellerG
            ORDER BY revenue DESC
            LIMIT 20
        `;
        
        const [rows] = await pool.execute(query, params);
        return rows;
    } catch (error) {
        console.error('Error fetching seller performance:', error);
        throw error;
    }
}

// Fungsi untuk mengambil region statistics
async function getRegionStats(filters = {}) {
    try {
        const { whereClause, params } = buildWhereClause(filters);
        
        const query = `
            SELECT 
                Regionname as name,
                COUNT(*) as count,
                SUM(Price) as revenue
            FROM table_sales
            ${whereClause}
            GROUP BY Regionname
            ORDER BY count DESC
        `;
        
        const [rows] = await pool.execute(query, params);
        return rows;
    } catch (error) {
        console.error('Error fetching region stats:', error);
        throw error;
    }
}

// ========================================
// DRILL-DOWN FUNCTIONS
// ========================================

// Fungsi drill-down berdasarkan tipe properti
async function getDrillDownByType(type) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb,
                Type,
                Rooms,
                Price,
                Date,
                SellerG,
                Distance,
                Landsize,
                BuildingArea,
                Regionname
            FROM table_sales
            WHERE Type = ?
            ORDER BY Date DESC
            LIMIT 100
        `, [type]);
        
        // Get summary stats
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalCount,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            WHERE Type = ?
        `, [type]);
        
        return {
            data: rows,
            summary: stats[0]
        };
    } catch (error) {
        console.error('Error in getDrillDownByType:', error);
        throw error;
    }
}

// Fungsi drill-down berdasarkan suburb
async function getDrillDownBySuburb(suburb) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb,
                Type,
                Rooms,
                Price,
                Date,
                SellerG,
                Distance,
                Landsize,
                BuildingArea,
                Regionname
            FROM table_sales
            WHERE Suburb = ?
            ORDER BY Date DESC
            LIMIT 100
        `, [suburb]);
        
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalCount,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            WHERE Suburb = ?
        `, [suburb]);
        
        return {
            data: rows,
            summary: stats[0]
        };
    } catch (error) {
        console.error('Error in getDrillDownBySuburb:', error);
        throw error;
    }
}

// Fungsi drill-down berdasarkan seller
async function getDrillDownBySeller(seller) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb,
                Type,
                Rooms,
                Price,
                Date,
                SellerG,
                Distance,
                Landsize,
                BuildingArea,
                Regionname
            FROM table_sales
            WHERE SellerG = ?
            ORDER BY Date DESC
            LIMIT 100
        `, [seller]);
        
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalCount,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            WHERE SellerG = ?
        `, [seller]);
        
        return {
            data: rows,
            summary: stats[0]
        };
    } catch (error) {
        console.error('Error in getDrillDownBySeller:', error);
        throw error;
    }
}

// Fungsi drill-down berdasarkan periode (year-month)
async function getDrillDownByPeriod(yearMonth) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb,
                Type,
                Rooms,
                Price,
                Date,
                SellerG,
                Distance,
                Landsize,
                BuildingArea,
                Regionname
            FROM table_sales
            WHERE DATE_FORMAT(Date, '%Y-%m') = ?
            ORDER BY Date DESC
            LIMIT 100
        `, [yearMonth]);
        
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalCount,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            WHERE DATE_FORMAT(Date, '%Y-%m') = ?
        `, [yearMonth]);
        
        return {
            data: rows,
            summary: stats[0]
        };
    } catch (error) {
        console.error('Error in getDrillDownByPeriod:', error);
        throw error;
    }
}

// Fungsi drill-down berdasarkan region
async function getDrillDownByRegion(region) {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                Suburb,
                Type,
                Rooms,
                Price,
                Date,
                SellerG,
                Distance,
                Landsize,
                BuildingArea,
                Regionname
            FROM table_sales
            WHERE Regionname = ?
            ORDER BY Date DESC
            LIMIT 100
        `, [region]);
        
        const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as totalCount,
                AVG(Price) as avgPrice,
                MIN(Price) as minPrice,
                MAX(Price) as maxPrice,
                SUM(Price) as totalRevenue
            FROM table_sales
            WHERE Regionname = ?
        `, [region]);
        
        return {
            data: rows,
            summary: stats[0]
        };
    } catch (error) {
        console.error('Error in getDrillDownByRegion:', error);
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
    getRegionStats,
    // Drill-down functions
    getDrillDownByType,
    getDrillDownBySuburb,
    getDrillDownBySeller,
    getDrillDownByPeriod,
    getDrillDownByRegion
};
