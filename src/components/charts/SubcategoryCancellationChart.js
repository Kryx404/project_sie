"use client";

import { useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import ChartCard from "@/components/ChartCard";

export default function SubcategoryCancellationChart({ data }) {
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);

    return (
        <ChartCard title="Subcategory % Cancelled">
            <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="category"
                        style={{ fontSize: "10px" }}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                    />
                    <YAxis style={{ fontSize: "12px" }} />
                    <Tooltip />
                    <Bar
                        dataKey="cancelRate"
                        fill="hsl(var(--destructive))"
                        onClick={(data) => setSelectedSubcategory(data)}
                        cursor="pointer"
                    />
                </BarChart>
            </ResponsiveContainer>

            <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Lost Revenue by Category
                </h3>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Category</TableHead>
                            <TableHead>Lost Revenue</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item, idx) => (
                            <TableRow key={idx}>
                                <TableCell>{item.category}</TableCell>
                                <TableCell className="text-destructive font-semibold">
                                    ${(item.lostRevenue / 1000).toFixed(0)}K
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ChartCard>
    );
}
