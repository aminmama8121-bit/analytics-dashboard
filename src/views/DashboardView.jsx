import { statsCards } from '../data/mockData';
import StatsCard from '../components/ui/StatsCard';
import TransactionsTable from '../components/ui/TransactionsTable';
import RevenueChart from '../components/charts/RevenueChart';
import SalesChart from '../components/charts/SalesChart';
import TrafficChart from '../components/charts/TrafficChart';
import GrowthChart from '../components/charts/GrowthChart';

const DashboardView = () => {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statsCards.map((stat, index) => (
          <StatsCard key={stat.id} stat={stat} index={index} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <RevenueChart />
        <SalesChart />
        <TrafficChart />
        <GrowthChart />
      </div>

      {/* Transactions Table */}
      <TransactionsTable />
    </div>
  );
};

export default DashboardView;
