-- Create the User Financial Data Schema

-- 1. Profiles Table (extends auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  currency text default 'USD',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Turn on RLS for profiles
alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Trigger to create a profile automatically when a user signs up
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Financial Metrics (Total Balance, Income, etc.)
create table financial_metrics (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  total_balance numeric default 0,
  monthly_income numeric default 0,
  monthly_expenses numeric default 0,
  savings numeric default 0,
  investments numeric default 0,
  debt numeric default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id)
);

alter table financial_metrics enable row level security;
create policy "Users can view own metrics" on financial_metrics for select using (auth.uid() = user_id);
create policy "Users can insert own metrics" on financial_metrics for insert with check (auth.uid() = user_id);
create policy "Users can update own metrics" on financial_metrics for update using (auth.uid() = user_id);

-- 3. Savings Goals
create table savings_goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  current_amount numeric default 0,
  target_amount numeric not null,
  icon text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table savings_goals enable row level security;
create policy "Users can view own savings goals" on savings_goals for select using (auth.uid() = user_id);
create policy "Users can insert own savings goals" on savings_goals for insert with check (auth.uid() = user_id);
create policy "Users can update own savings goals" on savings_goals for update using (auth.uid() = user_id);
create policy "Users can delete own savings goals" on savings_goals for delete using (auth.uid() = user_id);

-- 4. Accounts
create table accounts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  type text not null check (type in ('checking', 'savings', 'credit', 'investment')),
  balance numeric default 0,
  account_number text,
  bank text,
  status text default 'active' check (status in ('active', 'inactive')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table accounts enable row level security;
create policy "Users can view own accounts" on accounts for select using (auth.uid() = user_id);
create policy "Users can insert own accounts" on accounts for insert with check (auth.uid() = user_id);
create policy "Users can update own accounts" on accounts for update using (auth.uid() = user_id);
create policy "Users can delete own accounts" on accounts for delete using (auth.uid() = user_id);

-- 5. Transactions
create table transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  account_id uuid references accounts on delete cascade not null,
  amount numeric not null,
  description text,
  date date not null,
  type text not null check (type in ('credit', 'debit')),
  category text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table transactions enable row level security;
create policy "Users can view own transactions" on transactions for select using (auth.uid() = user_id);
create policy "Users can insert own transactions" on transactions for insert with check (auth.uid() = user_id);
create policy "Users can update own transactions" on transactions for update using (auth.uid() = user_id);
create policy "Users can delete own transactions" on transactions for delete using (auth.uid() = user_id);
