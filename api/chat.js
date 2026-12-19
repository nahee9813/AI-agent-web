import fs from "fs";
import path from "path";

let cachedKnowledge = null;
function loadKnowledge() {
  if (cachedKnowledge !== null) return cachedKnowledge;
  try {
    const kbPath = path.join(process.cwd(), "knowledge", "labelno5_products.json");
    cachedKnowledge = fs.existsSync(kbPath) ? fs.readFileSync(kbPath, "utf8") : "";
  } catch {
    cachedKnowledge = "";
  }
  return cachedKnowledge;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
  const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured on Vercel" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const message = String(body.message || "").trim();
    const mode = body.mode === "kid" ? "kid" : "normal";
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    let productContext = [];
    if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const pRes = await fetch(
          `${SUPABASE_URL}/rest/v1/products?select=id,name,category,brand,stars,annual_cost&order=stars.desc,annual_cost.asc`,
          {
            headers: {
              apikey: SUPABASE_SERVICE_ROLE_KEY,
              Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
            }
          }
        );
        if (pRes.ok) {
          const rows = await pRes.json();
          if (Array.isArray(rows)) productContext = rows;
        }
      } catch {
        // ignore Supabase errors so chat still responds
      }
    }

    const kb = loadKnowledge();
    const knowledgeNote = kb
      ? `\n\nฐานความรู้ผลิตภัณฑ์ฉลากเบอร์ 5 (อ้างอิงจาก https://labelno5.egat.co.th/home/ผลิตภัณฑ์เบอร์5/):\n${kb}`
      : "";
    const catalogNote = productContext.length
      ? `\n\nรายการสินค้าฉลากเบอร์ 5 ในฐานข้อมูลสำหรับใช้อ้างอิงตอบคำถาม:\n${productContext
          .slice(0, 12)
          .map((p) => `- ${p.name} (${p.category}, ยี่ห้อ ${p.brand}, ${p.stars} ดาว, ค่าไฟประเมิน ${p.annual_cost} บาท/ปี)`)
          .join("\n")}`
      : "";

    const systemInstruction =
      (mode === "kid"
        ? "คุณคือ AI ผู้ช่วยฉลากประหยัดพลังงานเบอร์ 5 ของ กฟผ. (โหมดเด็ก) ให้ตอบเป็นภาษาไทยที่สั้น สนุก เข้าใจง่าย เหมาะสำหรับเด็กอายุ 8-12 ปี เน้นเรื่องการประหยัดไฟ เครื่องใช้ไฟฟ้า 5 ดาว การลดคาร์บอน และโซลาร์เซลล์"
        : "คุณคือ AI ผู้ช่วยฉลากประหยัดพลังงานเบอร์ 5 ของ กฟผ. (การไฟฟ้าฝ่ายผลิตแห่งประเทศไทย) ให้ตอบเป็นภาษาไทยอย่างสุภาพ กระชับ ชัดเจน อ้างอิงหลักการของฉลากประหยัดพลังงานเบอร์ 5 ระดับดาว (1-5 ดาว) แนวคิด Circular Economy / QR Code การลดคาร์บอน และโครงการโซลาร์เซลล์ของ กฟผ.") +
      knowledgeNote +
      catalogNote;

    const contents = [];
    for (const h of history.slice(-6)) {
      if (!h || !h.text) continue;
      contents.push({
        role: h.sender === "user" ? "user" : "model",
        parts: [{ text: String(h.text).slice(0, 1000) }]
      });
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const gUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_MODEL
    )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

    const start = Date.now();
    const gRes = await fetch(gUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
      })
    });

    const data = await gRes.json();
    if (!gRes.ok) {
      return res.status(500).json({ error: data?.error?.message || `Gemini HTTP ${gRes.status}` });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("").trim() ||
      "ขออภัยครับ ตอนนี้ยังไม่ได้รับคำตอบจาก Gemini ลองถามใหม่อีกครั้งนะครับ";

    return res.status(200).json({
      reply,
      model: GEMINI_MODEL,
      latencyMs: Date.now() - start
    });
  } catch (err) {
    console.error("[/api/chat error]", err.message);
    return res.status(500).json({ error: err.message });
  }
}
