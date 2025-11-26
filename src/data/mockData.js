// Mock Data untuk Executive Dashboard

export const kpiStats = [
    {
        title: "Total Revenue",
        value: "Rp 45.2M",
        change: "+12.5%",
        trend: "up",
        description: "vs last month"
    },
    {
        title: "Active Properties",
        value: "1,234",
        change: "+8.3%",
        trend: "up",
        description: "total listings"
    },
    {
        title: "Avg. Margin",
        value: "18.5%",
        change: "-2.1%",
        trend: "down",
        description: "profit margin"
    },
    {
        title: "Conversion Rate",
        value: "24.8%",
        change: "+5.2%",
        trend: "up",
        description: "lead to sale"
    }
];

export const marginTrendData = [
    { month: "Jan", margin: 15.2, revenue: 38.5 },
    { month: "Feb", margin: 16.8, revenue: 41.2 },
    { month: "Mar", margin: 17.5, revenue: 43.8 },
    { month: "Apr", margin: 18.2, revenue: 44.5 },
    { month: "May", margin: 17.8, revenue: 42.3 },
    { month: "Jun", margin: 18.5, revenue: 45.2 }
];

export const subcategoryCancellation = [
    { category: "Apartment", cancellationRate: 12.5, count: 45 },
    { category: "House", cancellationRate: 8.3, count: 28 },
    { category: "Villa", cancellationRate: 15.2, count: 18 },
    { category: "Land", cancellationRate: 6.8, count: 12 },
    { category: "Commercial", cancellationRate: 10.5, count: 22 }
];

export const top20Customers = [
    { name: "PT Properti Sejahtera", value: 5.2, deals: 12 },
    { name: "CV Maju Jaya", value: 4.8, deals: 8 },
    { name: "PT Indo Realty", value: 4.2, deals: 10 },
    { name: "Budi Santoso", value: 3.8, deals: 6 },
    { name: "PT Graha Utama", value: 3.5, deals: 7 },
    { name: "Siti Nurhaliza", value: 3.2, deals: 5 },
    { name: "PT Mega Property", value: 2.9, deals: 9 },
    { name: "Ahmad Wijaya", value: 2.7, deals: 4 },
    { name: "PT Sukses Bersama", value: 2.5, deals: 6 },
    { name: "Dewi Lestari", value: 2.3, deals: 3 }
];

export const categoryConcentration = [
    { name: "Apartment", value: 35, color: "#3b82f6" },
    { name: "House", value: 28, color: "#10b981" },
    { name: "Villa", value: 18, color: "#f59e0b" },
    { name: "Land", value: 12, color: "#ef4444" },
    { name: "Commercial", value: 7, color: "#8b5cf6" }
];

export const discountEffectiveness = [
    { salesperson: "John Doe", discount: 5, margin: 22.5, revenue: 8.5 },
    { salesperson: "Jane Smith", discount: 8, margin: 20.2, revenue: 12.3 },
    { salesperson: "Bob Wilson", discount: 12, margin: 18.5, revenue: 15.8 },
    { salesperson: "Alice Brown", discount: 6, margin: 21.8, revenue: 9.2 },
    { salesperson: "Charlie Davis", discount: 10, margin: 19.5, revenue: 11.5 },
    { salesperson: "Diana Miller", discount: 7, margin: 20.8, revenue: 10.2 },
    { salesperson: "Frank Johnson", discount: 15, margin: 16.2, revenue: 18.5 },
    { salesperson: "Grace Lee", discount: 9, margin: 19.8, revenue: 13.2 },
    { salesperson: "Henry Taylor", discount: 11, margin: 18.9, revenue: 14.5 },
    { salesperson: "Ivy Chen", discount: 4, margin: 23.2, revenue: 7.8 }
];

export const salespersonTable = [
    {
        id: 1,
        name: "John Doe",
        revenue: 8.5,
        margin: 22.5,
        deals: 45,
        avgDiscount: 5,
        conversionRate: 28.5
    },
    {
        id: 2,
        name: "Jane Smith",
        revenue: 12.3,
        margin: 20.2,
        deals: 62,
        avgDiscount: 8,
        conversionRate: 32.1
    },
    {
        id: 3,
        name: "Bob Wilson",
        revenue: 15.8,
        margin: 18.5,
        deals: 78,
        avgDiscount: 12,
        conversionRate: 35.8
    },
    {
        id: 4,
        name: "Alice Brown",
        revenue: 9.2,
        margin: 21.8,
        deals: 48,
        avgDiscount: 6,
        conversionRate: 29.2
    },
    {
        id: 5,
        name: "Charlie Davis",
        revenue: 11.5,
        margin: 19.5,
        deals: 55,
        avgDiscount: 10,
        conversionRate: 31.5
    },
    {
        id: 6,
        name: "Diana Miller",
        revenue: 10.2,
        margin: 20.8,
        deals: 52,
        avgDiscount: 7,
        conversionRate: 30.2
    },
    {
        id: 7,
        name: "Frank Johnson",
        revenue: 18.5,
        margin: 16.2,
        deals: 92,
        avgDiscount: 15,
        conversionRate: 38.5
    },
    {
        id: 8,
        name: "Grace Lee",
        revenue: 13.2,
        margin: 19.8,
        deals: 68,
        avgDiscount: 9,
        conversionRate: 33.8
    }
];
