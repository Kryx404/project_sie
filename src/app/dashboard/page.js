"use client";

import { useState, useEffect } from "react";
import FilterPanel from "@/components/FilterPanel";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import MarginTrendChart from "@/components/charts/MarginTrendChart";
import SubcategoryCancellationChart from "@/components/charts/SubcategoryCancellationChart";
import CustomerAnalytics from "@/components/charts/CustomerAnalytics";
import SalespersonPerformanceTable from "@/components/charts/SalespersonPerformanceTable";
import { ModeToggle } from "@/components/buttonthemes";
import DrillDownSidebar from "@/components/DrillDownSidebar";

export default function ExecutiveDashboard() {
    const [selectedSalesperson, setSelectedSalesperson] = useState(null);
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Filter state
    const [filters, setFilters] = useState({
        time: 'All',
        region: 'All',
        propertyType: 'All'
    });
    
    // Drill-down sidebar state
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [drillDownType, setDrillDownType] = useState(null);
    const [drillDownValue, setDrillDownValue] = useState(null);

    // Fetch data dari API saat component mount atau filter berubah
    useEffect(() => {
        async function fetchDashboardData() {
            try {
                setLoading(true);
                
                // Build query string dari filters
                const queryParams = new URLSearchParams();
                if (filters.time !== 'All') queryParams.append('time', filters.time);
                if (filters.region !== 'All') queryParams.append('region', filters.region);
                if (filters.propertyType !== 'All') queryParams.append('propertyType', filters.propertyType);
                
                const url = `/api/dashboard${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                
                if (result.success) {
                    setDashboardData(result.data);
                    setError(null);
                } else {
                    throw new Error(result.error || 'Failed to fetch dashboard data');
                }
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboardData();
    }, [filters]); // Re-fetch saat filters berubah

    const handleFilterChange = (newFilters) => {
        console.log("Filters changed:", newFilters);
        setFilters(newFilters);
    };

    // Handler untuk drill-down
    const handleDrillDown = (type, value) => {
        setDrillDownType(type);
        setDrillDownValue(value);
        setSidebarOpen(true);
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading dashboard data...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="text-destructive text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold mb-2">Error Loading Data</h2>
                    <p className="text-muted-foreground mb-4">{error}</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    // No data state
    if (!dashboardData) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <p className="text-muted-foreground">No data available</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <DashboardHeader />

            <main className="container mx-auto px-4 py-8">
                {/* Filter Panel */}
                <FilterPanel filters={filters} onFilterChange={handleFilterChange} />

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Left - Trend Chart */}
                    <MarginTrendChart 
                        data={dashboardData.marginTrendData}
                        onPeriodClick={(yearMonth) => handleDrillDown('period', yearMonth)}
                    />

                    {/* Middle - Bar Chart + Table */}
                    <SubcategoryCancellationChart
                        data={dashboardData.subcategoryCancellation}
                        onTypeClick={(type) => handleDrillDown('property-type', type)}
                    />

                    {/* Right - Customer Analytics */}
                    <CustomerAnalytics
                        categoryConcentration={dashboardData.categoryConcentration}
                        topCustomers={dashboardData.top20Customers}
                        onSuburbClick={(suburb) => handleDrillDown('suburb', suburb)}
                        onRegionClick={(region) => handleDrillDown('region', region)}
                    />
                </div>

                {/* Bottom Row - Salesperson Performance Table */}
                <div className="mb-8">
                    <SalespersonPerformanceTable
                        data={dashboardData.salespersonTable}
                        selectedSalesperson={selectedSalesperson}
                        onSalespersonSelect={(seller) => {
                            setSelectedSalesperson(seller);
                            handleDrillDown('seller', seller);
                        }}
                    />
                </div>
            </main>

            {/* Theme Toggle Button */}
            <ModeToggle />

            {/* Drill-Down Sidebar */}
            <DrillDownSidebar
                isOpen={sidebarOpen}
                onClose={closeSidebar}
                drillDownType={drillDownType}
                drillDownValue={drillDownValue}
            />

            {/* Footer */}
            <footer className="bg-card text-card-foreground border-t border-border mt-12">
                <div className="container mx-auto px-4 py-6 text-center">
                    <p className="text-muted-foreground">
                        &copy; 2025 Executive Information System - Property
                        Sales Analytics
                    </p>
                </div>
            </footer>
        </div>
    );
}
