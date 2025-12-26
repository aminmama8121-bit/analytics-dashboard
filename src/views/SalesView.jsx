import { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { DollarSign, TrendingUp, ShoppingBag, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  monthlySalesData,
  salesByRegion,
  topProducts,
  salesTargets,
} from '../data/extendedMockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 !rounded-xl shadow-lg border-0">
        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">{label}</p>
        {payload.map((item, index) => (
          <p key={index} className="text-sm" style={{ color: item.color }}>
            {item.name}: ${item.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const SalesView = () => {
  const totalRevenue = monthlySalesData.reduce((sum, m) => sum + m.current, 0);
  const prevRevenue = monthlySalesData.reduce((sum, m) => sum + m.previous, 0);
  const revenueGrowth = ((totalRevenue - prevRevenue) / prevRevenue * 100).toFixed(1);

  const salesStats = [
    { label: 'Total Revenue', value: `$${(totalRevenue / 1000).toFixed(0)}K`, change: revenueGrowth, icon: DollarSign, positive: true },
    { label: 'Total Orders', value: '12,458', change: 15.2, icon: ShoppingBag, positive: true },
    { label: 'Avg. Order Value', value: '$248', change: 8.5, icon: TrendingUp, positive: true },
    { label: 'Target Progress', value: '87%', change: 4.2, icon: Target, positive: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Sales Dashboard
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Track revenue, orders, and sales performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {salesStats.map((stat, index) => (
          <div
            key={stat.label}
            className="glass-card p-5 opacity-0 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.positive ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}%
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Monthly Comparison Chart */}
      <div className="glass-card p-6 opacity-0 animate-slide-up stagger-2" style={{ animationFillMode: 'forwards' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Revenue</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Current vs Previous Year</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-violet-600" />
              <span className="text-gray-600 dark:text-gray-400">This Year</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span className="text-gray-600 dark:text-gray-400">Last Year</span>
            </div>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlySalesData}>
              <defs>
                <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="previous" name="Last Year" stroke="#9ca3af" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              <Area type="monotone" dataKey="current" name="This Year" stroke="#7c3aed" strokeWidth={3} fill="url(#currentGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales by Region & Targets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Region */}
        <div className="glass-card p-6 opacity-0 animate-slide-up stagger-3" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Sales by Region</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Revenue breakdown by geography</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByRegion} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `$${v/1000}k`} />
                <YAxis type="category" dataKey="region" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sales" name="Revenue" radius={[0, 8, 8, 0]} barSize={20}>
                  {salesByRegion.map((_, index) => (
                    <Cell key={index} fill={`rgba(124, 58, 237, ${1 - index * 0.15})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Targets */}
        <div className="glass-card p-6 opacity-0 animate-slide-up stagger-4" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Sales Targets</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Target vs Actual by category</p>
          <div className="space-y-4">
            {salesTargets.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.category}</span>
                  <span className={`text-sm font-medium ${item.percentage >= 100 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.percentage >= 100 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min(item.percentage, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>${(item.actual / 1000).toFixed(0)}K actual</span>
                  <span>${(item.target / 1000).toFixed(0)}K target</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="glass-card p-6 opacity-0 animate-slide-up stagger-5" style={{ animationFillMode: 'forwards' }}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Top Selling Products</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Best performers this month</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Product</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Category</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Units Sold</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Revenue</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Growth</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={product.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{product.category}</td>
                  <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-300">{product.sales.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-medium text-gray-900 dark:text-white">${product.revenue.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-emerald-600 flex items-center justify-end gap-1">
                      <ArrowUpRight className="w-4 h-4" />
                      {product.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesView;
