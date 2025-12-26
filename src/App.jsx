import { useState, useEffect } from 'react';
import { useDarkMode } from './hooks/useDarkMode';

// Layout components
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// View components
import DashboardView from './views/DashboardView';
import AnalyticsView from './views/AnalyticsView';
import SalesView from './views/SalesView';
import CustomersView from './views/CustomersView';
import ProductsView from './views/ProductsView';
import SettingsView from './views/SettingsView';

// Page titles and descriptions
const pageTitles = {
  dashboard: { title: 'Dashboard Overview', description: "Welcome back! Here's what's happening with your business today." },
  analytics: { title: 'Analytics & Insights', description: 'Track your website performance and user behavior metrics.' },
  sales: { title: 'Sales Reports', description: 'Monitor revenue, orders, and sales performance across all channels.' },
  customers: { title: 'Customer Management', description: 'View and manage your customer base and relationships.' },
  products: { title: 'Product Inventory', description: 'Manage your product catalog and stock levels.' },
  settings: { title: 'Settings & Preferences', description: 'Customize your account settings and application preferences.' },
};

function App() {
  const [activeNavItem, setActiveNavItem] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { isDark, toggle: toggleDarkMode } = useDarkMode();

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  // Handle navigation with transition
  const handleNavigation = (section) => {
    if (section === activeNavItem) return;

    setIsTransitioning(true);

    // Short delay for fade out, then switch content
    setTimeout(() => {
      setActiveNavItem(section);
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Fade back in
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 150);

    // Close sidebar on mobile
    if (window.innerWidth < 1024) {
      setSidebarCollapsed(true);
    }
  };

  // Get current page info
  const currentPage = pageTitles[activeNavItem] || pageTitles.dashboard;

  // Render the active view
  const renderView = () => {
    switch (activeNavItem) {
      case 'dashboard':
        return <DashboardView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'sales':
        return <SalesView />;
      case 'customers':
        return <CustomersView />;
      case 'products':
        return <ProductsView />;
      case 'settings':
        return <SettingsView isDark={isDark} toggleDarkMode={toggleDarkMode} />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Sidebar */}
      <Sidebar
        activeItem={activeNavItem}
        setActiveItem={handleNavigation}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
      />

      {/* Main content */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'
        }`}
      >
        {/* Header */}
        <Header
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
          toggleSidebar={toggleSidebar}
          isCollapsed={sidebarCollapsed}
          currentSection={activeNavItem}
          pageTitle={currentPage.title}
        />

        {/* Main Content Area */}
        <main className="p-4 lg:p-8">
          {/* Page Title */}
          <div
            className={`mb-8 transition-all duration-300 ${
              isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}
          >
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {currentPage.title}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              {currentPage.description}
            </p>
          </div>

          {/* View Content with Transition */}
          <div
            className={`transition-all duration-300 ${
              isTransitioning
                ? 'opacity-0 translate-y-4'
                : 'opacity-100 translate-y-0'
            }`}
          >
            {renderView()}
          </div>

          {/* Footer */}
          <footer className="mt-8 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              Made with{' '}
              <span className="text-rose-500">♥</span>
              {' '}by Analytix •{' '}
              <span className="text-gradient font-medium">Premium Dashboard</span>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
