import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import { trafficSources } from '../../data/mockData';

// Professional, muted colors
const COLORS = ['#7c3aed', '#8b5cf6', '#10b981', '#0891b2', '#f59e0b'];

const renderActiveShape = (props) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{
          filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))',
          transition: 'all 0.2s ease',
        }}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 3}
        outerRadius={innerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const TrafficChart = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalVisits = trafficSources.reduce((sum, item) => sum + item.value, 0);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  return (
    <div className="glass-card p-5 opacity-0 animate-slide-up stagger-4" style={{ animationFillMode: 'forwards' }}>
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Traffic Sources
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Website visitor origins
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-5">
        {/* Chart */}
        <div className="relative w-44 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={trafficSources}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={68}
                dataKey="value"
                onMouseEnter={onPieEnter}
                strokeWidth={0}
              >
                {trafficSources.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    className="transition-all duration-200"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-semibold text-slate-900 dark:text-white">
              {totalVisits.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Total Visits
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 grid grid-cols-2 gap-2 w-full">
          {trafficSources.map((item, index) => (
            <div
              key={item.name}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg transition-all duration-150 cursor-pointer ${
                activeIndex === index
                  ? 'bg-slate-100 dark:bg-slate-700/50'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'
              }`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.percentage}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrafficChart;
