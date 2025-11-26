"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import ChartCard from "@/components/ChartCard";

export default function SalespersonPerformanceTable({
    data,
    selectedSalesperson,
    onSalespersonSelect,
}) {
    return (
        <ChartCard title="Salesperson Performance">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Orders</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Avg Disc%</TableHead>
                        <TableHead>Region</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((person, idx) => (
                        <TableRow
                            key={idx}
                            className={`cursor-pointer ${
                                selectedSalesperson === person.name
                                    ? "bg-primary/10"
                                    : ""
                            }`}
                            onClick={() => onSalespersonSelect(person.name)}>
                            <TableCell className="font-medium">
                                {person.name}
                            </TableCell>
                            <TableCell>{person.orders}</TableCell>
                            <TableCell className="text-chart-2 font-semibold">
                                ${(person.revenue / 1000000).toFixed(2)}M
                            </TableCell>
                            <TableCell>{person.avgDiscount}%</TableCell>
                            <TableCell>
                                <Badge variant="outline">{person.region}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {selectedSalesperson && (
                <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm text-primary">
                        <strong>Selected:</strong> {selectedSalesperson} - Click
                        to see detailed orders
                    </p>
                </div>
            )}
        </ChartCard>
    );
}
