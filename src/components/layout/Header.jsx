import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  RefreshCw,
  Download,
  LayoutDashboard,
  BarChart3,
  DollarSign,
  Users,
  Package,
  Settings,
} from 'lucide-react';

// Map section IDs to display names and icons
const sectionInfo = {
  dashboard: { name: 'Dashboard', icon: LayoutDashboard },
  analytics: { name: 'Analytics', icon: BarChart3 },
  sales: { name: 'Sales', icon: DollarSign },
  customers: { name: 'Customers', icon: Users },
  products: { name: 'Products', icon: Package },
  settings: { name: 'Settings', icon: Settings },
};

const Header = ({ isDark, toggleDarkMode, toggleSidebar, isCollapsed, currentSection = 'dashboard', pageTitle }) => {
  const section = sectionInfo[currentSection] || sectionInfo.dashboard;
  const SectionIcon = section.icon;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>

          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <span className="text-slate-400 dark:text-slate-500">Pages</span>
            <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600" />
            <div className="flex items-center gap-1.5">
              <SectionIcon className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span className="font-medium text-slate-900 dark:text-white">{section.name}</span>
            </div>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 border-0 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-all"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {/* Refresh button */}
          <button
            onClick={() => window.location.reload()}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
          >
            <RefreshCw className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:rotate-180 transition-transform duration-500" />
          </button>

          {/* Export button */}
          <button className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </button>

          {/* Notifications */}
          <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full" />
          </button>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* User avatar */}
          <button className="ml-1 w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white font-medium text-sm hover:bg-violet-700 transition-colors">
            JD
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
