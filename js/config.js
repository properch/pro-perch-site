/* ============================================================
   Налаштування Supabase.
   ВАЖЛИВО: сюди кладеться ТІЛЬКИ "anon / publishable" ключ.
   Він публічний за задумом — захист даних робиться правилами RLS
   у supabase/schema.sql. НІКОЛИ не вставляй сюди service_role ключ.
   ============================================================ */
window.CFG = {
  SUPABASE_URL: "https://psdmorfgfwqwmjnrtltw.supabase.co",        // https://xxxxxxxx.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_A1avZMxIhn1VQFbJv8GNjw_uNFfy4uw",       // anon / publishable key
  MEDIA_BUCKET: "media",
  ADMIN_EMAIL_HINT: "properchmail@gmail.com",
  SOCIAL: {
    instagram: "#",   // встав посилання
    telegram: "#",
    youtube: "#"
  }
};
