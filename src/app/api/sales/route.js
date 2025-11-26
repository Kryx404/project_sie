import { NextResponse } from 'next/server';

// Import service (gunakan dynamic import karena Next.js App Router)
const salesService = require('@/lib/salesService');

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type') || 'all';

        let data;

        switch (type) {
            case 'kpi':
                data = await salesService.getKPIStats();
                break;
            case 'trend':
                data = await salesService.getMarginTrend();
                break;
            case 'property-types':
                data = await salesService.getPropertyTypeStats();
                break;
            case 'suburbs':
                const limit = parseInt(searchParams.get('limit')) || 10;
                data = await salesService.getTopSuburbs(limit);
                break;
            case 'sellers':
                data = await salesService.getSellerPerformance();
                break;
            case 'regions':
                data = await salesService.getRegionStats();
                break;
            case 'all':
            default:
                data = await salesService.getAllSales();
                break;
        }

        return NextResponse.json({
            success: true,
            data: data
        });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message
            },
            { status: 500 }
        );
    }
}
