create table if not exists profiles (
  id uuid primary key,
  email text,
  plan text default 'free',
  analyses_used int default 0,
  stripe_customer_id text,
  created_at timestamp default now()
);

create table if not exists analyses (
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id),
  input_text text,
  result jsonb,
  created_at timestamp default now()
);
