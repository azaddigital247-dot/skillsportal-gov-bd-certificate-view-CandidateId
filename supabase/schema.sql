-- Supabase Dashboard → SQL Editor এ এই পুরো কোড পেস্ট করে Run চাপুন।

create table if not exists public.certificates (
  id              uuid primary key default gen_random_uuid(),
  serial_no       text unique not null,
  registration_no text,
  student_name    text not null,
  course_name     text,
  competencies    text[] default '{}',
  created_at      timestamptz default now()
);

-- Row Level Security চালু (এটা না করলে ডাটা অরক্ষিত থাকে)
alter table public.certificates enable row level security;

-- সবাই শুধু পড়তে (select) পারবে, লিখতে/মুছতে পারবে না
create policy "Public can read certificates"
  on public.certificates for select
  using (true);

-- ডেমো ডাটা
insert into public.certificates (serial_no, registration_no, student_name, course_name, competencies)
values (
  'DEMO-001', 'DEMO-REG-001', 'DEMO STUDENT',
  'Food Processing, Internal introductory level',
  array[
    'Receive and Respond to Workplace Instructions',
    'Work in the Food Industry',
    'Perform Basic Food Packaging'
  ]
)
on conflict (serial_no) do nothing;
