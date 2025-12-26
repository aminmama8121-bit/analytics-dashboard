import { useState } from 'react';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { transactions } from '../../data/mockData';

const ITEMS_PER_PAGE = 8;

const StatusBadge = ({ status }) => {
  const statusClasses = {
    Completed: 'badge-success',
    Pending: 'badge-warning',
    Cancelled: 'badge-danger',
  };

  return (
    <span className={statusClasses[status]}>
      {status}
    </span>
  );
};

const TransactionsTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentTransactions = transactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="glass-card p-6 opacity-0 animate-slide-up stagger-6" style={{ animationFillMode: 'forwards' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Transactions
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Latest orders and payments
          </p>
        </div>
        <button className="btn-primary text-sm">
          View All
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Order ID
              </th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Customer
              </th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Product
              </th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Amount
              </th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Status
              </th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Date
              </th>
              <th className="text-right py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {currentTransactions.map((transaction, index) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                style={{
                  animation: `fadeIn 0.3s ease-out ${index * 50}ms forwards`,
                  opacity: 0,
                }}
              >
                <td className="py-4 px-4">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {transaction.id}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-semibold">
                      {transaction.customer.avatar}
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">
                      {transaction.customer.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-gray-700 dark:text-gray-300">
                    {transaction.product}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${transaction.amount.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <StatusBadge status={transaction.status} />
                </td>
                <td className="py-4 px-4">
                  <span className="text-gray-500 dark:text-gray-400">
                    {transaction.date}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <button className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <Eye className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {currentTransactions.map((transaction, index) => (
          <div
            key={transaction.id}
            className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/30"
            style={{
              animation: `fadeIn 0.3s ease-out ${index * 50}ms forwards`,
              opacity: 0,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-gray-900 dark:text-white">
                {transaction.id}
              </span>
              <StatusBadge status={transaction.status} />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-semibold">
                {transaction.customer.avatar}
              </div>
              <span className="text-gray-700 dark:text-gray-300">
                {transaction.customer.name}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">{transaction.product}</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                ${transaction.amount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, transactions.length)} of {transactions.length} entries
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200 ${
                currentPage === page
                  ? 'gradient-primary text-white shadow-lg shadow-violet-500/25'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionsTable;
