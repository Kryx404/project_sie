import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import ChartCard from "@/components/ChartCard";

export default function DiscountEffectivenessChart({
    data,
    onSalespersonClick,
}) {
    return (
        <ChartCard title="Discount Effectiveness">
            <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        type="number"
                        dataKey="discount"
                        name="Discount %"
                        label={{
                            value: "Discount %",
                            position: "insideBottom",
                            offset: -5,
                        }}
                    />
                    <YAxis
                        type="number"
                        dataKey="revenue"
                        name="Revenue"
                        tickFormatter={(value) =>
                            `$${(value / 1000).toFixed(0)}K`
                        }
                    />
                    <Tooltip
                        formatter={(value, name) => {
                            if (name === "Revenue")
                                return `$${(value / 1000).toFixed(0)}K`;
                            return `${value}%`;
                        }}
                        cursor={{ strokeDasharray: "3 3" }}
                    />
                    <Scatter
                        data={data}
                        fill="hsl(var(--chart-4))"
                        onClick={(data) =>
                            onSalespersonClick?.(data.salesperson)
                        }
                    />
                </ScatterChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}
