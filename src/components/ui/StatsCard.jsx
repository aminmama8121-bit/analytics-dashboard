import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const iconMap = {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
};

// Professional, muted icon background colors
const iconBgMap = {
  DollarSign: 'icon-bg-violet',
  Users: 'icon-bg-emerald',
  ShoppingCart: 'icon-bg-amber',
  TrendingUp: 'icon-bg-cyan',
};

const StatsCard = ({ stat, index }) => {
  const Icon = iconMap[stat.icon];
  const isPositive = stat.changeType === 'increase';
  const animatedValue = useCountUp(stat.value, 1500);
  const iconBgClass = iconBgMap[stat.icon] || 'icon-bg-violet';

  // Format the value based on prefix/suffix
  const formatValue = (val) => {
    if (stat.prefix === '$') {
      return `${stat.prefix}${Math.floor(val).toLocaleString()}${stat.suffix}`;
    }
    if (stat.suffix === '%') {
      return `${val.toFixed(1)}${stat.suffix}`;
    }
    return `${stat.prefix}${Math.floor(val).toLocaleString()}${stat.suffix}`;
  };

  // Convert sparkline data for Recharts
  const sparklineData = stat.sparklineData.map((value, i) => ({ value, index: i }));

  return (
    <div
      className="glass-card-hover p-5 opacity-0 animate-slide-up"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
            {stat.title}
          </p>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {formatValue(animatedValue)}
          </h3>
        </div>
        <div className={`icon-circle ${iconBgClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center gap-0.5 text-sm font-medium ${
              isPositive ? 'trend-up' : 'trend-down'
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            {stat.change}%
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">vs last month</span>
        </div>

        {/* Mini sparkline */}
        <div className="w-16 h-7">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={isPositive ? '#10b981' : '#ef4444'}
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
