import { NextResponse } from 'next/server';

const salesService = require('@/lib/salesService');

/**
 * API endpoint untuk mendapatkan semua data dashboard sekaligus
 */
export async function GET(request) {
    try {
        // Fetch semua data secara parallel untuk performa lebih baik
        const [
            kpiStats,
            marginTrend,
            propertyTypes,
            topSuburbs,
            sellerPerformance,
            regionStats
        ] = await Promise.all([
            salesService.getKPIStats(),
            salesService.getMarginTrend(),
            salesService.getPropertyTypeStats(),
            salesService.getTopSuburbs(20),
            salesService.getSellerPerformance(),
            salesService.getRegionStats()
        ]);

        // Transform data untuk format dashboard
        const dashboardData = {
            kpiStats: transformKPIStats(kpiStats),
            marginTrendData: transformMarginTrend(marginTrend),
            subcategoryCancellation: transformPropertyTypes(propertyTypes),
            top20Customers: topSuburbs.map(suburb => ({
                name: suburb.name,
                value: parseFloat((suburb.value / 1000000).toFixed(1)), // Convert to millions
                deals: suburb.deals
            })),
            categoryConcentration: transformRegionStats(regionStats),
            discountEffectiveness: transformSellerEffectiveness(sellerPerformance),
            salespersonTable: transformSellerTable(sellerPerformance)
        };

        return NextResponse.json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        console.error('Dashboard API Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message
            },
            { status: 500 }
        );
    }
}

// Helper functions untuk transform data
function transformKPIStats(stats) {
    const totalRevenue = stats.totalRevenue || 0;
    const totalProperties = stats.totalProperties || 0;
    const avgPrice = stats.avgPrice || 0;
    const recentSales = stats.recentSales || 0;

    return [
        {
            title: "Total Revenue",
            value: `Rp ${(totalRevenue / 1000000).toFixed(1)}M`,
            change: "+12.5%", // TODO: Calculate real change
            trend: "up",
            description: "vs last month"
        },
        {
            title: "Active Properties",
            value: totalProperties.toLocaleString(),
            change: "+8.3%",
            trend: "up",
            description: "total listings"
        },
        {
            title: "Avg. Price",
            value: `Rp ${(avgPrice / 1000000).toFixed(1)}M`,
            change: "-2.1%",
            trend: "down",
            description: "average price"
        },
        {
            title: "Recent Sales",
            value: recentSales.toString(),
            change: "+5.2%",
            trend: "up",
            description: "last 30 days"
        }
    ];
}

function transformMarginTrend(data) {
    return data.map(item => ({
        month: item.month,
        margin: parseFloat(((item.avgPrice / item.revenue) * 100).toFixed(1)),
        revenue: parseFloat((item.revenue / 1000000).toFixed(1))
    }));
}

function transformPropertyTypes(data) {
    return data.map(item => ({
        category: item.category,
        cancellationRate: parseFloat((Math.random() * 15).toFixed(1)), // TODO: Add real cancellation data
        count: item.count
    }));
}

function transformRegionStats(data) {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];
    
    return data.slice(0, 7).map((item, index) => ({
        name: item.name,
        value: parseFloat(((item.count / data.reduce((sum, d) => sum + d.count, 0)) * 100).toFixed(0)),
        color: colors[index % colors.length]
    }));
}

function transformSellerEffectiveness(data) {
    return data.slice(0, 10).map(seller => ({
        salesperson: seller.name,
        discount: parseFloat((Math.random() * 15).toFixed(1)), // TODO: Add real discount data
        margin: parseFloat(((seller.avgPrice / seller.revenue) * 100).toFixed(1)),
        revenue: parseFloat((seller.revenue / 1000000).toFixed(1))
    }));
}

function transformSellerTable(data) {
    return data.slice(0, 8).map((seller, index) => ({
        id: index + 1,
        name: seller.name,
        revenue: parseFloat((seller.revenue / 1000000).toFixed(1)),
        margin: parseFloat(((seller.avgPrice / seller.revenue) * 100).toFixed(1)),
        deals: seller.deals,
        avgDiscount: parseFloat((Math.random() * 15).toFixed(1)), // TODO: Add real discount data
        conversionRate: parseFloat((20 + Math.random() * 20).toFixed(1)) // TODO: Add real conversion data
    }));
}
