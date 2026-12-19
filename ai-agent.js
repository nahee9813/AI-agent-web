(() => {
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  const modeToggleBtn = document.getElementById("modeToggleBtn");
  const modeToggleText = document.getElementById("modeToggleText");
  const catalogStatus = document.getElementById("catalogStatus");

  let mode = "normal";
  const history = [];
  const sessionId = (() => {
    const key = "egat_ai_session_id";
    let id = localStorage.getItem(key);
    if (!id) {
      id = "web_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(key, id);
    }
    return id;
  })();

  function appendMessage(sender, text) {
    const row = document.createElement("div");
    row.className = `msg-row ${sender}`;

    if (sender === "bot") {
      const avatar = document.createElement("img");
      avatar.src = "assets/birds/โปรเจค/มาตคอส กฟผ .png";
      avatar.alt = "AI";
      avatar.className = "msg-avatar";
      row.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = text;
    row.appendChild(bubble);

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
  }

  async function loadCatalogStatus() {
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const count = Array.isArray(data.products) ? data.products.length : 0;
      catalogStatus.textContent =
        count > 0
          ? `เชื่อมต่อข้อมูลสินค้าใน Supabase แล้ว (${count} รายการ)`
          : "ใช้ฐานความรู้ฉลากเบอร์ 5 ในระบบ (ยังไม่พบรายการสินค้าใน Supabase)";
    } catch {
      catalogStatus.textContent = "กรุณารัน server.js เพื่อเชื่อมต่อ AI และฐานข้อมูล";
    }
  }

  async function sendQuestion(text) {
    const message = text.trim();
    if (!message) return;

    appendMessage("user", message);
    history.push({ sender: "user", text: message });
    chatInput.value = "";
    sendBtn.disabled = true;

    const thinkingBubble = appendMessage("bot", "กำลังค้นหาคำตอบจากข้อมูลผลิตภัณฑ์เบอร์ 5...");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, mode, sessionId, history })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      const reply = data.reply || "ขออภัยครับ ไม่ได้รับคำตอบจากระบบ";
      thinkingBubble.textContent = reply;
      history.push({ sender: "bot", text: reply });
    } catch (err) {
      thinkingBubble.textContent =
        "ยังไม่สามารถเชื่อมต่อ AI ได้ในตอนนี้ครับ: " + err.message + "\n(ตรวจสอบค่า GEMINI_API_KEY ในไฟล์ .env และรัน node server.js)";
    } finally {
      sendBtn.disabled = false;
      chatInput.focus();
    }
  }

  modeToggleBtn.addEventListener("click", () => {
    mode = mode === "normal" ? "kid" : "normal";
    const isKid = mode === "kid";
    modeToggleBtn.classList.toggle("kid", isKid);
    modeToggleBtn.setAttribute("aria-pressed", String(isKid));
    modeToggleText.textContent = isKid ? "Kid Mode (โหมดเด็ก)" : "โหมดปกติ";
  });

  document.querySelectorAll(".prompt-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      sendQuestion(btn.getAttribute("data-q") || "");
    });
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendQuestion(chatInput.value);
  });

  loadCatalogStatus();
})();
