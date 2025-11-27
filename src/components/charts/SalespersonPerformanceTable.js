"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import ChartCard from "@/components/ChartCard";

export default function SalespersonPerformanceTable({
    data,
    selectedSalesperson,
    onSalespersonSelect,
}) {
    return (
        <ChartCard title="Seller Performance">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Deals</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Avg Price</TableHead>
                        <TableHead>Price Range</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((person, idx) => (
                        <TableRow
                            key={idx}
                            className={`cursor-pointer hover:bg-muted/50 transition-colors ${
                                selectedSalesperson === person.name
                                    ? "bg-primary/10"
                                    : ""
                            }`}
                            onClick={() => onSalespersonSelect && onSalespersonSelect(person.name)}>
                            <TableCell className="font-medium">
                                {person.name}
                            </TableCell>
                            <TableCell>{person.deals}</TableCell>
                            <TableCell className="text-chart-2 font-semibold">
                                Rp {person.revenue}M
                            </TableCell>
                            <TableCell>
                                Rp {person.avgPrice}M
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                                Rp {person.minPrice}M - Rp {person.maxPrice}M
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {selectedSalesperson && (
                <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm text-primary">
                        <strong>Selected:</strong> {selectedSalesperson} - Click
                        to see detailed transactions
                    </p>
                </div>
            )}
        </ChartCard>
    );
}
