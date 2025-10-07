import { TrendingUp, TrendingDown, Users, CreditCard, DollarSign, Activity } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Account, Customer, Transaction, Loan } from '../types/banking';

export default function Dashboard() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [accountsRes, customersRes, transactionsRes, loansRes] = await Promise.all([
        supabase.from('accounts').select('*'),
        supabase.from('customers').select('*'),
        supabase.from('transactions').select('*').order('transaction_date', { ascending: false }).limit(5),
        supabase.from('loans').select('*'),
      ]);

      if (accountsRes.data) setAccounts(accountsRes.data as Account[]);
      if (customersRes.data) setCustomers(customersRes.data as Customer[]);
      if (transactionsRes.data) setTransactions(transactionsRes.data as Transaction[]);
      if (loansRes.data) setLoans(loansRes.data as Loan[]);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-slate-600">Loading dashboard...</div>
      </div>
    );
  }

  const totalBalance = accounts.reduce((sum, acc) => sum + Number(acc.balance), 0);
  const totalCustomers = customers.length;
  const activeAccounts = accounts.filter(acc => acc.status === 'active').length;
  const totalLoans = loans.reduce((sum, loan) => sum + Number(loan.outstandingBalance || loan.outstanding_balance), 0);

  const stats = [
    {
      label: 'Total Deposits',
      value: `$${(totalBalance / 1000).toFixed(1)}K`,
      change: '+12.5%',
      positive: true,
      icon: DollarSign,
      color: 'blue',
    },
    {
      label: 'Active Customers',
      value: totalCustomers.toString(),
      change: '+8.2%',
      positive: true,
      icon: Users,
      color: 'green',
    },
    {
      label: 'Active Accounts',
      value: activeAccounts.toString(),
      change: '+3.1%',
      positive: true,
      icon: CreditCard,
      color: 'orange',
    },
    {
      label: 'Outstanding Loans',
      value: `$${(totalLoans / 1000).toFixed(1)}K`,
      change: '-2.4%',
      positive: false,
      icon: Activity,
      color: 'red',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">Welcome back to OFSS Bank Management System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const bgColors = {
            blue: 'bg-blue-50',
            green: 'bg-green-50',
            orange: 'bg-orange-50',
            red: 'bg-red-50',
          };
          const iconColors = {
            blue: 'text-blue-600',
            green: 'text-green-600',
            orange: 'text-orange-600',
            red: 'text-red-600',
          };
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${bgColors[stat.color as keyof typeof bgColors]} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${iconColors[stat.color as keyof typeof iconColors]}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Transactions</h2>
          <div className="space-y-3">
            {transactions.map((txn) => (
              <div key={txn.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    txn.transactionType === 'deposit' || txn.transaction_type === 'deposit' ? 'bg-green-100' :
                    txn.transactionType === 'withdrawal' || txn.transaction_type === 'withdrawal' ? 'bg-red-100' :
                    'bg-blue-100'
                  }`}>
                    {(txn.transactionType === 'deposit' || txn.transaction_type === 'deposit') ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (txn.transactionType === 'withdrawal' || txn.transaction_type === 'withdrawal') ? (
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    ) : (
                      <Activity className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{txn.description}</p>
                    <p className="text-sm text-slate-600">{txn.transactionRef || txn.transaction_ref}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    (txn.transactionType === 'deposit' || txn.transaction_type === 'deposit') ? 'text-green-600' : 'text-slate-900'
                  }`}>
                    {(txn.transactionType === 'deposit' || txn.transaction_type === 'deposit') ? '+' : '-'}${Number(txn.amount).toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-600">
                    {new Date(txn.transactionDate || txn.transaction_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Account Distribution</h2>
          <div className="space-y-4">
            {['checking', 'savings', 'fixed_deposit', 'investment'].map((type) => {
              const count = accounts.filter(acc => (acc.accountType || acc.account_type) === type).length;
              const total = accounts.length;
              const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={type}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 capitalize">{type.replace('_', ' ')}</span>
                    <span className="font-medium text-slate-900">{count} accounts</span>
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

          <div className="mt-6 pt-6 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Avg Balance</span>
                <span className="font-medium text-slate-900">
                  ${accounts.length > 0 ? (totalBalance / accounts.length).toFixed(0) : '0'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Total Transactions</span>
                <span className="font-medium text-slate-900">{transactions.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Active Loans</span>
                <span className="font-medium text-slate-900">{loans.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
