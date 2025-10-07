import { Plus, TrendingUp, DollarSign, Calendar } from 'lucide-react';
import { mockLoans, mockCustomers } from '../data/mockData';

export default function Loans() {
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
      case 'defaulted':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getLoanTypeColor = (type: string) => {
    switch (type) {
      case 'home':
        return 'bg-blue-500';
      case 'auto':
        return 'bg-green-500';
      case 'personal':
        return 'bg-orange-500';
      case 'business':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  const totalOutstanding = mockLoans.reduce((sum, loan) => sum + loan.outstandingBalance, 0);
  const totalPrincipal = mockLoans.reduce((sum, loan) => sum + loan.principalAmount, 0);
  const activeLoanCount = mockLoans.filter(l => l.status === 'active').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Loans</h1>
          <p className="text-slate-600 mt-1">Manage customer loans and repayments</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          New Loan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Outstanding</p>
              <p className="text-2xl font-bold text-slate-900">${totalOutstanding.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Active Loans</p>
              <p className="text-2xl font-bold text-slate-900">{activeLoanCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Disbursed</p>
              <p className="text-2xl font-bold text-slate-900">${totalPrincipal.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockLoans.map((loan) => {
          const percentagePaid = ((loan.principalAmount - loan.outstandingBalance) / loan.principalAmount) * 100;
          const monthsElapsed = Math.floor((new Date().getTime() - new Date(loan.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30));
          const monthsRemaining = loan.termMonths - monthsElapsed;

          return (
            <div key={loan.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className={`h-2 ${getLoanTypeColor(loan.loanType)}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{loan.loanNumber}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{getCustomerName(loan.customerId)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-600">Loan Type</p>
                    <p className="font-semibold text-slate-900 capitalize">{loan.loanType}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Repayment Progress</span>
                    <span className="font-medium text-slate-900">{percentagePaid.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${getLoanTypeColor(loan.loanType)}`}
                      style={{ width: `${percentagePaid}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-600 mb-1">Principal Amount</p>
                    <p className="text-lg font-bold text-slate-900">${loan.principalAmount.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-600 mb-1">Outstanding</p>
                    <p className="text-lg font-bold text-slate-900">${loan.outstandingBalance.toLocaleString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Monthly Payment</p>
                    <p className="text-sm font-semibold text-slate-900">${loan.monthlyPayment.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Interest Rate</p>
                    <p className="text-sm font-semibold text-slate-900">{loan.interestRate}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Start Date</p>
                    <p className="text-sm text-slate-900">{new Date(loan.startDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-1">Maturity Date</p>
                    <p className="text-sm text-slate-900">{new Date(loan.maturityDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-slate-600 mb-1">Term</p>
                  <p className="text-sm text-slate-900">{loan.termMonths} months ({monthsRemaining} remaining)</p>
                </div>

                {loan.collateralDescription && (
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-600 mb-1">Collateral</p>
                    <p className="text-sm text-slate-900">{loan.collateralDescription}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Loan Portfolio Summary</h2>
        <div className="space-y-3">
          {['home', 'auto', 'personal', 'business'].map((type) => {
            const loans = mockLoans.filter(l => l.loanType === type);
            const count = loans.length;
            const totalAmount = loans.reduce((sum, l) => sum + l.outstandingBalance, 0);
            const percentage = mockLoans.length > 0 ? Math.round((count / mockLoans.length) * 100) : 0;

            return (
              <div key={type}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600 capitalize">{type} Loans</span>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-900">{count} loans</span>
                    <span className="font-medium text-slate-900">${totalAmount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getLoanTypeColor(type)}`}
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
