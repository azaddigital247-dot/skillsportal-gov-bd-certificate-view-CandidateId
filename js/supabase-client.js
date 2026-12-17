/* Supabase এর সাথে সংযোগ। এই ফাইল বদলানোর দরকার নেই।
   ব্যবহার: index.html?serial=DEMO-001
   সিরিয়াল নম্বর দিয়ে Supabase থেকে ডাটা এনে certificate এ বসায়। */

function isSupabaseReady() {
  return typeof supabase !== "undefined"
    && SUPABASE_URL && !SUPABASE_URL.includes("YOUR-PROJECT-ID")
    && SUPABASE_PUBLISHABLE_KEY && !SUPABASE_PUBLISHABLE_KEY.includes("YOUR-PUBLISHABLE-KEY");
}

async function applySupabaseData() {
  const serial = new URLSearchParams(location.search).get("serial");
  if (!serial || !isSupabaseReady()) return;   // নাহলে config.js এর ডেমো ডাটা দেখাবে

  try {
    const db = supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    const { data, error } = await db
      .from(SUPABASE_TABLE)
      .select("*")
      .eq("serial_no", serial)
      .maybeSingle();

    if (error) throw error;
    if (!data) { console.warn("Serial পাওয়া যায়নি:", serial); return; }

    // Supabase এর column → certificate এর অংশ
    if (data.student_name)    CONFIG.student[1].text = data.student_name;
    if (data.course_name)     CONFIG.title[2].text = data.course_name;
    if (data.serial_no)       CONFIG.footerLeft.lines[0].text = "Serial No. : " + data.serial_no;
    if (data.registration_no) CONFIG.footerLeft.lines[1].text = "Registration No : " + data.registration_no;
    if (Array.isArray(data.competencies) && data.competencies.length) {
      CONFIG.competencies.items = data.competencies;
    }
  } catch (err) {
    console.warn("Supabase থেকে ডাটা আনা যায়নি:", err.message);
  }
}
