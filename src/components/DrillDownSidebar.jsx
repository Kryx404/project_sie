"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function DrillDownSidebar({ isOpen, onClose, drillDownType, drillDownValue }) {
    const [data, setData] = useState(null);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch drill-down data saat sidebar dibuka
    useEffect(() => {
        if (isOpen && drillDownType && drillDownValue) {
            fetchDrillDownData();
        }
    }, [isOpen, drillDownType, drillDownValue]);

    async function fetchDrillDownData() {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(
                `/api/drill-down?type=${drillDownType}&value=${encodeURIComponent(drillDownValue)}`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.success) {
                setData(result.data);
                setSummary(result.summary);
            } else {
                throw new Error(result.error || 'Failed to fetch drill-down data');
            }
        } catch (err) {
            console.error('Error fetching drill-down data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // Format title berdasarkan drill-down type
    const getTitle = () => {
        const typeLabels = {
            'property-type': 'Property Type',
            'suburb': 'Suburb',
            'seller': 'Seller',
            'period': 'Period',
            'region': 'Region'
        };
        return `${typeLabels[drillDownType] || 'Detail'}: ${drillDownValue}`;
    };

    // Format currency
    const formatCurrency = (value) => {
        if (!value) return 'N/A';
        return `Rp ${(value / 1000000).toFixed(1)}M`;
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-[600px] lg:w-[700px] bg-background border-l border-border z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-border bg-card">
                        <div>
                            <h2 className="text-2xl font-bold text-foreground">
                                {getTitle()}
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Detail properties dan statistik
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            aria-label="Close sidebar"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {loading && (
                            <div className="flex items-center justify-center h-64">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                                    <p className="text-muted-foreground">Loading data...</p>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
                                <p className="text-destructive font-medium">Error</p>
                                <p className="text-sm text-muted-foreground mt-1">{error}</p>
                            </div>
                        )}

                        {!loading && !error && summary && (
                            <>
                                {/* Summary Statistics */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-card border border-border rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground">Total Properties</p>
                                        <p className="text-2xl font-bold text-foreground mt-1">
                                            {summary.totalCount?.toLocaleString() || 0}
                                        </p>
                                    </div>
                                    <div className="bg-card border border-border rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                                        <p className="text-2xl font-bold text-foreground mt-1">
                                            {formatCurrency(summary.totalRevenue)}
                                        </p>
                                    </div>
                                    <div className="bg-card border border-border rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground">Avg Price</p>
                                        <p className="text-2xl font-bold text-foreground mt-1">
                                            {formatCurrency(summary.avgPrice)}
                                        </p>
                                    </div>
                                    <div className="bg-card border border-border rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground">Price Range</p>
                                        <p className="text-sm font-medium text-foreground mt-1">
                                            {formatCurrency(summary.minPrice)} - {formatCurrency(summary.maxPrice)}
                                        </p>
                                    </div>
                                </div>

                                {/* Data Table */}
                                <div className="bg-card border border-border rounded-lg overflow-hidden">
                                    <div className="p-4 border-b border-border">
                                        <h3 className="font-semibold text-foreground">
                                            Recent Transactions (Latest 100)
                                        </h3>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-muted">
                                                <tr>
                                                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                                        Date
                                                    </th>
                                                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                                        Suburb
                                                    </th>
                                                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                                        Type
                                                    </th>
                                                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                                        Rooms
                                                    </th>
                                                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                                                        Price
                                                    </th>
                                                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                                        Seller
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {data && data.length > 0 ? (
                                                    data.map((item, index) => (
                                                        <tr key={index} className="hover:bg-muted/50 transition-colors">
                                                            <td className="px-4 py-3 text-sm text-foreground whitespace-nowrap">
                                                                {formatDate(item.Date)}
                                                            </td>
                                                            <td className="px-4 py-3 text-sm text-foreground">
                                                                {item.Suburb}
                                                            </td>
                                                            <td className="px-4 py-3 text-sm text-foreground">
                                                                <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                                                                    {item.Type?.toUpperCase()}
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3 text-sm text-foreground">
                                                                {item.Rooms}
                                                            </td>
                                                            <td className="px-4 py-3 text-sm text-foreground text-right font-medium">
                                                                {formatCurrency(item.Price)}
                                                            </td>
                                                            <td className="px-4 py-3 text-sm text-muted-foreground">
                                                                {item.SellerG || 'N/A'}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="6" className="px-4 py-8 text-center text-muted-foreground">
                                                            No data available
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
