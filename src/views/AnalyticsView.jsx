import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  Cell,
} from 'recharts';
import { Download, Calendar, TrendingUp, TrendingDown, Eye, Users, Clock, MousePointer } from 'lucide-react';
import {
  conversionFunnelData,
  retentionData,
  pageViewsData,
  sessionData,
  deviceData,
} from '../data/extendedMockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 !rounded-xl shadow-lg border-0">
        <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
        {payload.map((item, index) => (
          <p key={index} className="text-sm text-gray-600 dark:text-gray-300">
            {item.name}: <span className="font-semibold">{item.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AnalyticsView = () => {
  const [dateRange, setDateRange] = useState('30D');

  const analyticsStats = [
    { label: 'Page Views', value: '124,892', change: 12.5, icon: Eye, positive: true },
    { label: 'Unique Visitors', value: '45,231', change: 8.2, icon: Users, positive: true },
    { label: 'Avg. Session', value: '4m 32s', change: -2.1, icon: Clock, positive: false },
    { label: 'Bounce Rate', value: '32.4%', change: -5.3, icon: MousePointer, positive: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Analytics Overview
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Track your website performance and user behavior
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
            {['7D', '30D', '90D'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
                  dateRange === range
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="btn-primary text-sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsStats.map((stat, index) => (
          <div
            key={stat.label}
            className="glass-card p-5 opacity-0 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-5 h-5 text-violet-600" />
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.positive ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {stat.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {Math.abs(stat.change)}%
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="glass-card p-6 opacity-0 animate-slide-up stagger-2" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Conversion Funnel
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Track user journey through your site
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionFunnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis type="category" dataKey="stage" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} width={100} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                  {conversionFunnelData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={`rgba(124, 58, 237, ${1 - index * 0.15})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Retention */}
        <div className="glass-card p-6 opacity-0 animate-slide-up stagger-3" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            User Retention
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Weekly cohort retention rate
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={retentionData}>
                <defs>
                  <linearGradient id="retentionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} fill="url(#retentionGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Session by Hour */}
        <div className="lg:col-span-2 glass-card p-6 opacity-0 animate-slide-up stagger-4" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Sessions by Hour
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Peak activity times throughout the day
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sessionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="sessions" stroke="#7c3aed" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="glass-card p-6 opacity-0 animate-slide-up stagger-5" style={{ animationFillMode: 'forwards' }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Device Breakdown
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Sessions by device type
          </p>
          <div className="space-y-4">
            {deviceData.map((device, index) => (
              <div key={device.device}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{device.device}</span>
                  <span className="text-sm text-gray-500">{device.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${device.percentage}%`,
                      background: index === 0 ? '#7c3aed' : index === 1 ? '#10b981' : '#f59e0b'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page Views Table */}
      <div className="glass-card p-6 opacity-0 animate-slide-up stagger-6" style={{ animationFillMode: 'forwards' }}>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
          Top Pages
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Most visited pages on your website
        </p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Page</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Views</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Bounce Rate</th>
              </tr>
            </thead>
            <tbody>
              {pageViewsData.map((page) => (
                <tr key={page.page} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{page.page}</td>
                  <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-300">{page.views.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`${page.bounceRate > 40 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {page.bounceRate}%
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

export default AnalyticsView;
