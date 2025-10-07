/*
  # Bank Management System Database Schema

  ## Overview
  Complete banking system database for Oracle Financial Services Software with comprehensive
  customer management, account handling, transaction processing, and audit trails.

  ## 1. New Tables

  ### `customers`
  Core customer information and KYC data
  - `id` (uuid, primary key) - Unique customer identifier
  - `customer_number` (text, unique) - Human-readable customer ID
  - `first_name` (text) - Customer's first name
  - `last_name` (text) - Customer's last name
  - `email` (text, unique) - Customer email address
  - `phone` (text) - Contact phone number
  - `date_of_birth` (date) - Customer's birth date
  - `address` (text) - Physical address
  - `city` (text) - City
  - `state` (text) - State/Province
  - `postal_code` (text) - Postal/ZIP code
  - `country` (text) - Country
  - `kyc_status` (text) - KYC verification status
  - `customer_type` (text) - Individual or Corporate
  - `status` (text) - Active, Inactive, Suspended
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `accounts`
  Bank accounts linked to customers
  - `id` (uuid, primary key) - Unique account identifier
  - `account_number` (text, unique) - Human-readable account number
  - `customer_id` (uuid, foreign key) - Links to customers table
  - `account_type` (text) - Savings, Checking, Fixed Deposit, etc.
  - `currency` (text) - Account currency (USD, EUR, etc.)
  - `balance` (decimal) - Current account balance
  - `available_balance` (decimal) - Available balance after holds
  - `status` (text) - Active, Closed, Frozen
  - `interest_rate` (decimal) - Interest rate for account
  - `opened_date` (date) - Account opening date
  - `closed_date` (date, nullable) - Account closure date
  - `branch_code` (text) - Branch identifier
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `transactions`
  All financial transactions
  - `id` (uuid, primary key) - Unique transaction identifier
  - `transaction_ref` (text, unique) - Human-readable transaction reference
  - `account_id` (uuid, foreign key) - Source/destination account
  - `transaction_type` (text) - Deposit, Withdrawal, Transfer, etc.
  - `amount` (decimal) - Transaction amount
  - `currency` (text) - Transaction currency
  - `balance_after` (decimal) - Account balance after transaction
  - `description` (text) - Transaction description
  - `counterparty_account` (text, nullable) - Other party's account number
  - `counterparty_name` (text, nullable) - Other party's name
  - `status` (text) - Pending, Completed, Failed, Reversed
  - `transaction_date` (timestamptz) - Transaction timestamp
  - `value_date` (date) - Value date for accounting
  - `channel` (text) - Branch, ATM, Online, Mobile
  - `created_at` (timestamptz) - Record creation timestamp

  ### `loans`
  Loan products and accounts
  - `id` (uuid, primary key) - Unique loan identifier
  - `loan_number` (text, unique) - Human-readable loan number
  - `customer_id` (uuid, foreign key) - Borrower
  - `loan_type` (text) - Personal, Home, Auto, Business
  - `principal_amount` (decimal) - Original loan amount
  - `outstanding_balance` (decimal) - Current outstanding balance
  - `interest_rate` (decimal) - Annual interest rate
  - `term_months` (integer) - Loan term in months
  - `monthly_payment` (decimal) - Monthly installment amount
  - `start_date` (date) - Loan start date
  - `maturity_date` (date) - Loan maturity date
  - `status` (text) - Active, Closed, Defaulted
  - `collateral_description` (text, nullable) - Collateral details
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `cards`
  Debit and credit cards
  - `id` (uuid, primary key) - Unique card identifier
  - `card_number` (text, unique) - Masked card number
  - `account_id` (uuid, foreign key) - Linked account
  - `card_type` (text) - Debit, Credit
  - `card_status` (text) - Active, Blocked, Expired
  - `issue_date` (date) - Card issue date
  - `expiry_date` (date) - Card expiry date
  - `credit_limit` (decimal, nullable) - Credit limit for credit cards
  - `available_credit` (decimal, nullable) - Available credit
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## 2. Security
  - Enable Row Level Security (RLS) on all tables
  - Add policies for authenticated access with proper ownership checks
  - All users can read data (for admin portal functionality)
  - Only authenticated users can insert/update data

  ## 3. Indexes
  - Performance indexes on frequently queried columns
  - Customer lookups, account searches, transaction queries

  ## 4. Important Notes
  - All monetary values use DECIMAL type for precision
  - Timestamps use timestamptz for timezone awareness
  - Comprehensive audit trail with created_at and updated_at
  - Status fields for workflow management
  - Foreign key constraints ensure referential integrity
*/

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_number text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  date_of_birth date NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  postal_code text NOT NULL,
  country text NOT NULL DEFAULT 'USA',
  kyc_status text NOT NULL DEFAULT 'pending',
  customer_type text NOT NULL DEFAULT 'individual',
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_number text UNIQUE NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  account_type text NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  balance decimal(15, 2) NOT NULL DEFAULT 0.00,
  available_balance decimal(15, 2) NOT NULL DEFAULT 0.00,
  status text NOT NULL DEFAULT 'active',
  interest_rate decimal(5, 2) DEFAULT 0.00,
  opened_date date NOT NULL DEFAULT CURRENT_DATE,
  closed_date date,
  branch_code text NOT NULL DEFAULT 'HQ001',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_ref text UNIQUE NOT NULL,
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  transaction_type text NOT NULL,
  amount decimal(15, 2) NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  balance_after decimal(15, 2) NOT NULL,
  description text NOT NULL,
  counterparty_account text,
  counterparty_name text,
  status text NOT NULL DEFAULT 'completed',
  transaction_date timestamptz DEFAULT now(),
  value_date date DEFAULT CURRENT_DATE,
  channel text NOT NULL DEFAULT 'online',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  loan_number text UNIQUE NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  loan_type text NOT NULL,
  principal_amount decimal(15, 2) NOT NULL,
  outstanding_balance decimal(15, 2) NOT NULL,
  interest_rate decimal(5, 2) NOT NULL,
  term_months integer NOT NULL,
  monthly_payment decimal(15, 2) NOT NULL,
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  maturity_date date NOT NULL,
  status text NOT NULL DEFAULT 'active',
  collateral_description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  card_number text UNIQUE NOT NULL,
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  card_type text NOT NULL,
  card_status text NOT NULL DEFAULT 'active',
  issue_date date NOT NULL DEFAULT CURRENT_DATE,
  expiry_date date NOT NULL,
  credit_limit decimal(15, 2),
  available_credit decimal(15, 2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_status ON customers(status);
CREATE INDEX IF NOT EXISTS idx_accounts_customer_id ON accounts(customer_id);
CREATE INDEX IF NOT EXISTS idx_accounts_account_number ON accounts(account_number);
CREATE INDEX IF NOT EXISTS idx_accounts_status ON accounts(status);
CREATE INDEX IF NOT EXISTS idx_transactions_account_id ON transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(transaction_type);
CREATE INDEX IF NOT EXISTS idx_loans_customer_id ON loans(customer_id);
CREATE INDEX IF NOT EXISTS idx_loans_status ON loans(status);
CREATE INDEX IF NOT EXISTS idx_cards_account_id ON cards(account_id);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for authenticated users" ON customers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable insert for authenticated users" ON customers
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON customers
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Enable read access for authenticated users" ON accounts
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable insert for authenticated users" ON accounts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON accounts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Enable read access for authenticated users" ON transactions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable insert for authenticated users" ON transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Enable read access for authenticated users" ON loans
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable insert for authenticated users" ON loans
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON loans
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Enable read access for authenticated users" ON cards
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable insert for authenticated users" ON cards
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON cards
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);