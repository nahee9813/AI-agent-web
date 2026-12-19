// Product mock data (based on EGAT Label No.5 categories)
const products = [
  { id: 1, name: "CoolPro Inverter 12,000 BTU", category: "เครื่องปรับอากาศ", brand: "CoolPro", stars: 5, annualCost: 4250 },
  { id: 2, name: "GreenAir EcoSmart 18,000 BTU", category: "เครื่องปรับอากาศ", brand: "GreenAir", stars: 5, annualCost: 6180 },
  { id: 3, name: "EcoHome CoolMax 2 ประตู 14Q", category: "ตู้เย็น", brand: "EcoHome", stars: 5, annualCost: 1180 },
  { id: 4, name: "ThaiVolt WashPro 10 kg", category: "เครื่องซักผ้า", brand: "ThaiVolt", stars: 4, annualCost: 690 },
  { id: 5, name: "EcoHome VisionLED 55\"", category: "ทีวี", brand: "EcoHome", stars: 5, annualCost: 420 },
  { id: 6, name: "ThaiVolt Breeze 16\"", category: "พัดลม", brand: "ThaiVolt", stars: 5, annualCost: 185 },
  { id: 7, name: "CoolPro FrostSave 9Q", category: "ตู้เย็น", brand: "CoolPro", stars: 4, annualCost: 1020 },
  { id: 8, name: "GreenAir SilentWash 8 kg", category: "เครื่องซักผ้า", brand: "GreenAir", stars: 5, annualCost: 540 },
  { id: 9, name: "ThaiVolt SmartAir 12,000 BTU", category: "เครื่องปรับอากาศ", brand: "ThaiVolt", stars: 3, annualCost: 5890 }
];

// Normal vs Kid Mode text (keeps the exact same theme & colors)
const i18n = {
  normal: {
    heroSubtitle: "ค้นหาคำตอบเรื่องการประหยัดไฟ เครื่องใช้ไฟฟ้า 5 ดาว การลดคาร์บอน และความคุ้มค่าในการเลือกใช้พลังงานอย่างยั่งยืน",
    heroBtnPrimary: "สำรวจเครื่องใช้เบอร์ 5",
    heroBtnSecondary: "ลองคำนวณค่าไฟ",
    sec1Kicker: "01 • ข้อมูลโครงการและองค์ความรู้",
    sec1Title: "รู้จักฉลากประหยัดพลังงานเบอร์ 5",
    sec1Desc: "ฉลากเบอร์ 5 จาก กฟผ. ช่วยให้คุณเปรียบเทียบประสิทธิภาพพลังงานของเครื่องใช้ไฟฟ้าได้ง่ายขึ้น เพื่อประหยัดค่าไฟและช่วยลดผลกระทบต่อสิ่งแวดล้อม",
    k1Title: "ภาพรวมโครงการ",
    k1Desc: "ส่งเสริมการใช้พลังงานอย่างมีประสิทธิภาพในภาคครัวเรือนและอุตสาหกรรม พร้อมเป็นข้อมูลประกอบการตัดสินใจเลือกซื้อเครื่องใช้ไฟฟ้าที่ได้มาตรฐาน",
    k2Title: "ความหมายของฉลาก & ระดับดาว",
    k2Desc: "เกณฑ์ประสิทธิภาพรูปแบบใหม่แสดง \"ระดับดาว\" สูงสุด 5 ดาว ยิ่งจำนวนดาวมาก ยิ่งประหยัดไฟฟ้าและคุ้มค่าในระยะยาวมากขึ้น",
    k3Title: "แนวคิดรักษ์โลก (Circular Economy)",
    k3Desc: "สแกน QR Code บนฉลากเพื่อดูคู่มือการใช้งานอย่างถูกวิธี การดูแลรักษา และแนวทางการจัดการซากผลิตภัณฑ์อย่างยั่งยืน",
    sec2Kicker: "02 • ฐานข้อมูลผลิตภัณฑ์เบอร์ 5",
    sec2Title: "ค้นหาเครื่องใช้ไฟฟ้าที่ผ่านการรับรอง",
    sec2Desc: "เลือกดูตามหมวดหมู่ ยี่ห้อ และระดับดาว เพื่อเปรียบเทียบค่าไฟฟ้าประเมินต่อปีได้ทันที",
    sec3Kicker: "03 • เครื่องมือคำนวณความคุ้มค่า",
    sec3Title: "คำนวณค่าไฟ & คาร์บอนที่ประหยัดได้",
    sec3Desc: "ลองเลือกเครื่องใช้ไฟฟ้าและเวลาใช้งาน เพื่อดูว่าถ้าเปลี่ยนมาใช้รุ่นเบอร์ 5 (5 ดาว) จะช่วยประหยัดเงินและลดคาร์บอนต่อปีได้เท่าไร",
    calcTypeLabel: "ประเภทเครื่องใช้ไฟฟ้า",
    calcWattOldLabel: "กำลังไฟเครื่องเดิม (วัตต์)",
    calcWattNewLabel: "กำลังไฟรุ่นเบอร์ 5 (วัตต์)",
    calcHoursLabel: "ใช้งานเฉลี่ยต่อวัน (ชั่วโมง)",
    calcRateLabel: "ค่าไฟต่อหน่วย (บาท/kWh)",
    calcBtn: "คำนวณความคุ้มค่า",
    calcResultTitle: "ผลประเมินต่อปี",
    statOld: "ค่าไฟเครื่องเดิม",
    statNew: "ค่าไฟรุ่นเบอร์ 5",
    statSave: "ประหยัดเงินได้",
    statCarbon: "ลดคาร์บอนได้",
    calcNote: "* เป็นการคำนวณเบื้องต้นจากค่าไฟเฉลี่ย เพื่อประกอบการตัดสินใจเลือกซื้อผลิตภัณฑ์ประหยัดพลังงาน",
    solarKicker: "พลังงานสะอาดในบ้าน",
    solarTitle: "โซลาร์เซลล์ + เครื่องใช้เบอร์ 5",
    solarDesc: "การลดการใช้ไฟด้วยเครื่องใช้ไฟฟ้า 5 ดาวควบคู่กับการติดตั้งโซลาร์เซลล์บนหลังคา ช่วยลดค่าไฟรายเดือนและลดการปล่อยก๊าซเรือนกระจกได้อย่างมีประสิทธิภาพ",
    sec4Kicker: "04 • บริการสำหรับผู้ประกอบการ",
    sec4Title: "เข้าร่วมโครงการฉลากเบอร์ 5 (B2B)",
    b1Title: "สมัครและเตรียมข้อมูล",
    b1Desc: "ผู้ผลิตหรือผู้นำเข้าลงทะเบียนข้อมูลผลิตภัณฑ์ตามเกณฑ์มาตรฐาน",
    b2Title: "ทดสอบประสิทธิภาพ",
    b2Desc: "ยื่นผลการทดสอบพลังงานจากห้องปฏิบัติการที่ได้รับการรับรอง",
    b3Title: "จัดการผ่าน e-Label No.5",
    b3Desc: "ติดตามสถานะและจัดการเอกสารฉลากได้สะดวกผ่านระบบออนไลน์",
    sec5Kicker: "05 • ข่าวสารและช่องทางติดต่อ",
    sec5Title: "อัปเดตล่าสุด",
    aiModeLabel: "โหมดปกติ",
    aiWelcome: "สวัสดีครับ! มีคำถามเรื่องฉลากเบอร์ 5 การประหยัดไฟ หรือการลดคาร์บอน ถามผมได้เลยครับ"
  },
  kid: {
    heroSubtitle: "มาเรียนรู้เรื่องเครื่องใช้ไฟฟ้า 5 ดาว วิธีช่วยโลกเย็นขึ้น และวิธีประหยัดค่าไฟที่บ้านแบบเข้าใจง่ายๆ กัน!",
    heroBtnPrimary: "ดูเครื่องใช้ไฟฟ้า 5 ดาว",
    heroBtnSecondary: "ลองคิดค่าไฟสนุกๆ",
    sec1Kicker: "01 • ความรู้รอบตัวเรื่องประหยัดไฟ",
    sec1Title: "ฉลากเบอร์ 5 คืออะไรนะ?",
    sec1Desc: "ฉลากเบอร์ 5 เหมือนใบรับรองความเก่ง! ช่วยบอกว่าเครื่องใช้ไฟฟ้าไหนกินไฟน้อย ช่วยให้บ้านจ่ายค่าไฟน้อยลงและโลกไม่ร้อน",
    k1Title: "ทำไมต้องมีโครงการนี้?",
    k1Desc: "เพื่อให้ทุกคนรู้ว่าเครื่องใช้ไฟฟ้าชิ้นไหนประหยัดไฟ ช่วยกันใช้ไฟอย่างคุ้มค่าไม่ให้หมดเปลือง",
    k2Title: "ดาวเยอะ = ประหยัดไฟเยอะ!",
    k2Desc: "ดูง่ายมากๆ ถ้ายิ่งมีดาวเยอะ (สูงสุด 5 ดาว) แปลว่ายิ่งกินไฟน้อยสุดๆ เลย!",
    k3Title: "สแกน QR Code ช่วยโลก",
    k3Desc: "บนฉลากมี QR Code ให้สแกนดูวิธีใช้ที่ถูกต้อง วิธีดูแลให้พังช้า และวิธีทิ้งอย่างไม่ทำร้ายโลก",
    sec2Kicker: "02 • รวมฮีโร่เครื่องใช้ไฟฟ้าเบอร์ 5",
    sec2Title: "เลือกดูเครื่องใช้ไฟฟ้าประหยัดไฟ",
    sec2Desc: "ลองกดเลือกดูแอร์ ตู้เย็น ทีวี หรือพัดลม ว่าตัวไหนได้กี่ดาวและกินไฟกี่บาทต่อปี",
    sec3Kicker: "03 • ห้องทดลองคิดค่าไฟ",
    sec3Title: "เปลี่ยนเป็นรุ่น 5 ดาว ช่วยประหยัดได้เท่าไร?",
    sec3Desc: "ลองเปลี่ยนตัวเลขดูสิ แล้วมาดูกันว่าเราช่วยบ้านประหยัดเงิน และช่วยลดควันพิษ (คาร์บอน) ให้โลกได้แค่ไหน!",
    calcTypeLabel: "เลือกเครื่องใช้ไฟฟ้าที่บ้าน",
    calcWattOldLabel: "พลังไฟเครื่องเก่า (วัตต์)",
    calcWattNewLabel: "พลังไฟเครื่อง 5 ดาว (วัตต์)",
    calcHoursLabel: "เปิดใช้กี่ชั่วโมงต่อวัน?",
    calcRateLabel: "ค่าไฟหน่วยละกี่บาท?",
    calcBtn: "ดูผลเลย!",
    calcResultTitle: "ผลลัพธ์สุดว้าวต่อปี",
    statOld: "เครื่องเก่าจ่ายค่าไฟ",
    statNew: "รุ่น 5 ดาวจ่ายค่าไฟ",
    statSave: "เก็บเงินเพิ่มได้!",
    statCarbon: "ลดคาร์บอนช่วยโลก",
    calcNote: "* ตัวเลขนี้เป็นการคำนวณคร่าวๆ เพื่อให้เข้าใจง่ายนะ",
    solarKicker: "พลังแสงแดดสุดเจ๋ง",
    solarTitle: "โซลาร์เซลล์ + เครื่องใช้ 5 ดาว",
    solarDesc: "เอาพลังงานจากดวงอาทิตย์มาผลิตไฟใช้เอง คู่กับเครื่องใช้ 5 ดาว ช่วยลดค่าไฟและรักษ์โลกได้สุดๆ!",
    sec4Kicker: "04 • สำหรับผู้ใหญ่และโรงงาน",
    sec4Title: "อยากให้สินค้าได้ฉลากเบอร์ 5",
    b1Title: "ส่งข้อมูลเครื่องใช้ไฟฟ้า",
    b1Desc: "ผู้ผลิตส่งรายละเอียดสินค้าเข้ามาให้ กฟผ. ตรวจสอบ",
    b2Title: "ทดสอบว่ากินไฟน้อยจริงไหม",
    b2Desc: "นำไปทดลองในห้องแล็บเพื่อวัดความประหยัดพลังงาน",
    b3Title: "รับฉลากออนไลน์",
    b3Desc: "จัดการเอกสารผ่านเว็บ e-Label No.5 ได้ง่ายๆ",
    sec5Kicker: "05 • ข่าวสารและติดต่อ กฟผ.",
    sec5Title: "มีอะไรอัปเดตบ้าง?",
    aiModeLabel: "Kid Mode (อธิบายง่ายๆ)",
    aiWelcome: "ฮัลโหล! พี่ AI เบอร์ 5 พร้อมตอบคำถามแบบเข้าใจง่ายๆ แล้ว อยากรู้เรื่องไหนถามมาได้เลย!"
  }
};

let isKidMode = false;
let currentCategory = "ทั้งหมด";

// Typing animation helper
function startTyping(phrases, onUpdate) {
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      charIdx++;
      onUpdate(current.slice(0, charIdx));
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
      setTimeout(tick, 85);
    } else {
      charIdx--;
      onUpdate(current.slice(0, charIdx));
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 45);
    }
  }
  tick();
}

// Header search typing placeholder
const searchInput = document.getElementById("headerSearchInput");
startTyping(
  ["ค้นหาเครื่องใช้ไฟฟ้าต่างๆ...", "เครื่องใช้มีฉลาก...", "เครื่องใช้ 5 ดาว..."],
  (text) => {
    if (!searchInput.matches(":focus") && !searchInput.value) {
      searchInput.placeholder = text;
    }
  }
);

// Hero typing animation
const heroTyping = document.getElementById("heroTyping");
startTyping(
  ["วิธีลดคาร์บอน", "เครื่องใช้ 5 ดาวคืออะไร?", "จะประหยัดค่าไฟบ้านได้ยังไง?", "โซลาร์เซลล์คุ้มไหม?"],
  (text) => {
    heroTyping.textContent = text;
  }
);

// Glyph Portal Scroll-Driven Zoom into "กฝผ"
const gpSection = document.getElementById("glyphPortal");
const gpPin = document.getElementById("gpPin");
const gpField = document.getElementById("gpField");
const gpArt = document.getElementById("gpArt");
const gpClip = document.getElementById("gpClip");
const gpGlyph = document.getElementById("gpGlyph");

if (gpSection && gpPin && gpField && gpArt && gpClip && gpGlyph) {
  const gpClamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const gpSmooth = (a, b, n) => {
    const t = gpClamp((n - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  let W = 1, H = 1, startScale = 1, endScale = 1;
  let cx0 = 0, cy0 = 0, tx = 0, ty = 0;

  function measurePortal() {
    W = gpPin.clientWidth || window.innerWidth;
    H = gpPin.clientHeight || window.innerHeight;
    gpArt.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const box = gpGlyph.getBBox();
    if (!box.width || !box.height) return;
    cx0 = box.x + box.width / 2;
    cy0 = box.y + box.height / 2;
    // Zoom into the dense vertical stroke of the middle character "ฝ"
    tx = cx0;
    ty = cy0 + box.height * 0.14;
    startScale = Math.min((W * 0.78) / box.width, (H * 0.36) / box.height);
    endScale = Math.max(startScale * 18, Math.hypot(W, H) / 10);
  }

  function paintPortal() {
    const rect = gpSection.getBoundingClientRect();
    const travel = Math.max(1, gpSection.offsetHeight - H);
    const p = gpClamp(-rect.top / travel);
    const t = gpClamp(p / 0.96);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const scale = Math.exp(Math.log(startScale) + Math.log(endScale / startScale) * eased);
    const blend = endScale === startScale ? 0 : (1 / scale - 1 / startScale) / (1 / endScale - 1 / startScale);
    const cx = cx0 + (tx - cx0) * blend;
    const cy = cy0 + (ty - cy0) * blend;
    const roll = -4 * gpSmooth(0.06, 0.5, t) * (1 - gpSmooth(0.62, 0.92, t));

    const rad = (roll * Math.PI) / 180;
    const dx = W / 2 / scale;
    const dy = (H * 0.46 + H * 0.04 * eased) / scale;
    gpClip.setAttribute("transform", `scale(${scale}) rotate(${roll})`);
    gpGlyph.setAttribute(
      "transform",
      `translate(${Math.cos(rad) * dx + Math.sin(rad) * dy - cx} ${-Math.sin(rad) * dx + Math.cos(rad) * dy - cy})`
    );

    const dropClip = t >= 1;
    gpField.style.clipPath = dropClip ? "none" : "url(#gpClip)";
    gpField.style.webkitClipPath = dropClip ? "none" : "url(#gpClip)";
    gpSection.style.setProperty("--gp-caption", String(1 - gpSmooth(0.01, 0.16, p)));
    gpSection.style.setProperty("--gp-field-scale", String(1 + 0.16 * gpSmooth(0, 0.82, p)));
    gpSection.style.setProperty("--gp-caption-hit", p < 0.08 ? "auto" : "none");
  }

  const syncPortal = () => {
    measurePortal();
    paintPortal();
  };

  window.addEventListener("scroll", () => requestAnimationFrame(paintPortal), { passive: true });
  window.addEventListener("resize", syncPortal);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncPortal);
  }
  syncPortal();
}

// Scroll effects: show header after portal, switch theme below hero, parallax birds
const siteHeader = document.getElementById("siteHeader");
const heroSection = document.getElementById("hero");
const chars = document.querySelectorAll(".hero-char");

function updateScrollUI() {
  const y = window.scrollY;
  const heroTop = heroSection ? heroSection.offsetTop : 0;
  const heroProgress = Math.max(0, y - heroTop);
  siteHeader.classList.toggle("visible", y >= heroTop - 40);
  siteHeader.classList.toggle("scrolled", y > heroTop + 80);

  chars.forEach((el) => {
    const speed = parseFloat(el.dataset.speed || "0.4");
    const offset = Math.min(heroProgress * speed, 260);
    if (el.classList.contains("char-phoenix")) {
      el.style.transform = `translate(-50%, ${offset}px)`;
    } else {
      el.style.transform = `translateY(${offset}px)`;
    }
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Product Catalog rendering & filtering
const productGrid = document.getElementById("productGrid");
const brandFilter = document.getElementById("brandFilter");
const starFilter = document.getElementById("starFilter");

function renderProducts() {
  const q = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;
  const minStars = Number(starFilter.value);

  const filtered = products.filter((p) => {
    const matchCat = currentCategory === "ทั้งหมด" || p.category === currentCategory;
    const matchBrand = brand === "ทั้งหมด" || p.brand === brand;
    const matchStar = p.stars >= minStars;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    return matchCat && matchBrand && matchStar && matchQ;
  });

  if (!filtered.length) {
    productGrid.innerHTML = `<p style="color:#64748b;">ไม่พบผลิตภัณฑ์ที่ตรงกับเงื่อนไขการค้นหา</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-top">
          <span class="product-cat">${p.category}</span>
          <span class="product-stars" aria-label="${p.stars} ดาว">${"★".repeat(p.stars)}${"☆".repeat(5 - p.stars)}</span>
        </div>
        <h3>${p.name}</h3>
        <div class="product-meta">ยี่ห้อ: ${p.brand} • ระดับ ${p.stars} ดาว</div>
        <div class="product-cost">
          <span>ค่าไฟประเมิน/ปี</span>
          <strong>฿${p.annualCost.toLocaleString()}</strong>
        </div>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll("#categoryPills .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#categoryPills .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

brandFilter.addEventListener("change", renderProducts);
starFilter.addEventListener("change", renderProducts);
searchInput.addEventListener("input", renderProducts);
renderProducts();

// Load live products from Supabase via backend (/api/products); fallback to built-in array if unavailable
fetch("/api/products")
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    if (data && Array.isArray(data.products) && data.products.length > 0) {
      products.splice(0, products.length, ...data.products);
      renderProducts();
    }
  })
  .catch(() => {});

// Live Search Suggestions Dropdown
const searchSuggestions = document.getElementById("searchSuggestions");
function updateSuggestions() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchSuggestions.hidden = true;
    searchSuggestions.innerHTML = "";
    return;
  }
  const matches = products
    .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
    .slice(0, 5);
  if (!matches.length) {
    searchSuggestions.hidden = true;
    return;
  }
  searchSuggestions.innerHTML = matches
    .map(
      (p) =>
        `<button type="button" class="suggestion-item" data-name="${p.name}" data-cat="${p.category}">
          <span>${p.name}</span>
          <span class="suggestion-cat">${p.category} • ${p.stars}★</span>
        </button>`
    )
    .join("");
  searchSuggestions.hidden = false;
}

searchInput.addEventListener("input", updateSuggestions);
searchInput.addEventListener("focus", updateSuggestions);
searchSuggestions.addEventListener("click", (e) => {
  const item = e.target.closest(".suggestion-item");
  if (!item) return;
  searchInput.value = item.dataset.name;
  searchSuggestions.hidden = true;
  currentCategory = "ทั้งหมด";
  document.querySelectorAll("#categoryPills .pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.category === "ทั้งหมด");
  });
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".header-search")) {
    searchSuggestions.hidden = true;
  }
});

// Calculator logic
const appliancePresets = {
  ac: { oldW: 1200, newW: 780, hrs: 8 },
  fridge: { oldW: 180, newW: 110, hrs: 24 },
  washer: { oldW: 650, newW: 420, hrs: 1.5 },
  tv: { oldW: 150, newW: 85, hrs: 5 },
  fan: { oldW: 60, newW: 38, hrs: 10 }
};

const calcAppliance = document.getElementById("calcAppliance");
const calcWattOld = document.getElementById("calcWattOld");
const calcWattNew = document.getElementById("calcWattNew");
const calcHours = document.getElementById("calcHours");
const calcRate = document.getElementById("calcRate");

function calculateSavings() {
  const oldW = Math.max(0, Number(calcWattOld.value) || 0);
  const newW = Math.max(0, Number(calcWattNew.value) || 0);
  const hrs = Math.max(0, Number(calcHours.value) || 0);
  const rate = Math.max(0, Number(calcRate.value) || 4.2);

  const oldKwh = (oldW * hrs * 365) / 1000;
  const newKwh = (newW * hrs * 365) / 1000;
  const saveKwh = Math.max(0, oldKwh - newKwh);

  const oldCost = Math.round(oldKwh * rate);
  const newCost = Math.round(newKwh * rate);
  const saveCost = Math.max(0, oldCost - newCost);
  const co2Saved = Math.round(saveKwh * 0.5); // ~0.5 kg CO2 per kWh

  document.getElementById("resOldCost").textContent = `฿${oldCost.toLocaleString()}`;
  document.getElementById("resNewCost").textContent = `฿${newCost.toLocaleString()}`;
  document.getElementById("resSaveCost").textContent = `฿${saveCost.toLocaleString()}`;
  document.getElementById("resCarbon").textContent = co2Saved.toLocaleString();
}

calcAppliance.addEventListener("change", () => {
  const preset = appliancePresets[calcAppliance.value];
  if (preset) {
    calcWattOld.value = preset.oldW;
    calcWattNew.value = preset.newW;
    calcHours.value = preset.hrs;
    calculateSavings();
  }
});

document.getElementById("calcBtn").addEventListener("click", calculateSavings);
[calcWattOld, calcWattNew, calcHours, calcRate].forEach((el) => el.addEventListener("input", calculateSavings));
calculateSavings();

// Kid Mode toggle (text-only simplification, same theme colors)
const kidToggle = document.getElementById("kidModeToggle");
kidToggle.addEventListener("click", () => {
  isKidMode = !isKidMode;
  kidToggle.classList.toggle("active", isKidMode);
  kidToggle.setAttribute("aria-pressed", String(isKidMode));

  const dict = isKidMode ? i18n.kid : i18n.normal;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("aiModeLabel").textContent = dict.aiModeLabel;
  document.getElementById("aiWelcomeMsg").textContent = dict.aiWelcome;
});

// Floating AI Assistant (Gemini API via /api/chat + Supabase logging + graceful fallback)
const aiBubble = document.getElementById("aiBubble");
const aiChatPanel = document.getElementById("aiChatPanel");
const aiMinimizeBtn = document.getElementById("aiMinimizeBtn");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");

const chatHistory = [];
const visitorSessionId = (() => {
  try {
    let id = localStorage.getItem("egat_session_id");
    if (!id) {
      id = "sess_" + Math.random().toString(36).slice(2) + "_" + Date.now();
      localStorage.setItem("egat_session_id", id);
    }
    return id;
  } catch {
    return "sess_anon_" + Date.now();
  }
})();

aiBubble.addEventListener("click", () => {
  aiChatPanel.hidden = !aiChatPanel.hidden;
});

aiMinimizeBtn.addEventListener("click", () => {
  aiChatPanel.hidden = true;
});

function appendMsg(text, sender) {
  const div = document.createElement("div");
  div.className = `ai-msg ${sender}`;
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return div;
}

function getFallbackReply(q) {
  const text = q.toLowerCase();
  if (text.includes("5 ดาว") || text.includes("ดาว")) {
    return isKidMode
      ? "เครื่องใช้ไฟฟ้า 5 ดาว คือรุ่นที่ประหยัดไฟที่สุดเลย! ยิ่งดาวเยอะยิ่งกินไฟน้อย ช่วยให้โลกเย็นขึ้นด้วยครับ"
      : "ระดับดาวบนฉลากเบอร์ 5 (1–5 ดาว) ใช้บอกระดับประสิทธิภาพพลังงาน ยิ่งดาวมากยิ่งประหยัดไฟและลดค่าไฟต่อปีได้มากกว่าครับ";
  }
  if (text.includes("คาร์บอน")) {
    return isKidMode
      ? "แค่ปิดไฟเวลาไม่ใช้ เปิดแอร์ 26 องศา และเลือกใช้เครื่องใช้ 5 ดาว ก็ช่วยลดควันพิษ (คาร์บอน) ให้โลกได้แล้ว!"
      : "สามารถลดคาร์บอนได้ด้วยการเลือกเครื่องใช้ไฟฟ้าเบอร์ 5 ระดับ 5 ดาว ปรับอุณหภูมิแอร์ที่ 26°C และใช้พลังงานสะอาดอย่างโซลาร์เซลล์ครับ";
  }
  if (text.includes("แอร์")) {
    return isKidMode
      ? "เวลาเลือกแอร์ ให้เลือกแบบ Inverter ที่มีฉลากเบอร์ 5 และมีดาวเยอะๆ จะเย็นสบายแถมประหยัดเงินด้วย!"
      : "แนะนำเลือกเครื่องปรับอากาศระบบ Inverter ที่มีขนาด BTU เหมาะกับห้อง และมีฉลากเบอร์ 5 ระดับ 5 ดาว พร้อมล้างแอร์สม่ำเสมอครับ";
  }
  return isKidMode
    ? "คำถามดีมากเลย! ลองกดคำถามลัดด้านล่าง หรือเลื่อนดูเครื่องคำนวณค่าไฟด้านบนได้เลยนะ"
    : "ขอบคุณสำหรับคำถามครับ คุณสามารถลองใช้ช่องค้นหาด้านบนหรือเครื่องมือคำนวณค่าไฟในหน้านี้ เพื่อเปรียบเทียบความคุ้มค่าได้ทันทีครับ";
}

async function askAssistant(question) {
  appendMsg(question, "user");
  const loadingEl = appendMsg(isKidMode ? "กำลังคิดคำตอบอยู่น้า..." : "กำลังประมวลผลด้วย Gemini AI...", "bot");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: question,
        mode: isKidMode ? "kid" : "normal",
        sessionId: visitorSessionId,
        history: chatHistory
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const reply = data.reply || getFallbackReply(question);
    loadingEl.textContent = reply;
    chatHistory.push({ sender: "user", text: question }, { sender: "bot", text: reply });
  } catch {
    // Graceful fallback if opened directly via file:// without server.js
    const reply = getFallbackReply(question);
    loadingEl.textContent = reply;
    chatHistory.push({ sender: "user", text: question }, { sender: "bot", text: reply });
  }
}

aiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = aiInput.value.trim();
  if (!q) return;
  aiInput.value = "";
  askAssistant(q);
});

document.querySelectorAll(".ai-quick-prompts button").forEach((btn) => {
  btn.addEventListener("click", () => {
    askAssistant(btn.dataset.q);
  });
});

// Log calculator clicks to backend -> Supabase when server is running
document.getElementById("calcBtn").addEventListener("click", () => {
  const oldW = Number(calcWattOld.value) || 0;
  const newW = Number(calcWattNew.value) || 0;
  const hrs = Number(calcHours.value) || 0;
  const rate = Number(calcRate.value) || 4.2;
  const saveKwh = Math.max(0, ((oldW - newW) * hrs * 365) / 1000);
  fetch("/api/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "calculator",
      sessionId: visitorSessionId,
      appliance: calcAppliance.value,
      oldWatt: oldW,
      newWatt: newW,
      hours: hrs,
      rate,
      savedBaht: Math.round(saveKwh * rate),
      savedCo2: Math.round(saveKwh * 0.5)
    })
  }).catch(() => {});
});
