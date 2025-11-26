export default function DashboardHeader() {
    return (
        <header className="bg-primary text-primary-foreground shadow-lg">
            <div className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Executive Dashboard
                        </h1>
                        <p className="text-primary-foreground/80 text-sm mt-1">
                            Property Sales Analytics - Melbourne
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-primary-foreground/80">
                            Last Updated
                        </p>
                        <p className="font-semibold">
                            {new Date().toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
