import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import ChartCard from "@/components/ChartCard";

const COLORS = [
    "hsl(var(--primary))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-1))",
    "hsl(var(--destructive))",
];

export default function CustomerAnalytics({
    categoryConcentration,
    topCustomers,
    onSuburbClick,
    onRegionClick,
}) {
    const handlePieClick = (data) => {
        if (onRegionClick && data && data.name) {
            onRegionClick(data.name);
        }
    };

    return (
        <ChartCard title="Customer Analytics">
            {/* Category Concentration Pie */}
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Region Distribution
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                        <Pie
                            data={categoryConcentration}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) =>
                                `${name}: ${value}%`
                            }
                            outerRadius={70}
                            fill="#8884d8"
                            dataKey="value"
                            onClick={handlePieClick}
                            cursor="pointer">
                            {categoryConcentration.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.color || COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Top Suburbs */}
            <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Top 5 Suburbs
                </h3>
                <div className="space-y-2">
                    {topCustomers.slice(0, 5).map((customer, idx) => (
                        <div
                            key={idx}
                            onClick={() => onSuburbClick && onSuburbClick(customer.name)}
                            className={`flex justify-between items-center p-2 bg-muted rounded ${
                                onSuburbClick ? 'cursor-pointer hover:bg-muted/70 transition-colors' : ''
                            }`}>
                            <div>
                                <p className="font-medium text-sm text-foreground">
                                    {customer.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {customer.deals} deals
                                </p>
                            </div>
                            <p className="font-semibold text-primary">
                                Rp {customer.value}M
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </ChartCard>
    );
}
