import { Search, Plus, MoreVertical, Mail, Phone, MapPin, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useState } from 'react';
import { useSupabaseData } from '../hooks/useSupabaseData';
import { Customer, Account } from '../types/banking';

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: customers, loading } = useSupabaseData<Customer>('customers');
  const { data: accounts } = useSupabaseData<Account>('accounts');

  const filteredCustomers = customers.filter(customer =>
    (customer.firstName || customer.first_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.lastName || customer.last_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.customerNumber || customer.customer_number || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCustomerAccounts = (customerId: string) => {
    return accounts.filter(acc => (acc.customerId || acc.customer_id) === customerId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-slate-600">Loading customers...</div>
      </div>
    );
  }

  const getKycStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'inactive':
        return 'bg-slate-100 text-slate-700';
      case 'suspended':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Customers</h1>
          <p className="text-slate-600 mt-1">Manage customer accounts and information</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Add Customer
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search customers by name, email, or customer number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Customer</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Contact</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Location</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Type</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">KYC Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Accounts</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => {
                const accounts = getCustomerAccounts(customer.id);
                const firstName = customer.firstName || customer.first_name || '';
                const lastName = customer.lastName || customer.last_name || '';
                const customerNumber = customer.customerNumber || customer.customer_number || '';
                const customerType = customer.customerType || customer.customer_type || '';
                const kycStatus = customer.kycStatus || customer.kyc_status || '';
                return (
                  <tr key={customer.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {firstName[0]}{lastName[0]}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">
                            {firstName} {lastName}
                          </p>
                          <p className="text-sm text-slate-600">{customerNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail className="w-4 h-4" />
                          {customer.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Phone className="w-4 h-4" />
                          {customer.phone}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-start gap-2 text-sm text-slate-600">
                        <MapPin className="w-4 h-4 mt-0.5" />
                        <div>
                          <p>{customer.city}, {customer.state}</p>
                          <p>{customer.country}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="capitalize text-sm text-slate-700">
                        {customerType}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {getKycStatusIcon(kycStatus)}
                        <span className="text-sm capitalize">{kycStatus}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(customer.status)}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-slate-900">{accounts.length}</span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5 text-slate-600" />
                      </button>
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
