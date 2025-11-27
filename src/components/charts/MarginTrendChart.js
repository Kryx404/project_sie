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

export default function MarginTrendChart({ data, onPeriodClick }) {
    const handleClick = (data) => {
        if (onPeriodClick && data && data.activePayload && data.activePayload[0]) {
            const yearMonth = data.activePayload[0].payload.yearMonth;
            if (yearMonth) {
                onPeriodClick(yearMonth);
            }
        }
    };

    return (
        <ChartCard title="Margin % Trend (6 Months)">
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} onClick={handleClick}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" style={{ fontSize: "12px" }} />
                    <YAxis style={{ fontSize: "12px" }} />
                    <Tooltip />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="margin"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        name="Margin %"
                        cursor="pointer"
                    />
                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        name="Revenue (M)"
                        cursor="pointer"
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartCard>
    );
}
