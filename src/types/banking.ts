export interface Customer {
  id: string;
  customerNumber?: string;
  customer_number?: string;
  firstName?: string;
  first_name?: string;
  lastName?: string;
  last_name?: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  date_of_birth?: string;
  address: string;
  city: string;
  state: string;
  postalCode?: string;
  postal_code?: string;
  country: string;
  kycStatus?: 'verified' | 'pending' | 'rejected';
  kyc_status?: string;
  customerType?: 'individual' | 'corporate';
  customer_type?: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt?: string;
  created_at?: string;
}

export interface Account {
  id: string;
  accountNumber?: string;
  account_number?: string;
  customerId?: string;
  customer_id?: string;
  accountType?: 'savings' | 'checking' | 'fixed_deposit' | 'investment';
  account_type?: string;
  currency: string;
  balance: number;
  availableBalance?: number;
  available_balance?: number;
  status: 'active' | 'closed' | 'frozen';
  interestRate?: number;
  interest_rate?: number;
  openedDate?: string;
  opened_date?: string;
  closedDate?: string;
  closed_date?: string;
  branchCode?: string;
  branch_code?: string;
}

export interface Transaction {
  id: string;
  transactionRef?: string;
  transaction_ref?: string;
  accountId?: string;
  account_id?: string;
  transactionType?: 'deposit' | 'withdrawal' | 'transfer' | 'payment' | 'fee';
  transaction_type?: string;
  amount: number;
  currency: string;
  balanceAfter?: number;
  balance_after?: number;
  description: string;
  counterpartyAccount?: string;
  counterparty_account?: string;
  counterpartyName?: string;
  counterparty_name?: string;
  status: 'pending' | 'completed' | 'failed' | 'reversed';
  transactionDate?: string;
  transaction_date?: string;
  valueDate?: string;
  value_date?: string;
  channel: 'branch' | 'atm' | 'online' | 'mobile';
}

export interface Loan {
  id: string;
  loanNumber?: string;
  loan_number?: string;
  customerId?: string;
  customer_id?: string;
  loanType?: 'personal' | 'home' | 'auto' | 'business';
  loan_type?: string;
  principalAmount?: number;
  principal_amount?: number;
  outstandingBalance?: number;
  outstanding_balance?: number;
  interestRate?: number;
  interest_rate?: number;
  termMonths?: number;
  term_months?: number;
  monthlyPayment?: number;
  monthly_payment?: number;
  startDate?: string;
  start_date?: string;
  maturityDate?: string;
  maturity_date?: string;
  status: 'active' | 'closed' | 'defaulted';
  collateralDescription?: string;
  collateral_description?: string;
}

export interface Card {
  id: string;
  cardNumber?: string;
  card_number?: string;
  accountId?: string;
  account_id?: string;
  cardType?: 'debit' | 'credit';
  card_type?: string;
  cardStatus?: 'active' | 'blocked' | 'expired';
  card_status?: string;
  issueDate?: string;
  issue_date?: string;
  expiryDate?: string;
  expiry_date?: string;
  creditLimit?: number;
  credit_limit?: number;
  availableCredit?: number;
  available_credit?: number;
}
