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

export default function SubcategoryCancellationChart({ data, onTypeClick }) {
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);

    const handleBarClick = (data) => {
        setSelectedSubcategory(data);
        if (onTypeClick && data.category) {
            onTypeClick(data.category);
        }
    };

    return (
        <ChartCard title="Property Type Distribution">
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
                        dataKey="count"
                        fill="hsl(var(--primary))"
                        onClick={handleBarClick}
                        cursor="pointer"
                    />
                </BarChart>
            </ResponsiveContainer>

            <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                    Properties by Type
                </h3>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Type</TableHead>
                            <TableHead>Count</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item, idx) => (
                            <TableRow 
                                key={idx}
                                onClick={() => onTypeClick && onTypeClick(item.category)}
                                className={onTypeClick ? "cursor-pointer hover:bg-muted/50" : ""}
                            >
                                <TableCell className="font-medium">{item.category.toUpperCase()}</TableCell>
                                <TableCell className="font-semibold text-primary">
                                    {item.count?.toLocaleString() || 0}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ChartCard>
    );
}
