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
}) {
    return (
        <ChartCard title="Customer Analytics">
            {/* Category Concentration Pie */}
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Category Concentration
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                        <Pie
                            data={categoryConcentration}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ category, value }) =>
                                `${category}: ${value}%`
                            }
                            outerRadius={70}
                            fill="#8884d8"
                            dataKey="value">
                            {categoryConcentration.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Top 20 Customers */}
            <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Top 5 Customers (AOQ)
                </h3>
                <div className="space-y-2">
                    {topCustomers.slice(0, 5).map((customer, idx) => (
                        <div
                            key={idx}
                            className="flex justify-between items-center p-2 bg-muted rounded">
                            <div>
                                <p className="font-medium text-sm text-foreground">
                                    {customer.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {customer.region}
                                </p>
                            </div>
                            <p className="font-semibold text-primary">
                                ${(customer.aoq / 1000000).toFixed(2)}M
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </ChartCard>
    );
}
