# shouldknow.md — คู่มือสรุปโปรเจกต์ EGAT Label No.5 × Click Camp 17

ไฟล์นี้จดบันทึกโครงสร้าง การตั้งค่า Supabase + Gemini AI และคำสั่งสำหรับนำไปทำซ้ำในครั้งถัดไป

---

## 1. โครงสร้างไฟล์หลัก
- `index.html` — หน้าเว็บหลัก (Glyph Portal `กฝผ` → Hero Section → ความรู้เบอร์ 5 → สินค้าเบอร์ 5 → คำนวณค่าไฟ/คาร์บอน → โซลาร์เซลล์ → B2B → ติดต่อ)
- `styles.css` — สไตล์ทั้งหมด (Header Glassmorphism ซ่อนช่วงอินโทร, Hero โทนอวกาศ, พื้นหลังหญ้าหลังพ้น Hero, ตัวละคร PNG โปร่งใส)
- `script.js` — Typing animation, Glyph Portal scroll zoom, Parallax ตัวละคร, Search autocomplete, Product filter, Calculator, Kid Mode (เปลี่ยนเฉพาะภาษา), AI Chat widget
- `server.js` — Backend Node.js (ไม่ใช้ npm package เพิ่ม) เสิร์ฟหน้าเว็บ + Proxy `/api/chat` ไป Gemini + บันทึกข้อมูลลง Supabase + `/api/products` (RAG)
- `supabase_schema.sql` — สคีมาตาราง Postgres ทั้ง 6 ตาราง + RLS + Seed สินค้าตัวอย่าง
- `.env.example` — เทมเพลตตัวแปรสภาพแวดล้อม (**ห้ามเอาไฟล์ `.env` จริงขึ้น GitHub!**)
- `.gitignore` — ป้องกัน `.env`, `node_modules/`, `*.log` หลุดขึ้น Git
- `assets/` — รูปภาพทั้งหมด (`cc17.png`, `birds/โปรเจค/*.png`, `โปรเจค/background.png`)

---

## 2. การตั้งค่า Supabase
1. สร้างโปรเจกต์ใหม่ที่ [supabase.com/dashboard](https://supabase.com/dashboard)
2. เปิด **SQL Editor** แล้วนำโค้ดทั้งหมดจาก `supabase_schema.sql` ไปรัน
   - ตารางที่สร้าง:
     - `ai_chat_sessions` (กลุ่มแชทตามผู้ใช้)
     - `ai_chat_messages` (ข้อความ user/assistant + model + latency_ms)
     - `calculator_logs` (สถิติการคำนวณค่าไฟและคาร์บอน)
     - `search_logs` (คำค้นหายอดฮิต)
     - `ai_feedback` (คะแนนความพึงพอใจคำตอบ AI)
     - `products` (ฐานข้อมูลเครื่องใช้ไฟฟ้าเบอร์ 5 สำหรับแสดงผลและทำ RAG)
3. ไปที่ **Project Settings > API** แล้วคัดลอก:
   - `SUPABASE_URL` (จาก **Project URL**)
   - `SUPABASE_SERVICE_ROLE_KEY` (จาก **`service_role` / secret key**)

---

## 3. การตั้งค่า `.env`
คัดลอก `.env.example` เป็น `.env` แล้วใส่ค่าจริง (ไฟล์นี้จะถูก `.gitignore` ไม่ขึ้น GitHub):
```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
PORT=3000
```

> **ความปลอดภัย:** ห้ามใส่ `GEMINI_API_KEY` หรือ `SUPABASE_SERVICE_ROLE_KEY` ลงใน `script.js` หรือ `index.html` และห้าม commit ไฟล์ `.env` เด็ดขาด

---

## 4. วิธีรันเซิร์ฟเวอร์ในเครื่อง
หากเครื่องยังไม่มี Node.js ให้ติดตั้งก่อน:
```powershell
winget install OpenJS.NodeJS.LTS
```
ปิดและเปิด PowerShell ใหม่ จากนั้นรัน:
```powershell
cd "c:\Users\Student\Desktop\AI AGENT HACKATON กฝผ"
node server.js
```
เปิดเบราว์เซอร์ที่ `http://localhost:3000`

---

## 5. คำสั่ง Push โค้ดขึ้น GitHub ในครั้งถัดไป
```powershell
git status
git add .
git commit -m "อัปเดตฟีเจอร์..."
git push origin main
```
*ตรวจสอบ `git status` ทุกครั้งก่อน `git commit` เพื่อให้แน่ใจว่าไม่มีไฟล์ `.env` ติดไปด้วย*
