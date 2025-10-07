import { Search, Filter, Download, TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';
import { useState } from 'react';
import { mockTransactions, mockAccounts, mockCustomers } from '../data/mockData';

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredTransactions = mockTransactions.filter(txn => {
    const matchesSearch = txn.transactionRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (txn.counterpartyName && txn.counterpartyName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || txn.transactionType === filterType;
    const matchesStatus = filterStatus === 'all' || txn.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getAccountInfo = (accountId: string) => {
    const account = mockAccounts.find(a => a.id === accountId);
    if (!account) return { accountNumber: 'Unknown', customerName: 'Unknown' };
    const customer = mockCustomers.find(c => c.id === account.customerId);
    return {
      accountNumber: account.accountNumber,
      customerName: customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown'
    };
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'withdrawal':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <ArrowRightLeft className="w-5 h-5 text-blue-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-orange-100 text-orange-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      case 'reversed':
        return 'bg-slate-100 text-slate-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const totalVolume = filteredTransactions.reduce((sum, txn) => sum + txn.amount, 0);
  const completedCount = filteredTransactions.filter(t => t.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
          <p className="text-slate-600 mt-1">Monitor all banking transactions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Transactions</p>
              <p className="text-2xl font-bold text-slate-900">{filteredTransactions.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Transaction Volume</p>
              <p className="text-2xl font-bold text-slate-900">${totalVolume.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <Filter className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Completed</p>
              <p className="text-2xl font-bold text-slate-900">{completedCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by reference, description, or counterparty..."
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
            <option value="deposit">Deposit</option>
            <option value="withdrawal">Withdrawal</option>
            <option value="transfer">Transfer</option>
            <option value="payment">Payment</option>
            <option value="fee">Fee</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="reversed">Reversed</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Transaction</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Account</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Type</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Counterparty</th>
                <th className="text-right py-4 px-4 text-sm font-semibold text-slate-700">Amount</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Date</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Channel</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => {
                const accountInfo = getAccountInfo(txn.accountId);
                return (
                  <tr key={txn.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          txn.transactionType === 'deposit' ? 'bg-green-50' :
                          txn.transactionType === 'withdrawal' ? 'bg-red-50' :
                          'bg-blue-50'
                        }`}>
                          {getTransactionIcon(txn.transactionType)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{txn.transactionRef}</p>
                          <p className="text-sm text-slate-600">{txn.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{accountInfo.accountNumber}</p>
                        <p className="text-xs text-slate-600">{accountInfo.customerName}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="capitalize text-sm text-slate-700">{txn.transactionType}</span>
                    </td>
                    <td className="py-4 px-4">
                      {txn.counterpartyName ? (
                        <div>
                          <p className="text-sm text-slate-900">{txn.counterpartyName}</p>
                          {txn.counterpartyAccount && (
                            <p className="text-xs text-slate-600">{txn.counterpartyAccount}</p>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className={`font-semibold ${
                        txn.transactionType === 'deposit' ? 'text-green-600' : 'text-slate-900'
                      }`}>
                        {txn.transactionType === 'deposit' ? '+' : '-'}${txn.amount.toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-600">{txn.currency}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(txn.status)}`}>
                        {txn.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-slate-900">
                        {new Date(txn.transactionDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-slate-600">
                        {new Date(txn.transactionDate).toLocaleTimeString()}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <span className="capitalize text-sm text-slate-600">{txn.channel}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
