export default function StatCard({
    title,
    value,
    icon: Icon,
    trend,
    trendValue,
    color = "blue",
}) {
    const colorClasses = {
        blue: "bg-primary/10 text-primary",
        green: "bg-chart-2/10 text-chart-2",
        purple: "bg-chart-4/10 text-chart-4",
        orange: "bg-chart-1/10 text-chart-1",
        red: "bg-destructive/10 text-destructive",
    };

    return (
        <div className="bg-card text-card-foreground rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-border">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                        {title}
                    </p>
                    <p className="text-3xl font-bold">{value}</p>
                    {trend && (
                        <p
                            className={`text-sm mt-2 ${
                                trend === "up"
                                    ? "text-chart-2"
                                    : "text-destructive"
                            }`}>
                            {trend === "up" ? "↑" : "↓"} {trendValue}
                        </p>
                    )}
                </div>
                {Icon && (
                    <div className={`p-3 rounded-full ${colorClasses[color]}`}>
                        <Icon size={24} />
                    </div>
                )}
            </div>
        </div>
    );
}
