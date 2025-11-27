import { NextResponse } from 'next/server';

const salesService = require('@/lib/salesService');

/**
 * API endpoint untuk drill-down data
 * Query parameters:
 * - type: 'property-type' | 'suburb' | 'seller' | 'period' | 'region'
 * - value: nilai yang akan di-filter
 */
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const value = searchParams.get('value');

        if (!type || !value) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Missing required parameters: type and value'
                },
                { status: 400 }
            );
        }

        let result;

        switch (type) {
            case 'property-type':
                result = await salesService.getDrillDownByType(value);
                break;
            case 'suburb':
                result = await salesService.getDrillDownBySuburb(value);
                break;
            case 'seller':
                result = await salesService.getDrillDownBySeller(value);
                break;
            case 'period':
                result = await salesService.getDrillDownByPeriod(value);
                break;
            case 'region':
                result = await salesService.getDrillDownByRegion(value);
                break;
            default:
                return NextResponse.json(
                    {
                        success: false,
                        error: `Invalid drill-down type: ${type}`
                    },
                    { status: 400 }
                );
        }

        return NextResponse.json({
            success: true,
            type: type,
            value: value,
            data: result.data,
            summary: result.summary
        });

    } catch (error) {
        console.error('Drill-down API Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message
            },
            { status: 500 }
        );
    }
}
