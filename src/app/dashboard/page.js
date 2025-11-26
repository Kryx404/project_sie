"use client";

import { useState } from "react";
import FilterPanel from "@/components/FilterPanel";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import KPICardsGrid from "@/components/dashboard/KPICardsGrid";
import MarginTrendChart from "@/components/charts/MarginTrendChart";
import SubcategoryCancellationChart from "@/components/charts/SubcategoryCancellationChart";
import CustomerAnalytics from "@/components/charts/CustomerAnalytics";
import DiscountEffectivenessChart from "@/components/charts/DiscountEffectivenessChart";
import SalespersonPerformanceTable from "@/components/charts/SalespersonPerformanceTable";
import { ModeToggle } from "@/components/buttonthemes";
import {
    kpiStats,
    marginTrendData,
    subcategoryCancellation,
    top20Customers,
    categoryConcentration,
    discountEffectiveness,
    salespersonTable,
} from "@/data/mockData";

export default function ExecutiveDashboard() {
    const [selectedSalesperson, setSelectedSalesperson] = useState(null);

    const handleFilterChange = (filters) => {
        console.log("Filters changed:", filters);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <DashboardHeader />

            <main className="container mx-auto px-4 py-8">
                {/* Filter Panel */}
                <FilterPanel onFilterChange={handleFilterChange} />

                {/* Top Row - KPI Cards (Executive Snapshot) */}
                <KPICardsGrid kpiStats={kpiStats} />

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Left - Trend Chart */}
                    <MarginTrendChart data={marginTrendData} />

                    {/* Middle - Bar Chart + Table */}
                    <SubcategoryCancellationChart
                        data={subcategoryCancellation}
                    />

                    {/* Right - Customer Analytics */}
                    <CustomerAnalytics
                        categoryConcentration={categoryConcentration}
                        topCustomers={top20Customers}
                    />
                </div>

                {/* Bottom Row - Discount Effectiveness + Salesperson Table */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Discount Effectiveness Scatter */}
                    <DiscountEffectivenessChart
                        data={discountEffectiveness}
                        onSalespersonClick={setSelectedSalesperson}
                    />

                    {/* Salesperson Performance Table */}
                    <SalespersonPerformanceTable
                        data={salespersonTable}
                        selectedSalesperson={selectedSalesperson}
                        onSalespersonSelect={setSelectedSalesperson}
                    />
                </div>
            </main>

            {/* Theme Toggle Button */}
            <ModeToggle />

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
