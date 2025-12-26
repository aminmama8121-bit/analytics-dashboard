import { useState } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  DollarSign,
  Users,
  Package,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { navigationItems } from '../../data/mockData';

const iconMap = {
  LayoutDashboard,
  BarChart3,
  DollarSign,
  Users,
  Package,
  Settings,
};

const Sidebar = ({ activeItem, setActiveItem, isCollapsed, setIsCollapsed }) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-200 ${
          !isCollapsed ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCollapsed(true)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 transition-all duration-200 ease-out flex flex-col ${
          isCollapsed ? 'w-0 lg:w-20 -translate-x-full lg:translate-x-0' : 'w-64'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 dark:border-slate-800">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'lg:justify-center lg:w-full' : ''}`}>
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className={`font-semibold text-lg text-slate-900 dark:text-white transition-opacity duration-150 ${
              isCollapsed ? 'lg:hidden opacity-0' : 'opacity-100'
            }`}>
              Analytix
            </span>
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-7 h-7 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto scrollbar-hide">
          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = activeItem === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveItem(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`w-full transition-all duration-150 ${
                    isActive ? 'sidebar-link-active' : 'sidebar-link'
                  } ${isCollapsed ? 'lg:justify-center lg:px-0' : ''}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive
                        ? 'text-violet-600 dark:text-violet-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className={`transition-opacity duration-150 ${
                    isCollapsed ? 'lg:hidden lg:opacity-0' : 'opacity-100'
                  }`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className={`p-3 border-t border-slate-100 dark:border-slate-800 ${
          isCollapsed ? 'lg:px-2' : ''
        }`}>
          <div className={`flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 ${
            isCollapsed ? 'lg:justify-center lg:p-2' : ''
          }`}>
            <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
              JD
            </div>
            <div className={`flex-1 min-w-0 transition-opacity duration-150 ${
              isCollapsed ? 'lg:hidden lg:opacity-0' : 'opacity-100'
            }`}>
              <p className="font-medium text-sm text-slate-900 dark:text-white truncate">
                John Doe
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Admin
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
