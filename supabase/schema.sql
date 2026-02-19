-- Create a table for receipts
create table receipts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  hospital_name text not null,
  doctor_name text not null,
  patient_name text not null,
  patient_age text,
  patient_gender text,
  diagnosis text,
  medicines jsonb not null default '[]'::jsonb,
  notes text,
  date date default current_date,
  theme_color text default '#0ea5e9',
  template_style text default 'modern'
);

-- Enable RLS
alter table receipts enable row level security;

-- Create a policy that allows anyone to insert (for demo purposes)
-- In a real app, you'd restrict this to authenticated medical staff
create policy "Allow public inserts" on receipts for insert with check (true);
create policy "Allow public selection" on receipts for select using (true);
