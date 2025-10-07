import { Search, Plus, TrendingUp, CreditCard, DollarSign } from 'lucide-react';
import { useState } from 'react';
import { mockAccounts, mockCustomers } from '../data/mockData';

export default function Accounts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredAccounts = mockAccounts.filter(account => {
    const customer = mockCustomers.find(c => c.id === account.customerId);
    const matchesSearch = account.accountNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (customer && `${customer.firstName} ${customer.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || account.accountType === filterType;
    return matchesSearch && matchesType;
  });

  const getCustomerName = (customerId: string) => {
    const customer = mockCustomers.find(c => c.id === customerId);
    return customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'closed':
        return 'bg-slate-100 text-slate-700';
      case 'frozen':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getAccountTypeIcon = (type: string) => {
    switch (type) {
      case 'savings':
        return <DollarSign className="w-5 h-5" />;
      case 'checking':
        return <CreditCard className="w-5 h-5" />;
      case 'investment':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const totalBalance = filteredAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Accounts</h1>
          <p className="text-slate-600 mt-1">Manage customer accounts and balances</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Open Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Balance</p>
              <p className="text-2xl font-bold text-slate-900">${totalBalance.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Active Accounts</p>
              <p className="text-2xl font-bold text-slate-900">
                {mockAccounts.filter(a => a.status === 'active').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Avg Balance</p>
              <p className="text-2xl font-bold text-slate-900">
                ${Math.round(totalBalance / mockAccounts.length).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by account number or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="checking">Checking</option>
            <option value="savings">Savings</option>
            <option value="fixed_deposit">Fixed Deposit</option>
            <option value="investment">Investment</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Account</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Customer</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Type</th>
                <th className="text-right py-4 px-4 text-sm font-semibold text-slate-700">Balance</th>
                <th className="text-right py-4 px-4 text-sm font-semibold text-slate-700">Available</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Interest Rate</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Branch</th>
              </tr>
            </thead>
            <tbody>
              {filteredAccounts.map((account) => (
                <tr key={account.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-white">
                        {getAccountTypeIcon(account.accountType)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{account.accountNumber}</p>
                        <p className="text-sm text-slate-600">{account.currency}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-slate-900">{getCustomerName(account.customerId)}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="capitalize text-sm text-slate-700">
                      {account.accountType.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="font-semibold text-slate-900">
                      ${account.balance.toLocaleString()}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-sm text-slate-600">
                      ${account.availableBalance.toLocaleString()}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-slate-900">{account.interestRate}%</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(account.status)}`}>
                      {account.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-slate-600">{account.branchCode}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
