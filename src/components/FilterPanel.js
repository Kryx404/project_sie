"use client";

import { useState } from "react";
import { Calendar, MapPin, Package } from "lucide-react";
import { SelectNative } from "@/components/ui/select-native";
import { Label } from "@/components/ui/label";

export default function FilterPanel({ onFilterChange }) {
    const [timeWindow, setTimeWindow] = useState("MTD");
    const [territory, setTerritory] = useState("All");
    const [category, setCategory] = useState("All");

    const handleFilterChange = (type, value) => {
        if (type === "time") setTimeWindow(value);
        if (type === "territory") setTerritory(value);
        if (type === "category") setCategory(value);

        onFilterChange?.({
            time: timeWindow,
            territory,
            category,
            [type]: value,
        });
    };

    return (
        <div className="bg-card text-card-foreground rounded-lg shadow-md p-6 mb-6 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Time Window Filter */}
                <div>
                    <Label className="flex items-center gap-2 mb-2">
                        <Calendar size={16} />
                        Time Period
                    </Label>
                    <SelectNative
                        value={timeWindow}
                        onChange={(e) =>
                            handleFilterChange("time", e.target.value)
                        }>
                        <option value="MTD">Month to Date</option>
                        <option value="QTD">Quarter to Date</option>
                        <option value="YTD">Year to Date</option>
                        <option value="Last30">Last 30 Days</option>
                        <option value="Last90">Last 90 Days</option>
                    </SelectNative>
                </div>

                {/* Territory Filter */}
                <div>
                    <Label className="flex items-center gap-2 mb-2">
                        <MapPin size={16} />
                        Territory
                    </Label>
                    <SelectNative
                        value={territory}
                        onChange={(e) =>
                            handleFilterChange("territory", e.target.value)
                        }>
                        <option value="All">All Territories</option>
                        <option value="Eastern">Eastern</option>
                        <option value="Western">Western</option>
                        <option value="Northern">Northern</option>
                        <option value="Southern">Southern</option>
                    </SelectNative>
                </div>

                {/* Product Category Filter */}
                <div>
                    <Label className="flex items-center gap-2 mb-2">
                        <Package size={16} />
                        Product Category
                    </Label>
                    <SelectNative
                        value={category}
                        onChange={(e) =>
                            handleFilterChange("category", e.target.value)
                        }>
                        <option value="All">All Categories</option>
                        <option value="Residential">Residential</option>
                        <option value="Luxury">Luxury</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Industrial">Industrial</option>
                    </SelectNative>
                </div>
            </div>
        </div>
    );
}
