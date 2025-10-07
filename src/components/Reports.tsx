import { Download, FileText, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import { mockTransactions, mockAccounts, mockLoans, mockCustomers } from '../data/mockData';

export default function Reports() {
  const totalDeposits = mockTransactions
    .filter(t => t.transactionType === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawals = mockTransactions
    .filter(t => t.transactionType === 'withdrawal')
    .reduce((sum, t) => sum + t.amount, 0);

  const reports = [
    {
      title: 'Customer Activity Report',
      description: 'Detailed analysis of customer transactions and account usage',
      icon: FileText,
      color: 'blue',
      records: mockCustomers.length,
      lastGenerated: '2025-10-06',
    },
    {
      title: 'Transaction Summary Report',
      description: 'Comprehensive overview of all transactions by type and status',
      icon: BarChart3,
      color: 'green',
      records: mockTransactions.length,
      lastGenerated: '2025-10-06',
    },
    {
      title: 'Account Balance Report',
      description: 'Current balances and account status across all customers',
      icon: PieChart,
      color: 'orange',
      records: mockAccounts.length,
      lastGenerated: '2025-10-06',
    },
    {
      title: 'Loan Portfolio Analysis',
      description: 'Outstanding loans, repayment schedules, and risk assessment',
      icon: TrendingUp,
      color: 'red',
      records: mockLoans.length,
      lastGenerated: '2025-10-06',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      orange: 'bg-orange-50 text-orange-600',
      red: 'bg-red-50 text-red-600',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Reports & Analytics</h1>
        <p className="text-slate-600 mt-1">Generate and download comprehensive banking reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Deposits</p>
              <p className="text-xl font-bold text-slate-900">${totalDeposits.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Withdrawals</p>
              <p className="text-xl font-bold text-slate-900">${totalWithdrawals.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Net Flow</p>
              <p className="text-xl font-bold text-slate-900">
                ${(totalDeposits - totalWithdrawals).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <PieChart className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Avg Transaction</p>
              <p className="text-xl font-bold text-slate-900">
                ${Math.round(mockTransactions.reduce((sum, t) => sum + t.amount, 0) / mockTransactions.length).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reports.map((report, index) => {
          const Icon = report.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(report.color)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{report.title}</h3>
                  <p className="text-sm text-slate-600">{report.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs text-slate-600">Records</p>
                  <p className="text-sm font-semibold text-slate-900">{report.records}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Last Generated</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {new Date(report.lastGenerated).toLocaleDateString()}
                  </p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Transaction Analytics by Type</h2>
        <div className="space-y-4">
          {['deposit', 'withdrawal', 'transfer', 'payment'].map((type) => {
            const transactions = mockTransactions.filter(t => t.transactionType === type);
            const count = transactions.length;
            const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
            const percentage = mockTransactions.length > 0 ? Math.round((count / mockTransactions.length) * 100) : 0;

            return (
              <div key={type}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600 capitalize">{type}</span>
                  <div className="flex items-center gap-6">
                    <span className="text-slate-900">{count} transactions</span>
                    <span className="font-medium text-slate-900 w-24 text-right">
                      ${totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
