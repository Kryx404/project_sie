import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import ChartCard from "@/components/ChartCard";

export default function MarginTrendChart({ data }) {
    return (
        <ChartCard title="Margin % per Territory (Trend)">
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" style={{ fontSize: "12px" }} />
                    <YAxis style={{ fontSize: "12px" }} />
                    <Tooltip />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="Eastern"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                    />
                    <Line
                        type="monotone"
                        dataKey="Western"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                    />
                    <Line
                        type="monotone"
                        dataKey="Northern"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                    />
                    <Line
                        type="monotone"
                        dataKey="Southern"
                        stroke="hsl(var(--destructive))"
                        strokeWidth={2}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}
