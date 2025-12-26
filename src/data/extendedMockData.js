// Extended mock data for all dashboard sections

// Conversion funnel data
export const conversionFunnelData = [
  { stage: 'Visitors', value: 10000, percentage: 100 },
  { stage: 'Product Views', value: 6500, percentage: 65 },
  { stage: 'Add to Cart', value: 3200, percentage: 32 },
  { stage: 'Checkout', value: 1800, percentage: 18 },
  { stage: 'Purchase', value: 1200, percentage: 12 },
];

// User retention data
export const retentionData = [
  { week: 'Week 1', users: 100 },
  { week: 'Week 2', users: 72 },
  { week: 'Week 3', users: 58 },
  { week: 'Week 4', users: 48 },
  { week: 'Week 5', users: 42 },
  { week: 'Week 6', users: 38 },
  { week: 'Week 7', users: 35 },
  { week: 'Week 8', users: 32 },
];

// Page views data
export const pageViewsData = [
  { page: 'Homepage', views: 45000, bounceRate: 32 },
  { page: 'Products', views: 32000, bounceRate: 28 },
  { page: 'Checkout', views: 18000, bounceRate: 45 },
  { page: 'About', views: 8500, bounceRate: 52 },
  { page: 'Blog', views: 12000, bounceRate: 38 },
  { page: 'Contact', views: 5200, bounceRate: 48 },
];

// Sales by region
export const salesByRegion = [
  { region: 'North America', sales: 125000, growth: 12.5 },
  { region: 'Europe', sales: 98000, growth: 8.2 },
  { region: 'Asia Pacific', sales: 76000, growth: 15.8 },
  { region: 'Latin America', sales: 34000, growth: 22.1 },
  { region: 'Middle East', sales: 21000, growth: 18.4 },
];

// Monthly sales comparison
export const monthlySalesData = [
  { month: 'Jan', current: 32000, previous: 28000 },
  { month: 'Feb', current: 35000, previous: 30000 },
  { month: 'Mar', current: 38000, previous: 32000 },
  { month: 'Apr', current: 42000, previous: 35000 },
  { month: 'May', current: 45000, previous: 38000 },
  { month: 'Jun', current: 48000, previous: 40000 },
  { month: 'Jul', current: 52000, previous: 42000 },
  { month: 'Aug', current: 55000, previous: 45000 },
  { month: 'Sep', current: 58000, previous: 48000 },
  { month: 'Oct', current: 62000, previous: 50000 },
  { month: 'Nov', current: 68000, previous: 55000 },
  { month: 'Dec', current: 75000, previous: 60000 },
];

// Top selling products
export const topProducts = [
  { id: 1, name: 'MacBook Pro 16"', category: 'Electronics', sales: 1250, revenue: 2499750, growth: 15.2 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Electronics', sales: 2100, revenue: 2519790, growth: 22.8 },
  { id: 3, name: 'AirPods Pro 2', category: 'Electronics', sales: 3500, revenue: 874650, growth: 18.5 },
  { id: 4, name: 'iPad Air M2', category: 'Electronics', sales: 890, revenue: 712110, growth: 12.1 },
  { id: 5, name: 'Apple Watch Ultra', category: 'Electronics', sales: 650, revenue: 519350, growth: 28.4 },
];

// Sales targets
export const salesTargets = [
  { category: 'Electronics', target: 500000, actual: 485000, percentage: 97 },
  { category: 'Fashion', target: 350000, actual: 320000, percentage: 91 },
  { category: 'Home & Garden', target: 200000, actual: 215000, percentage: 107 },
  { category: 'Sports', target: 150000, actual: 138000, percentage: 92 },
  { category: 'Beauty', target: 100000, actual: 112000, percentage: 112 },
];

// Customer data
export const customers = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', avatar: 'SJ', orders: 24, totalSpent: 4520, status: 'Active', joinDate: '2023-02-15' },
  { id: 2, name: 'Michael Chen', email: 'mchen@email.com', avatar: 'MC', orders: 18, totalSpent: 3890, status: 'Active', joinDate: '2023-04-22' },
  { id: 3, name: 'Emma Williams', email: 'emma.w@email.com', avatar: 'EW', orders: 32, totalSpent: 7240, status: 'VIP', joinDate: '2022-11-08' },
  { id: 4, name: 'James Rodriguez', email: 'jrod@email.com', avatar: 'JR', orders: 8, totalSpent: 1250, status: 'Active', joinDate: '2024-01-10' },
  { id: 5, name: 'Olivia Brown', email: 'olivia.b@email.com', avatar: 'OB', orders: 15, totalSpent: 2890, status: 'Active', joinDate: '2023-08-05' },
  { id: 6, name: 'David Kim', email: 'dkim@email.com', avatar: 'DK', orders: 42, totalSpent: 9850, status: 'VIP', joinDate: '2022-06-18' },
  { id: 7, name: 'Sophia Martinez', email: 'smartinez@email.com', avatar: 'SM', orders: 6, totalSpent: 890, status: 'New', joinDate: '2024-03-01' },
  { id: 8, name: 'William Taylor', email: 'wtaylor@email.com', avatar: 'WT', orders: 28, totalSpent: 5670, status: 'Active', joinDate: '2023-01-20' },
  { id: 9, name: 'Ava Anderson', email: 'ava.a@email.com', avatar: 'AA', orders: 3, totalSpent: 450, status: 'Inactive', joinDate: '2023-09-12' },
  { id: 10, name: 'Benjamin Lee', email: 'blee@email.com', avatar: 'BL', orders: 21, totalSpent: 4120, status: 'Active', joinDate: '2023-05-28' },
];

// Customer segments
export const customerSegments = [
  { name: 'VIP', value: 850, color: '#7c3aed', percentage: 8.5 },
  { name: 'Active', value: 5200, color: '#10b981', percentage: 52 },
  { name: 'New', value: 2100, color: '#06b6d4', percentage: 21 },
  { name: 'At Risk', value: 1200, color: '#f59e0b', percentage: 12 },
  { name: 'Inactive', value: 650, color: '#ef4444', percentage: 6.5 },
];

// Customer growth
export const customerGrowthData = [
  { month: 'Jan', newCustomers: 450, returningCustomers: 2800 },
  { month: 'Feb', newCustomers: 520, returningCustomers: 2950 },
  { month: 'Mar', newCustomers: 580, returningCustomers: 3100 },
  { month: 'Apr', newCustomers: 620, returningCustomers: 3250 },
  { month: 'May', newCustomers: 680, returningCustomers: 3400 },
  { month: 'Jun', newCustomers: 750, returningCustomers: 3550 },
];

// Products inventory
export const products = [
  { id: 1, name: 'MacBook Pro 16"', category: 'Electronics', stock: 45, price: 2499, status: 'In Stock', image: 'laptop' },
  { id: 2, name: 'iPhone 15 Pro', category: 'Electronics', stock: 120, price: 1199, status: 'In Stock', image: 'phone' },
  { id: 3, name: 'AirPods Pro 2', category: 'Electronics', stock: 8, price: 249, status: 'Low Stock', image: 'headphones' },
  { id: 4, name: 'Nike Air Max 90', category: 'Fashion', stock: 0, price: 130, status: 'Out of Stock', image: 'shoe' },
  { id: 5, name: 'Samsung 65" OLED', category: 'Electronics', stock: 22, price: 1799, status: 'In Stock', image: 'tv' },
  { id: 6, name: 'Dyson V15', category: 'Home', stock: 15, price: 749, status: 'In Stock', image: 'vacuum' },
  { id: 7, name: 'iPad Air M2', category: 'Electronics', stock: 5, price: 799, status: 'Low Stock', image: 'tablet' },
  { id: 8, name: 'Sony WH-1000XM5', category: 'Electronics', stock: 35, price: 399, status: 'In Stock', image: 'headphones' },
  { id: 9, name: 'Apple Watch Ultra', category: 'Electronics', stock: 3, price: 799, status: 'Low Stock', image: 'watch' },
  { id: 10, name: 'Kindle Paperwhite', category: 'Electronics', stock: 67, price: 139, status: 'In Stock', image: 'ereader' },
];

// Product categories breakdown
export const productCategories = [
  { category: 'Electronics', count: 156, revenue: 485000, percentage: 45 },
  { category: 'Fashion', count: 234, revenue: 220000, percentage: 25 },
  { category: 'Home & Garden', count: 89, revenue: 125000, percentage: 15 },
  { category: 'Sports', count: 67, revenue: 85000, percentage: 10 },
  { category: 'Beauty', count: 45, revenue: 45000, percentage: 5 },
];

// Session analytics
export const sessionData = [
  { hour: '00:00', sessions: 120 },
  { hour: '02:00', sessions: 80 },
  { hour: '04:00', sessions: 45 },
  { hour: '06:00', sessions: 90 },
  { hour: '08:00', sessions: 280 },
  { hour: '10:00', sessions: 450 },
  { hour: '12:00', sessions: 520 },
  { hour: '14:00', sessions: 480 },
  { hour: '16:00', sessions: 420 },
  { hour: '18:00', sessions: 380 },
  { hour: '20:00', sessions: 350 },
  { hour: '22:00', sessions: 220 },
];

// Device breakdown
export const deviceData = [
  { device: 'Desktop', sessions: 45000, percentage: 45 },
  { device: 'Mobile', sessions: 42000, percentage: 42 },
  { device: 'Tablet', sessions: 13000, percentage: 13 },
];
