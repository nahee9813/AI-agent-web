/**
 * Lightweight zero-dependency server for EGAT Label No.5 x Click Camp 17
 * - Serves static files (index.html, styles.css, script.js, assets/)
 * - Proxies /api/chat to Google Gemini API (keeps GEMINI_API_KEY server-side)
 * - Logs conversations & analytics to Supabase Postgres REST API
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

// Minimal .env loader (no npm install required)
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const PORT = Number(process.env.PORT || 3000);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// Load Label No.5 knowledge base (from labelno5.egat.co.th)
let LABELNO5_KNOWLEDGE = "";
try {
  const kbPath = path.join(__dirname, "knowledge", "labelno5_products.json");
  if (fs.existsSync(kbPath)) {
    LABELNO5_KNOWLEDGE = fs.readFileSync(kbPath, "utf8");
  }
} catch (err) {
  console.error("[Knowledge load error]", err.message);
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

async function supabaseFetch(endpoint, options = {}) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
    ...options,
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase ${res.status}: ${text}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

async function ensureChatSession(visitorSessionId, mode) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  const rows = await supabaseFetch(
    "ai_chat_sessions?on_conflict=visitor_session_id",
    {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=representation" },
      body: JSON.stringify({
        visitor_session_id: visitorSessionId,
        mode: mode === "kid" ? "kid" : "normal",
        last_active_at: new Date().toISOString()
      })
    }
  );
  return rows && rows[0] ? rows[0].id : null;
}

async function logChatMessage({ sessionId, role, content, mode, model, latencyMs }) {
  if (!sessionId) return null;
  const rows = await supabaseFetch("ai_chat_messages", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      session_id: sessionId,
      role,
      content,
      mode: mode === "kid" ? "kid" : "normal",
      model: model || null,
      latency_ms: latencyMs ?? null
    })
  });
  return rows && rows[0] ? rows[0].id : null;
}

async function fetchProductsFromSupabase() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return [];
  try {
    const rows = await supabaseFetch(
      "products?select=id,name,category,brand,stars,annual_cost&order=stars.desc,annual_cost.asc"
    );
    return Array.isArray(rows)
      ? rows.map((r) => ({
          id: r.id,
          name: r.name,
          category: r.category,
          brand: r.brand,
          stars: r.stars,
          annualCost: r.annual_cost
        }))
      : [];
  } catch (err) {
    console.error("[Supabase products error]", err.message);
    return [];
  }
}

async function callGemini(message, mode, history = [], productContext = []) {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured in .env");
  }
  const catalogNote = productContext.length
    ? `\n\nรายการสินค้าฉลากเบอร์ 5 ในฐานข้อมูลสำหรับใช้อ้างอิงตอบคำถาม:\n${productContext
        .slice(0, 12)
        .map((p) => `- ${p.name} (${p.category}, ยี่ห้อ ${p.brand}, ${p.stars} ดาว, ค่าไฟประเมิน ${p.annualCost} บาท/ปี)`)
        .join("\n")}`
    : "";

  const knowledgeNote = LABELNO5_KNOWLEDGE
    ? `\n\nฐานความรู้ผลิตภัณฑ์ฉลากเบอร์ 5 (อ้างอิงจาก https://labelno5.egat.co.th/home/ผลิตภัณฑ์เบอร์5/):\n${LABELNO5_KNOWLEDGE}`
    : "";

  const systemInstruction =
    (mode === "kid"
      ? "คุณคือ AI ผู้ช่วยฉลากประหยัดพลังงานเบอร์ 5 ของ กฟผ. (โหมดเด็ก) ให้ตอบเป็นภาษาไทยที่สั้น สนุก เข้าใจง่าย เหมาะสำหรับเด็กอายุ 8-12 ปี เน้นเรื่องการประหยัดไฟ เครื่องใช้ไฟฟ้า 5 ดาว การลดคาร์บอน และโซลาร์เซลล์"
      : "คุณคือ AI ผู้ช่วยฉลากประหยัดพลังงานเบอร์ 5 ของ กฟผ. (การไฟฟ้าฝ่ายผลิตแห่งประเทศไทย) ให้ตอบเป็นภาษาไทยอย่างสุภาพ กระชับ ชัดเจน อ้างอิงหลักการของฉลากประหยัดพลังงานเบอร์ 5 ระดับดาว (1-5 ดาว) แนวคิด Circular Economy / QR Code การลดคาร์บอน และโครงการโซลาร์เซลล์ของ กฟผ. (เช่น Hydro-Floating Solar, Solar Rooftop, BESS)") + knowledgeNote + catalogNote;

  const contents = [];
  for (const h of history.slice(-6)) {
    if (!h || !h.text) continue;
    contents.push({
      role: h.sender === "user" ? "user" : "model",
      parts: [{ text: String(h.text).slice(0, 1000) }]
    });
  }
  contents.push({ role: "user", parts: [{ text: message }] });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 512
      }
    })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || `Gemini HTTP ${res.status}`);
  }
  const reply =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("").trim() ||
    "ขออภัยครับ ตอนนี้ยังไม่ได้รับคำตอบจาก Gemini ลองถามใหม่อีกครั้งนะครับ";
  return reply;
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://localhost:${PORT}`);

  // API: List certified products from Supabase
  if (req.method === "GET" && urlObj.pathname === "/api/products") {
    const products = await fetchProductsFromSupabase();
    return sendJson(res, 200, { products });
  }

  // API: Chat with Gemini + save to Supabase
  if (req.method === "POST" && urlObj.pathname === "/api/chat") {
    const start = Date.now();
    try {
      const body = await readJsonBody(req);
      const message = String(body.message || "").trim();
      const mode = body.mode === "kid" ? "kid" : "normal";
      const visitorSessionId = String(body.sessionId || "anonymous").slice(0, 128);
      const history = Array.isArray(body.history) ? body.history : [];

      if (!message) return sendJson(res, 400, { error: "Missing message" });

      const productContext = await fetchProductsFromSupabase();
      const reply = await callGemini(message, mode, history, productContext);
      const latencyMs = Date.now() - start;

      let saved = false;
      try {
        const sessionId = await ensureChatSession(visitorSessionId, mode);
        if (sessionId) {
          await logChatMessage({ sessionId, role: "user", content: message, mode });
          await logChatMessage({
            sessionId,
            role: "assistant",
            content: reply,
            mode,
            model: GEMINI_MODEL,
            latencyMs
          });
          saved = true;
        }
      } catch (dbErr) {
        console.error("[Supabase log error]", dbErr.message);
      }

      return sendJson(res, 200, { reply, saved, model: GEMINI_MODEL, latencyMs });
    } catch (err) {
      console.error("[/api/chat error]", err.message);
      return sendJson(res, 500, { error: err.message });
    }
  }

  // API: Optional event logging (calculator / search)
  if (req.method === "POST" && urlObj.pathname === "/api/log") {
    try {
      const body = await readJsonBody(req);
      if (body.type === "calculator") {
        await supabaseFetch("calculator_logs", {
          method: "POST",
          body: JSON.stringify({
            visitor_session_id: String(body.sessionId || "anonymous").slice(0, 128),
            appliance_type: String(body.appliance || "unknown"),
            old_watt: Number(body.oldWatt || 0),
            new_watt: Number(body.newWatt || 0),
            hours_per_day: Number(body.hours || 0),
            electricity_rate: Number(body.rate || 0),
            saved_baht_per_year: Number(body.savedBaht || 0),
            saved_co2_kg_per_year: Number(body.savedCo2 || 0)
          })
        });
      } else if (body.type === "search" && body.query) {
        await supabaseFetch("search_logs", {
          method: "POST",
          body: JSON.stringify({
            visitor_session_id: String(body.sessionId || "anonymous").slice(0, 128),
            query: String(body.query).slice(0, 200),
            results_count: Number(body.resultsCount || 0)
          })
        });
      }
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      console.error("[/api/log error]", err.message);
      return sendJson(res, 200, { ok: false });
    }
  }

  // Static files
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === "/") reqPath = "/index.html";
  const filePath = path.join(__dirname, reqPath);
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`EGAT Label No.5 server running at http://localhost:${PORT}`);
  console.log(`Gemini API key configured: ${Boolean(GEMINI_API_KEY)}`);
  console.log(`Supabase configured: ${Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY)}`);
});
