// ไฟท์เชื่องกับ Supabase
import { createClient } from "@supabase/supabase-js";

//ตั้งค่าการเชื่อมต่อกับ supabaseโดยใช้ URL และ ANON KEY จากไฟล์ .env
const supabaseURL = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

//สร้าง instance ของ supabase client เพื่อเชื่อมต่อไปถึง supabase
const supabase = createClient(supabaseURL,supabaseAnonKey)

//ส่งออก instance ของ supabase client เพื่อให้สามารถนำไปใช้ในไฟล์อื่นๆ ได้
export default supabase