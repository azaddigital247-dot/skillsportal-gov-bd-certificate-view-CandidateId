/* ============================================================
   SUPABASE CONFIG: শুধু এই ফাইলে আপনার তথ্য বসাবেন।

   কোথায় পাবেন:
   Supabase Dashboard → আপনার প্রজেক্ট → Project Settings → API
     1) Project URL         → নিচের SUPABASE_URL এ বসান
     2) Publishable key     → নিচের SUPABASE_PUBLISHABLE_KEY এ বসান
        (পুরনো ডাশবোর্ডে এটার নাম "anon public" key)

   ফাইলটা প্রজেক্টের একদম বাইরে (index.html এর পাশে) থাকবে,
   কোনো ফোল্ডারে রাখবেন না।

   সতর্কতা:
   - এখানে শুধু Publishable (anon) key বসাবেন।
   - "secret" বা "service_role" key কখনো এখানে বসাবেন না,
     কারণ GitHub-এ সবাই এই ফাইল দেখতে পারে।
   ============================================================ */
const SUPABASE_URL = "https://YOUR-PROJECT-ID.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "YOUR-PUBLISHABLE-KEY";

// Supabase এ যে টেবিলে সার্টিফিকেটের ডাটা থাকবে তার নাম
const SUPABASE_TABLE = "certificates";
