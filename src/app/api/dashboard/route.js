import { NextResponse } from 'next/server';

const salesService = require('@/lib/salesService');

/**
 * API endpoint untuk mendapatkan semua data dashboard sekaligus
 * Support filter: time, region, propertyType
 */
export async function GET(request) {
    try {
        // Extract filter parameters from URL
        const { searchParams } = new URL(request.url);
        const filters = {
            time: searchParams.get('time') || 'All',
            region: searchParams.get('region') || 'All',
            propertyType: searchParams.get('propertyType') || 'All'
        };

        // Fetch semua data secara parallel untuk performa lebih baik
        const [
            kpiStats,
            marginTrend,
            propertyTypes,
            topSuburbs,
            sellerPerformance,
            regionStats
        ] = await Promise.all([
            salesService.getKPIStats(filters),
            salesService.getMarginTrend(filters),
            salesService.getPropertyTypeStats(filters),
            salesService.getTopSuburbs(20, filters),
            salesService.getSellerPerformance(filters),
            salesService.getRegionStats(filters)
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
    return data.map(item => {
        const revenue = item.revenue || 0;
        const avgPrice = item.avgPrice || 0;
        const count = item.count || 0;
        
        // Calculate margin as percentage (avgPrice relative to total revenue per property)
        const margin = count > 0 ? parseFloat(((avgPrice / (revenue / count)) * 100).toFixed(1)) : 0;
        
        return {
            month: item.month,
            yearMonth: item.yearMonth,
            margin: margin,
            revenue: parseFloat((revenue / 1000000).toFixed(1))
        };
    });
}

function transformPropertyTypes(data) {
    return data.map(item => ({
        category: item.category,
        cancellationRate: 0, // No cancellation data in database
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



function transformSellerTable(data) {
    return data.slice(0, 10).map((seller, index) => ({
        id: index + 1,
        name: seller.name,
        revenue: parseFloat((seller.revenue / 1000000).toFixed(1)),
        deals: seller.deals,
        avgPrice: parseFloat((seller.avgPrice / 1000000).toFixed(2)),
        minPrice: parseFloat((seller.minPrice / 1000000).toFixed(2)),
        maxPrice: parseFloat((seller.maxPrice / 1000000).toFixed(2))
    }));
}
