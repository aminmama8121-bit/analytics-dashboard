// Generate dates for the last N days
const generateDates = (days) => {
  const dates = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  }
  return dates;
};

// Revenue data for line chart
export const revenueData = {
  '7D': generateDates(7).map((date, i) => ({
    date,
    revenue: Math.floor(3000 + Math.random() * 2000 + i * 200),
    previousPeriod: Math.floor(2500 + Math.random() * 1500 + i * 150),
  })),
  '30D': generateDates(30).map((date, i) => ({
    date,
    revenue: Math.floor(3000 + Math.random() * 3000 + i * 100),
    previousPeriod: Math.floor(2500 + Math.random() * 2500 + i * 80),
  })),
  '90D': generateDates(90).map((date, i) => ({
    date,
    revenue: Math.floor(2500 + Math.random() * 4000 + i * 50),
    previousPeriod: Math.floor(2000 + Math.random() * 3500 + i * 40),
  })),
  '1Y': generateDates(365).filter((_, i) => i % 30 === 0).map((date, i) => ({
    date,
    revenue: Math.floor(25000 + Math.random() * 20000 + i * 2000),
    previousPeriod: Math.floor(20000 + Math.random() * 15000 + i * 1500),
  })),
};

// Sales by category data for bar chart
export const salesByCategory = [
  { category: 'Electronics', sales: 45231, color: '#7c3aed' },
  { category: 'Fashion', sales: 38420, color: '#a855f7' },
  { category: 'Home & Garden', sales: 32150, color: '#c084fc' },
  { category: 'Sports', sales: 28900, color: '#10b981' },
  { category: 'Beauty', sales: 24680, color: '#06b6d4' },
  { category: 'Books', sales: 18450, color: '#f59e0b' },
];

// Traffic sources data for pie chart
export const trafficSources = [
  { name: 'Direct', value: 4344, color: '#7c3aed', percentage: 35 },
  { name: 'Social', value: 2480, color: '#a855f7', percentage: 20 },
  { name: 'Email', value: 1860, color: '#10b981', percentage: 15 },
  { name: 'Referral', value: 1488, color: '#06b6d4', percentage: 12 },
  { name: 'Search', value: 2232, color: '#f59e0b', percentage: 18 },
];

// User growth data for area chart
export const userGrowthData = generateDates(12).map((date, i) => ({
  date,
  newUsers: Math.floor(500 + Math.random() * 300 + i * 50),
  activeUsers: Math.floor(3000 + Math.random() * 1000 + i * 200),
  returningUsers: Math.floor(1500 + Math.random() * 500 + i * 100),
}));

// Stats cards data
export const statsCards = [
  {
    id: 1,
    title: 'Total Revenue',
    value: 45231,
    prefix: '$',
    suffix: '',
    change: 12.5,
    changeType: 'increase',
    icon: 'DollarSign',
    gradient: 'from-violet-500 to-fuchsia-500',
    sparklineData: [30, 40, 35, 50, 49, 60, 70, 91],
  },
  {
    id: 2,
    title: 'Total Users',
    value: 8234,
    prefix: '',
    suffix: '',
    change: 8.2,
    changeType: 'increase',
    icon: 'Users',
    gradient: 'from-emerald-500 to-teal-500',
    sparklineData: [20, 35, 45, 40, 55, 50, 65, 75],
  },
  {
    id: 3,
    title: 'Total Orders',
    value: 1234,
    prefix: '',
    suffix: '',
    change: 2.1,
    changeType: 'decrease',
    icon: 'ShoppingCart',
    gradient: 'from-amber-500 to-orange-500',
    sparklineData: [50, 45, 55, 40, 48, 42, 38, 35],
  },
  {
    id: 4,
    title: 'Growth Rate',
    value: 24.5,
    prefix: '',
    suffix: '%',
    change: 4.3,
    changeType: 'increase',
    icon: 'TrendingUp',
    gradient: 'from-cyan-500 to-blue-500',
    sparklineData: [25, 30, 28, 35, 40, 38, 45, 52],
  },
];

// Generate random transaction ID
const generateOrderId = () => `#ORD-${Math.floor(10000 + Math.random() * 90000)}`;

// Customer names
const customerNames = [
  { name: 'Sarah Johnson', avatar: 'SJ' },
  { name: 'Michael Chen', avatar: 'MC' },
  { name: 'Emma Williams', avatar: 'EW' },
  { name: 'James Rodriguez', avatar: 'JR' },
  { name: 'Olivia Brown', avatar: 'OB' },
  { name: 'David Kim', avatar: 'DK' },
  { name: 'Sophia Martinez', avatar: 'SM' },
  { name: 'William Taylor', avatar: 'WT' },
  { name: 'Ava Anderson', avatar: 'AA' },
  { name: 'Benjamin Lee', avatar: 'BL' },
];

// Products
const products = [
  'MacBook Pro 16"',
  'iPhone 15 Pro',
  'AirPods Pro',
  'iPad Air',
  'Apple Watch Ultra',
  'Sony WH-1000XM5',
  'Samsung 65" OLED TV',
  'Nike Air Max 90',
  'Dyson V15 Vacuum',
  'Kindle Paperwhite',
];

// Statuses
const statuses = ['Completed', 'Pending', 'Cancelled'];

// Generate transactions
export const transactions = Array.from({ length: 20 }, (_, i) => {
  const customer = customerNames[Math.floor(Math.random() * customerNames.length)];
  const daysAgo = Math.floor(Math.random() * 30);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  return {
    id: generateOrderId(),
    customer,
    product: products[Math.floor(Math.random() * products.length)],
    amount: Math.floor(50 + Math.random() * 1950),
    status: statuses[Math.floor(Math.random() * 3)],
    date: date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }),
    timestamp: date.getTime(),
  };
}).sort((a, b) => b.timestamp - a.timestamp);

// Navigation items
export const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'sales', label: 'Sales', icon: 'DollarSign' },
  { id: 'customers', label: 'Customers', icon: 'Users' },
  { id: 'products', label: 'Products', icon: 'Package' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];
