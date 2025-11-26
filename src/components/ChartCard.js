export default function ChartCard({ title, children, className = "" }) {
    return (
        <div
            className={`bg-card text-card-foreground rounded-lg shadow-md p-6 border border-border ${className}`}>
            {title && <h2 className="text-lg font-bold mb-4">{title}</h2>}
            {children}
        </div>
    );
}
