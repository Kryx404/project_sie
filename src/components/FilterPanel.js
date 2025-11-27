"use client";

import { useState } from "react";
import { Calendar, MapPin, Home } from "lucide-react";
import { SelectNative } from "@/components/ui/select-native";
import { Label } from "@/components/ui/label";

export default function FilterPanel({ onFilterChange }) {
    const [timeWindow, setTimeWindow] = useState("All");
    const [region, setRegion] = useState("All");
    const [propertyType, setPropertyType] = useState("All");

    const handleFilterChange = (type, value) => {
        if (type === "time") setTimeWindow(value);
        if (type === "region") setRegion(value);
        if (type === "propertyType") setPropertyType(value);

        onFilterChange?.({
            time: timeWindow,
            region,
            propertyType,
            [type]: value,
        });
    };

    return (
        <div className="bg-card text-card-foreground rounded-lg shadow-md p-6 mb-6 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Time Period Filter */}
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
                        <option value="All">All Time</option>
                        <option value="2017">2017</option>
                        <option value="2016">2016</option>
                        <option value="Last6Months">Last 6 Months</option>
                        <option value="Last3Months">Last 3 Months</option>
                    </SelectNative>
                </div>

                {/* Region Filter */}
                <div>
                    <Label className="flex items-center gap-2 mb-2">
                        <MapPin size={16} />
                        Region
                    </Label>
                    <SelectNative
                        value={region}
                        onChange={(e) =>
                            handleFilterChange("region", e.target.value)
                        }>
                        <option value="All">All Regions</option>
                        <option value="Northern Metropolitan">Northern Metropolitan</option>
                        <option value="Western Metropolitan">Western Metropolitan</option>
                        <option value="Southern Metropolitan">Southern Metropolitan</option>
                        <option value="Eastern Metropolitan">Eastern Metropolitan</option>
                        <option value="South-Eastern Metropolitan">South-Eastern Metropolitan</option>
                        <option value="Eastern Victoria">Eastern Victoria</option>
                        <option value="Northern Victoria">Northern Victoria</option>
                        <option value="Western Victoria">Western Victoria</option>
                    </SelectNative>
                </div>

                {/* Property Type Filter */}
                <div>
                    <Label className="flex items-center gap-2 mb-2">
                        <Home size={16} />
                        Property Type
                    </Label>
                    <SelectNative
                        value={propertyType}
                        onChange={(e) =>
                            handleFilterChange("propertyType", e.target.value)
                        }>
                        <option value="All">All Types</option>
                        <option value="h">House</option>
                        <option value="u">Unit</option>
                        <option value="t">Townhouse</option>
                    </SelectNative>
                </div>
            </div>
        </div>
    );
}
