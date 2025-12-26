import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { salesByCategory } from '../../data/mockData';

// Professional, muted colors for categories
const categoryColors = [
  '#7c3aed', // violet
  '#8b5cf6', // violet lighter
  '#a78bfa', // violet even lighter
  '#10b981', // emerald
  '#0891b2', // cyan
  '#f59e0b', // amber
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 !rounded-lg shadow-lg">
        <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">
          {payload[0].payload.category}
        </p>
        <p className="text-base font-semibold text-violet-600 dark:text-violet-400">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const SalesChart = () => {
  return (
    <div className="glass-card p-5 opacity-0 animate-slide-up stagger-3" style={{ animationFillMode: 'forwards' }}>
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Sales by Category
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Top performing product categories
        </p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={salesByCategory}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#e2e8f0"
            />
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <YAxis
              type="category"
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(124, 58, 237, 0.05)' }} />
            <Bar
              dataKey="sales"
              radius={[0, 4, 4, 0]}
              barSize={20}
            >
              {salesByCategory.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={categoryColors[index % categoryColors.length]}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
