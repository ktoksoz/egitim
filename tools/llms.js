// llms.txt üretici: yapay zekâ modelleri ve ajanları için sitenin düz Markdown haritası (https://llmstxt.org).
// Her eğitimi başsız tarayıcıda açar, slaytların metnini (.slide .text: başlık, metin, "Daha fazla", "Dene")
// Markdown'a çevirir. Demoların kendisi metne dönüşmez; sunucu notları (aside.notes) alınmaz.
// Çıktı: llms.txt (harita), llms/<ad>.md (eğitim başına tam metin), llms-full.txt (hepsi bir arada).
// Kullanım: NODE_PATH=<playwright-core'un bulunduğu node_modules> node tools/llms.js [kök adres] [ad ...]
//   kök adres varsayılan https://egitim.koraytoksoz.com (yerel deneme için http://localhost:8813)
//   ad verilirse yalnız o eğitimler yeniden çekilir; diğerlerinin llms/<ad>.md dosyası olduğu gibi kalır.
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
const os = require("os");
const vm = require("vm");

const SITE = "https://egitim.koraytoksoz.com";
const args = process.argv.slice(2);
const KOK = (args[0] && /^https?:/.test(args[0]) ? args.shift() : SITE).replace(/\/$/, "");
const SECILEN = args;
const DIZIN = path.join(__dirname, "..");
const exe = path.join(os.homedir(), "Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");

// eğitim listesi: js/egitimler.js (tarayıcı betiği) → { KATEGORILER, EGITIMLER }
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(DIZIN, "js/egitimler.js"), "utf8"), ctx);
const { KATEGORILER, EGITIMLER } = ctx.window;

// tarayıcıda çalışır: slaytları Markdown bloklarına çevirir
function sayfadanCek() {
  const SKIP = new Set(["CANVAS", "SVG", "BUTTON", "INPUT", "SELECT", "SCRIPT", "STYLE", "AUDIO", "VIDEO", "svg"]);
  const bosluk = (s) => s.replace(/\s+/g, " ").trim();
  const BLOK = "P, DIV, H1, H2, H3, H4, H5, H6, UL, OL, LI, TABLE, DETAILS, SUMMARY, BLOCKQUOTE, FIGURE, FIGCAPTION, SECTION, HEADER, FOOTER, ASIDE, PRE, HR";
  const blokMu = (n) => n.nodeType === 1 && (n.matches(BLOK) || !!n.querySelector(BLOK));
  const atla = (n) => n.nodeType === 1 && (SKIP.has(n.tagName) || n.matches(".chapter-tag, .try-cta, .notes, .sr-only, [aria-hidden=true]"));
  // satır içi düğümleri tek satır Markdown'a çevirir
  function satir(el) { return satirlar([...el.childNodes]); }
  function satirlar(nodes) {
    let out = "";
    nodes.forEach((n) => {
      if (n.nodeType === 3) { out += n.textContent; return; }
      if (n.nodeType !== 1 || atla(n)) return;
      const ic = satir(n);
      const t = n.tagName;
      // boşlukları işaretlerin dışına al: "<b>akım </b>dır" → "**akım** dır", "<b>akım</b>dır" → "**akım**dır"
      const sar = (m) => { const x = ic.match(/^(\s*)([\s\S]*?)(\s*)$/); return x[2] ? x[1] + m + x[2] + m + x[3] : ic; };
      const ust = (m) => { const x = ic.trim(); return x ? m + ([...x].length > 1 ? `(${x})` : x) : ""; };
      if (t === "STRONG" || t === "B") out += sar("**");
      else if (t === "EM" || t === "I") out += sar("*");
      else if (t === "A" && n.href && !n.href.startsWith("javascript")) out += `[${ic.trim()}](${n.href})`;
      else if (t === "BR") out += " ";
      else if (t === "SUP") out += ust("^");
      else if (t === "SUB") out += ust("_");
      else if (t === "CODE" || t === "KBD") out += "`" + ic.trim() + "`";
      else if (blokMu(n)) out += " " + ic + " ";
      else out += ic;
    });
    return out;
  }
  function bloklar(el, out, derin) {
    let run = [];
    const bosalt = () => { const s = bosluk(satirlar(run)); if (s) out.push(s); run = []; };
    el.childNodes.forEach((n) => {
      if (atla(n) || (n.nodeType !== 1 && n.nodeType !== 3)) return;
      if (!blokMu(n)) { run.push(n); return; }
      bosalt();
      const t = n.tagName;
      if (/^H[1-6]$/.test(t)) out.push(`${derin ? "####" : "###"} ${bosluk(satir(n))}`);
      else if (t === "P") {
        const s = bosluk(satir(n));
        if (!s) return;
        out.push(n.matches(".try") ? (/^Dene\b/.test(s) ? s : `**Dene:** ${s}`) : s);
      } else if (t === "UL" || t === "OL") {
        const li = [...n.children].filter((c) => c.tagName === "LI").map((c, i) => `${t === "OL" ? i + 1 + "." : "-"} ${bosluk(satir(c))}`);
        if (li.length) out.push(li.join("\n"));
      } else if (t === "DETAILS") {
        const sm = n.querySelector(":scope > summary");
        if (sm) out.push(`#### ${bosluk(satir(sm))}`);
        bloklar(n, out, true);
      } else if (t === "SUMMARY") return;
      else if (t === "TABLE") {
        const rows = [...n.querySelectorAll("tr")].map((r) => [...r.children].map((c) => bosluk(satir(c)).replace(/\|/g, "\\|")));
        if (!rows.length) return;
        const w = Math.max(...rows.map((r) => r.length));
        const fmt = (r) => "| " + [...r, ...Array(w - r.length).fill("")].join(" | ") + " |";
        out.push([fmt(rows[0]), fmt(Array(w).fill("---")), ...rows.slice(1).map(fmt)].join("\n"));
      } else if (t === "BLOCKQUOTE") out.push("> " + bosluk(satir(n)));
      else if (t === "HR" || t === "ASIDE") return;
      else if (t === "PRE") out.push("```\n" + n.textContent.trim() + "\n```");
      else if (n.querySelector(BLOK)) bloklar(n, out, derin);
      else { const s = bosluk(satir(n)); if (s) out.push(s); }
    });
    bosalt();
  }
  // kapak slaytı atlanır: başlığı ve tanıtımı dosyanın başında zaten var, gerisi demo yazısı
  return [...document.querySelectorAll(".slide")].map((s, i) => {
    if (s.matches(".cover") || i === 0) return null;
    const text = s.querySelector(".text") || s;
    const h = text.querySelector("h1, h2");
    const tag = s.querySelector(".chapter-tag");
    const body = [];
    bloklar(text, body, false);
    // başlık satırını ayrıca yazacağız
    if (h) { const ilk = body.findIndex((b) => /^#{3,4} /.test(b)); if (ilk === 0) body.shift(); }
    return {
      id: s.id || "",
      sira: i + 1,
      baslik: h ? bosluk(satir(h)) : s.dataset.title || "",
      bolum: tag ? bosluk(tag.textContent.replace(/^\s*\d+/, "")) : "",
      bolumNo: s.dataset.chapter || "",
      body,
    };
  }).filter(Boolean);
}

function eğitimMd(e, slaytlar, toplam) {
  const url = `${SITE}/${e.ad}/`;
  const L = [`# ${e.baslik}: ${e.alt}`, "", `> ${e.aciklama}`, ""];
  L.push(`Etkileşimli sunum: ${url} (${toplam} slayt, Türkçe${e.sure ? ", sesli anlatımlı" : ""}). Kaynak kodu: https://github.com/${e.depo}. Hazırlayan: Koray Toksöz. İçerik CC BY 4.0, kod MIT lisanslıdır.`, "");
  L.push("Bu dosya sunumdaki slayt metinlerinin düz hâlidir. Her slaytta tarayıcıda çalışan bir deney (devre, grafik, ses, oyun) vardır; deneyler buraya yalnızca slayttaki tarifleriyle girer.", "");
  let sonBolum = null;
  for (const s of slaytlar) {
    if (s.bolum && s.bolum !== sonBolum) { L.push(`## ${s.bolumNo ? s.bolumNo + ". " : ""}${s.bolum}`, ""); sonBolum = s.bolum; }
    const link = s.id ? `${url}#${s.id}` : url;
    L.push(`### ${s.baslik || "Slayt " + s.sira} ([slayt ${s.sira}](${link}))`, "");
    for (const b of s.body) L.push(b, "");
  }
  return L.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function haritaMd(sayilar) {
  const L = [
    "# Eğitimler · Koray Toksöz",
    "",
    "> Her konuyu, her slaytta elle oynanabilen bir deneyle ve Türkçe sesli anlatımla anlatan ücretsiz, açık kaynaklı etkileşimli sunumlar: yapay zekâ, elektronik, radyo, antenler, mors, müzik teorisi, gitar, klarnet, şan ve felsefe.",
    "",
    "Bütün eğitimler Türkçedir ve tarayıcıda çalışır; kurulum, üyelik, takip ya da çerez yoktur. Her eğitim https://egitim.koraytoksoz.com/<ad>/ adresindedir; slaytlara #<slayt-id> ile doğrudan gidilebilir. Aşağıdaki bağlantılar her eğitimin slayt metinlerini düz Markdown olarak verir (deneyler yalnızca tarifleriyle). İçerik CC BY 4.0, kod MIT lisanslıdır. Hazırlayan: Koray Toksöz.",
    "",
  ];
  for (const k of KATEGORILER) {
    const liste = EGITIMLER.filter((e) => e.kategori === k.ad);
    if (!liste.length) continue;
    L.push(`## ${k.baslik}`, "");
    for (const e of liste) {
      const n = sayilar[e.ad] || e.slayt;
      L.push(`- [${e.baslik}: ${e.alt}](${SITE}/llms/${e.ad}.md): ${e.aciklama} ${n} slayt. Etkileşimli sunum: ${SITE}/${e.ad}/`);
    }
    L.push("");
  }
  L.push("## Optional", "", `- [Bütün eğitimlerin tam metni](${SITE}/llms-full.txt): yukarıdaki dosyaların hepsi tek dosyada`, `- [Ana sayfa](${SITE}/): eğitimlerin kartlarla listesi`, "");
  return L.join("\n");
}

(async () => {
  fs.mkdirSync(path.join(DIZIN, "llms"), { recursive: true });
  const browser = await chromium.launch({ executablePath: exe });
  const sayilar = {};
  for (const e of EGITIMLER) {
    const dosya = path.join(DIZIN, "llms", e.ad + ".md");
    if (SECILEN.length && !SECILEN.includes(e.ad)) {
      if (fs.existsSync(dosya)) { const m = fs.readFileSync(dosya, "utf8").match(/\((\d+) slayt/); if (m) sayilar[e.ad] = +m[1]; }
      continue;
    }
    const page = await browser.newPage({ viewport: { width: 1440, height: 860 } });
    const hatalar = [];
    page.on("pageerror", (x) => hatalar.push(x.message));
    // ilk ziyaret rehberi/açılış pencereleri metni etkilemez ama kapalı olsun
    await page.addInitScript(() => { try { localStorage.setItem("rehber.kapali", "1"); } catch (x) {} });
    await page.goto(`${KOK}/${e.ad}/`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelectorAll(".slide").length > 1, null, { timeout: 20000 });
    await page.waitForTimeout(1500);
    const slaytlar = await page.evaluate(sayfadanCek);
    const toplam = await page.evaluate(() => document.querySelectorAll(".slide").length);
    await page.close();
    const md = eğitimMd(e, slaytlar, toplam);
    fs.writeFileSync(dosya, md);
    sayilar[e.ad] = toplam;
    const bos = slaytlar.filter((s) => !s.body.length).map((s) => s.id || s.sira);
    console.log(`${e.ad.padEnd(11)} ${String(toplam).padStart(3)} slayt  ${String(Math.round(md.length / 1024)).padStart(4)} KB${bos.length ? "  metinsiz: " + bos.join(", ") : ""}${hatalar.length ? "  sayfa hatası: " + hatalar[0] : ""}`);
  }
  await browser.close();
  fs.writeFileSync(path.join(DIZIN, "llms.txt"), haritaMd(sayilar));
  const hepsi = EGITIMLER.map((e) => path.join(DIZIN, "llms", e.ad + ".md")).filter(fs.existsSync).map((f) => fs.readFileSync(f, "utf8"));
  fs.writeFileSync(path.join(DIZIN, "llms-full.txt"), hepsi.join("\n\n---\n\n"));
  console.log(`llms.txt, llms-full.txt (${Math.round(hepsi.join("").length / 1024)} KB) yazıldı`);
})();
