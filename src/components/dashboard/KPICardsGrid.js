import { DollarSign, TrendingUp, XCircle, Users, Clock } from "lucide-react";
import StatCard from "@/components/StatCard";

export default function KPICardsGrid({ kpiStats }) {
    const revenueChange = (
        ((kpiStats.totalRevenue - kpiStats.totalRevenuePrev) /
            kpiStats.totalRevenuePrev) *
        100
    ).toFixed(1);
    const marginChange = (
        kpiStats.grossMargin - kpiStats.grossMarginPrev
    ).toFixed(1);
    const cancelChange = (
        kpiStats.cancelRate - kpiStats.cancelRatePrev
    ).toFixed(1);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
            <StatCard
                title="Total Revenue (MTD)"
                value={`$${(kpiStats.totalRevenue / 1000000).toFixed(1)}M`}
                icon={DollarSign}
                color="blue"
                trend={revenueChange > 0 ? "up" : "down"}
                trendValue={`${revenueChange}%`}
            />
            <StatCard
                title="Gross Margin %"
                value={`${kpiStats.grossMargin}%`}
                icon={TrendingUp}
                color="green"
                trend="up"
                trendValue={`+${marginChange}%`}
            />
            <StatCard
                title="Cancel Rate %"
                value={`${kpiStats.cancelRate}%`}
                icon={XCircle}
                color={kpiStats.cancelRate > 15 ? "red" : "orange"}
                trend={cancelChange < 0 ? "up" : "down"}
                trendValue={`${Math.abs(cancelChange)}%`}
            />
            <StatCard
                title="Top 20 AOQ"
                value={`$${(kpiStats.top20AOQ / 1000000).toFixed(2)}M`}
                icon={Users}
                color="purple"
            />
            <StatCard
                title="Avg Recency NA"
                value={`${kpiStats.avgRecencyNA}d`}
                icon={Clock}
                color="blue"
            />
            <StatCard
                title="Avg Recency EU"
                value={`${kpiStats.avgRecencyEU}d`}
                icon={Clock}
                color="green"
            />
        </div>
    );
}
