const KEY_STORAGE = "flashtone_gemini_api_key";
const MODEL_STORAGE = "flashtone_gemini_model";
const LANG_STORAGE = "flashtone_lang";
const DEFAULT_MODEL = "gemini-nano-banana-3";
const MAX_DIM = 2048;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const I18N = {
  ko: {
    doc_title: "FlashTone Studio — AI 상품·조명 컷 스튜디오",
    hdr_sub: "AI 상품·조명 컷",
    lang_group: "언어 전환",
    open_key: "API 키 설정",
    to_cliphook: "ClipHook 열기 ↗",
    hero_title: "평범한 사진 한 장, 10초 만에 스튜디오 조명 컷으로.",
    hero_desc: "가운데 막대를 밀거나 사진을 끌어다 놓으세요. 즉시 톤 보정은 무료, Gemini AI 재생성은 본인 키로 직접 호출합니다.",
    alt_before: "원본 사진",
    alt_after: "보정 결과",
    badge_before: "원본",
    cmp_aria: "보정 전후 비교 슬라이더",
    drop_text: "여기에 JPG · PNG · WebP 사진을 놓으세요",
    upload: "+ 내 사진 올리기",
    reset_sample: "샘플 사진으로",
    format_aria: "저장 포맷",
    download: "결과 저장",
    presets_lbl: "스타일 프리셋 (4종)",
    tune_head: "무료 즉시 보정",
    reset_tune: "보정 초기화",
    intensity: "조명 보정 강도",
    brightness: "밝기",
    temp: "색온도",
    ratio_lbl: "출력 비율",
    ratio_orig: "원본",
    ratio_group_aria: "출력 비율 선택",
    ai_title: "Gemini AI 조명 재생성 (BYOK)",
    ai_desc: "우리 서버를 거치지 않고 브라우저에서 Google Gemini API로 직접 전송됩니다.",
    ai_prompt_ph: "AI 변환 프롬프트를 입력하세요",
    ai_prompt_aria: "AI 변환 프롬프트",
    cutout: "투명 배경(누끼) 요청",
    res: "해상도",
    res_aria: "출력 해상도",
    ai_run: "AI로 조명 변환하기",
    history_lbl: "최근 AI 결과 (최대 4장)",
    handoff_lbl: "다음 단계",
    handoff_desc: "결과 PNG 저장 후 ClipHook 열기 버튼으로 이동해 씬별 사진에 넣으면 9:16 쇼츠·릴스 영상으로 완성할 수 있습니다.",
    modal_title: "Gemini API 키 설정 (BYOK)",
    close: "닫기",
    modal_desc: "입력한 키는 이 브라우저의 localStorage에만 저장되며, 우리 서버를 거치지 않고 브라우저에서 Google Gemini API로 직접 전송됩니다.",
    modal_key: "API 키",
    modal_model: "모델 ID",
    ai_studio: "AI Studio 키 발급 ↗",
    clear_key: "삭제",
    save_key: "저장",
    key_saved: "키 저장됨",
    key_missing: "키 미설정",
    toast_loaded: "사진을 불러왔어요!",
    toast_resized: "고해상도 이미지를 최대 2048px로 자동 최적화했어요.",
    toast_bad_type: "JPG, PNG, WebP 형식의 이미지만 올릴 수 있어요.",
    toast_load_fail: "이미지를 읽지 못했어요. 다른 파일로 시도해 주세요.",
    toast_saved: "결과 파일을 저장했어요!",
    toast_need_key: "먼저 Gemini API 키를 입력하세요.",
    toast_key_empty: "API 키를 입력해 주세요.",
    toast_key_saved: "이 브라우저(localStorage)에 저장했습니다.",
    toast_key_cleared: "저장된 API 키를 삭제했습니다.",
    toast_tune_reset: "보정 값을 초기화했어요.",
    ai_loading: "Gemini로 조명 변환 중...",
    ai_loading_fb: "옵션 일부가 미지원되어 기본 파라미터로 재시도 중...",
    ai_done: "AI 조명 변환 완료! 막대를 밀어 비교해 보세요.",
    ai_no_img: "응답에 이미지 데이터가 없습니다. 모델 ID 또는 프롬프트를 확인해 주세요.",
    err_401: "401 인증 실패: Gemini API 키가 올바르지 않거나 만료되었습니다.",
    err_403: "403 권한 오류: 이 API 키에 해당 모델 사용 권한 또는 결제 설정이 필요합니다.",
    err_404: "404 모델 없음: 입력한 모델 ID가 존재하지 않거나 현재 계정에 열려 있지 않습니다.",
    err_429: "429 한도 초과: 요청 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.",
    err_cors: "네트워크/CORS 오류: 브라우저에서 Gemini API에 연결하지 못했습니다. 네트워크 또는 키 설정을 확인해 주세요."
  },
  en: {
    doc_title: "FlashTone Studio — AI Product & Lighting Studio",
    hdr_sub: "AI Product & Lighting",
    lang_group: "Language switch",
    open_key: "API Key",
    to_cliphook: "Open ClipHook ↗",
    hero_title: "Turn any flat photo into a studio-lit shot in 10 seconds.",
    hero_desc: "Drag the slider or drop a photo here. Instant relighting is free; Gemini AI calls Google directly with your key.",
    alt_before: "Original photo",
    alt_after: "Styled result",
    badge_before: "Original",
    cmp_aria: "Before and after comparison slider",
    drop_text: "Drop a JPG, PNG, or WebP photo here",
    upload: "+ Upload Photo",
    reset_sample: "Use Sample",
    format_aria: "Export format",
    download: "Save Result",
    presets_lbl: "Style Presets (4)",
    tune_head: "Free Instant Adjust",
    reset_tune: "Reset Adjust",
    intensity: "Relight Intensity",
    brightness: "Brightness",
    temp: "Color Temp",
    ratio_lbl: "Output Ratio",
    ratio_orig: "Original",
    ratio_group_aria: "Select output aspect ratio",
    ai_title: "Gemini AI Relight (BYOK)",
    ai_desc: "Sent directly from your browser to the Google Gemini API without passing through our servers.",
    ai_prompt_ph: "Enter your AI relighting prompt",
    ai_prompt_aria: "AI relighting prompt",
    cutout: "Request transparent background",
    res: "Resolution",
    res_aria: "Output resolution",
    ai_run: "Generate with AI",
    history_lbl: "Recent AI Results (max 4)",
    handoff_lbl: "Next Step",
    handoff_desc: "Save your PNG result, then click Open ClipHook to drop it into any scene and build a 9:16 Short.",
    modal_title: "Gemini API Key (BYOK)",
    close: "Close",
    modal_desc: "Your key is stored only in this browser's localStorage and sent directly from your browser to the Google Gemini API without passing through our servers.",
    modal_key: "API Key",
    modal_model: "Model ID",
    ai_studio: "Get Key at AI Studio ↗",
    clear_key: "Clear",
    save_key: "Save",
    key_saved: "Key Saved",
    key_missing: "No Key",
    toast_loaded: "Photo loaded!",
    toast_resized: "High-res photo auto-resized to max 2048px.",
    toast_bad_type: "Only JPG, PNG, and WebP images are supported.",
    toast_load_fail: "Could not read this image. Please try another file.",
    toast_saved: "Result saved!",
    toast_need_key: "Please enter your Gemini API key first.",
    toast_key_empty: "Please enter an API key.",
    toast_key_saved: "Saved in this browser's localStorage.",
    toast_key_cleared: "Saved API key cleared.",
    toast_tune_reset: "Adjustments reset.",
    ai_loading: "Generating with Gemini...",
    ai_loading_fb: "Retrying with default parameters (option unsupported)...",
    ai_done: "AI relight complete! Drag the slider to compare.",
    ai_no_img: "No image returned in response. Check your model ID or prompt.",
    err_401: "401 Unauthorized: Your Gemini API key is invalid or expired.",
    err_403: "403 Forbidden: This key lacks access to the model or billing is required.",
    err_404: "404 Not Found: Model ID not found or unavailable for this account.",
    err_429: "429 Rate Limit: Too many requests. Please wait a moment and retry.",
    err_cors: "Network/CORS Error: Could not reach the Gemini API from your browser."
  }
};

const PRESETS = {
  studio: {
    ko: "스튜디오 클린컷", en: "Studio Clean",
    dk: "맑은 주광 · 상품 컷", de: "Crisp daylight · Product",
    filter: (k) => ({ b: 0.24 * k, c: 0.2 * k, s: 0.14 * k, sep: 0, hue: 0 }),
    prompt: "Transform this product photo into a crisp daylight studio shot. Clean neutral background, soft even rim lighting, high clarity, natural realistic shadows, no text."
  },
  flash: {
    ko: "디카 플래시", en: "Digicam Flash",
    dk: "강렬한 대비 · 레트로", de: "Punchy flash · Retro",
    filter: (k) => ({ b: 0.1 * k, c: 0.34 * k, s: 0.18 * k, sep: 0, hue: 0 }),
    prompt: "Give this photo a punchy direct-flash early-2000s digital camera look. Crisp highlights, deep shadows, subtle analog grain, authentic editorial vibe, no text."
  },
  warm: {
    ko: "필름 웜톤", en: "Warm Film",
    dk: "3000K 카페 · 인테리어", de: "3000K café · Interior",
    filter: (k) => ({ b: 0.06 * k, c: 0.12 * k, s: 0.16 * k, sep: 0.28 * k, hue: 0 }),
    prompt: "Relight this photo with warm 3000K golden-hour café lighting, cozy amber tones, soft film halation, editorial interior photography feel, no text."
  },
  cinema: {
    ko: "시네마틱 룩", en: "Cinema Moody",
    dk: "틸·앰버 · 배너용", de: "Teal-amber · Hero",
    filter: (k) => ({ b: -0.06 * k, c: 0.28 * k, s: 0.14 * k, sep: 0, hue: -8 * k }),
    prompt: "Transform this photo with moody cinematic teal-and-amber lighting, dramatic soft spotlight on the subject, clean uncluttered background, no text."
  }
};

let lang = localStorage.getItem(LANG_STORAGE) || ((navigator.language || "ko").toLowerCase().startsWith("ko") ? "ko" : "en");
let activePreset = "studio";
let intensity = 1;
let brightness = 0; // -30..+30
let colorTemp = 5000; // 3000..6500
let exportRatio = "original";
let baseDataUrl = "";
let baseRatio = 4 / 5;
let aiResultUrl = "";
let aiHistory = []; // max 4 items: { url, preset, at }

const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.ko[k] || k;

const imgBefore = document.getElementById("img-before");
const imgAfter = document.getElementById("img-after");
const tempTint = document.getElementById("temp-tint");
const afterLayer = document.getElementById("after-layer");
const cmpHandle = document.getElementById("cmp-handle");
const cmpCard = document.getElementById("compare-card");
const cmpWrap = document.getElementById("compare-wrap");
const dropOverlay = document.getElementById("drop-overlay");
const badgeAfter = document.getElementById("badge-after");
const aiPrompt = document.getElementById("ai-prompt");
const aiStatus = document.getElementById("ai-status");
const aiErr = document.getElementById("ai-err");
const keyPill = document.getElementById("key-pill");
const toastEl = document.getElementById("toast");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function getKey() { return (localStorage.getItem(KEY_STORAGE) || "").trim(); }
function getModel() { return (localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL).trim() || DEFAULT_MODEL; }

function makeSamplePhoto() {
  const c = document.createElement("canvas");
  c.width = 800; c.height = 1000;
  const g = c.getContext("2d");
  const bg = g.createLinearGradient(0, 0, 0, 1000);
  bg.addColorStop(0, "#7b7f86");
  bg.addColorStop(0.62, "#63676e");
  bg.addColorStop(0.63, "#595047");
  bg.addColorStop(1, "#3f3831");
  g.fillStyle = bg; g.fillRect(0, 0, 800, 1000);
  g.fillStyle = "rgba(0,0,0,0.28)";
  g.beginPath(); g.ellipse(420, 742, 160, 32, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#d9d6cf";
  g.beginPath(); g.roundRect(265, 420, 270, 320, [16, 16, 48, 48]); g.fill();
  g.strokeStyle = "#d9d6cf"; g.lineWidth = 34;
  g.beginPath(); g.arc(540, 560, 62, -Math.PI / 2, Math.PI / 2); g.stroke();
  g.fillStyle = "#b8b4ac";
  g.beginPath(); g.ellipse(400, 422, 135, 30, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3e2723";
  g.beginPath(); g.ellipse(400, 424, 114, 22, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#2b2926"; g.fillRect(265, 535, 270, 64);
  g.fillStyle = "#f5c451"; g.font = "800 28px system-ui, sans-serif";
  g.textAlign = "center"; g.fillText("ROAST NO. 04", 400, 577);
  baseRatio = 800 / 1000;
  return c.toDataURL("image/jpeg", 0.92);
}

function buildFilterString() {
  const pf = PRESETS[activePreset].filter(intensity);
  const b = Math.max(0.4, 1 + pf.b + brightness / 100);
  const c = Math.max(0.5, 1 + pf.c);
  const s = Math.max(0.2, 1 + pf.s);
  return `brightness(${b.toFixed(3)}) contrast(${c.toFixed(3)}) saturate(${s.toFixed(3)}) sepia(${pf.sep.toFixed(3)}) hue-rotate(${pf.hue.toFixed(1)}deg)`;
}

function tempOverlayColor() {
  // 5000K neutral; <5000K warm amber, >5000K cool blue
  const delta = colorTemp - 5000;
  if (delta === 0) return "transparent";
  if (delta < 0) {
    const a = Math.min(0.42, (Math.abs(delta) / 2000) * 0.42);
    return `rgba(255, 178, 92, ${a.toFixed(3)})`;
  }
  const a = Math.min(0.32, (delta / 1500) * 0.32);
  return `rgba(120, 185, 255, ${a.toFixed(3)})`;
}

function applyRatioUI() {
  let ar = baseRatio;
  if (exportRatio === "1:1") ar = 1;
  else if (exportRatio === "9:16") ar = 9 / 16;
  else if (exportRatio === "16:9") ar = 16 / 9;
  cmpCard.style.aspectRatio = String(ar);
  document.querySelectorAll("[data-ratio]").forEach(b => b.classList.toggle("active", b.dataset.ratio === exportRatio));
}

function updatePreview() {
  const p = PRESETS[activePreset];
  imgBefore.src = baseDataUrl;
  imgAfter.src = aiResultUrl || baseDataUrl;
  imgAfter.style.filter = aiResultUrl ? "none" : buildFilterString();
  tempTint.style.background = aiResultUrl ? "transparent" : tempOverlayColor();
  badgeAfter.textContent = (lang === "en" ? p.en : p.ko) + (aiResultUrl ? " · AI" : "");
  applyRatioUI();
}

function renderHistory() {
  const wrap = document.getElementById("history-wrap");
  const grid = document.getElementById("history-grid");
  if (!aiHistory.length) { wrap.hidden = true; return; }
  wrap.hidden = false;
  grid.innerHTML = aiHistory.map((item, idx) => `
    <button type="button" class="hist-thumb ${item.url === aiResultUrl ? "active" : ""}" data-hist="${idx}" aria-label="${lang === "en" ? `AI result ${idx + 1}` : `AI 결과 ${idx + 1}`}">
      <img src="${item.url}" alt="${lang === "en" ? `AI result ${idx + 1}` : `AI 결과 ${idx + 1}`}" />
    </button>
  `).join("");
  grid.querySelectorAll("[data-hist]").forEach(btn => {
    btn.onclick = () => {
      const hit = aiHistory[Number(btn.dataset.hist)];
      if (!hit) return;
      aiResultUrl = hit.url;
      updatePreview();
      renderHistory();
    };
  });
}

function refreshKeyUI() {
  const has = !!getKey();
  keyPill.textContent = has ? t("key_saved") : t("key_missing");
  keyPill.classList.toggle("ok", has);
}

function applyLang(next) {
  lang = next === "en" ? "en" : "ko";
  localStorage.setItem(LANG_STORAGE, lang);
  document.documentElement.lang = lang;
  document.title = t("doc_title");
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));

  const setText = (id, key) => { const el = document.getElementById(id); if (el) el.textContent = t(key); };
  const setAria = (id, key) => { const el = document.getElementById(id); if (el) el.setAttribute("aria-label", t(key)); };

  setText("hdr-sub", "hdr_sub");
  setAria("lang-switch-group", "lang_group");
  setText("btn-open-key", "open_key");
  setText("btn-to-cliphook", "to_cliphook");
  setText("hero-title", "hero_title");
  setText("hero-desc", "hero_desc");
  imgBefore.alt = t("alt_before");
  imgAfter.alt = t("alt_after");
  setText("badge-before", "badge_before");
  setAria("cmp-handle", "cmp_aria");
  setText("drop-overlay-text", "drop_text");
  setText("lbl-upload", "upload");
  setText("btn-reset-sample", "reset_sample");
  setAria("select-format", "format_aria");
  setText("btn-download", "download");
  setText("lbl-presets", "presets_lbl");
  setText("lbl-tune-head", "tune_head");
  setText("btn-reset-tune", "reset_tune");
  setText("lbl-intensity", "intensity");
  setAria("range-intensity", "intensity");
  setText("lbl-brightness", "brightness");
  setAria("range-brightness", "brightness");
  setText("lbl-temp", "temp");
  setAria("range-temp", "temp");
  setText("lbl-ratio", "ratio_lbl");
  setText("ratio-original", "ratio_orig");
  setAria("ratio-group", "ratio_group_aria");
  setText("lbl-ai-title", "ai_title");
  setText("ai-desc", "ai_desc");
  aiPrompt.placeholder = t("ai_prompt_ph");
  aiPrompt.setAttribute("aria-label", t("ai_prompt_aria"));
  setText("lbl-cutout", "cutout");
  setText("lbl-res", "res");
  setAria("select-res", "res_aria");
  setText("btn-ai-run", "ai_run");
  setText("lbl-history", "history_lbl");
  setText("lbl-handoff", "handoff_lbl");
  setText("handoff-desc", "handoff_desc");
  setText("key-modal-title", "modal_title");
  setAria("btn-close-key", "close");
  setText("key-modal-desc", "modal_desc");
  setText("lbl-modal-key", "modal_key");
  setText("lbl-modal-model", "modal_model");
  setText("link-ai-studio", "ai_studio");
  setText("btn-clear-key", "clear_key");
  setText("btn-save-key", "save_key");

  document.querySelectorAll(".pchip").forEach(btn => {
    const p = PRESETS[btn.dataset.preset];
    if (!p) return;
    btn.querySelector(".p-name").textContent = lang === "en" ? p.en : p.ko;
    btn.querySelector(".p-desc").textContent = lang === "en" ? p.de : p.dk;
  });

  refreshKeyUI();
  updatePreview();
  renderHistory();
}

// Handle image load + auto-resize > 2048px
async function handleImageFile(file) {
  if (!file) return;
  if (!ALLOWED_TYPES.includes(file.type)) {
    toast(t("toast_bad_type"));
    return;
  }
  try {
    const rawUrl = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ""));
      r.onerror = reject;
      r.readAsDataURL(file);
    });
    const im = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = rawUrl;
    });
    let w = im.naturalWidth, h = im.naturalHeight;
    let resized = false;
    if (w > MAX_DIM || h > MAX_DIM) {
      const scale = MAX_DIM / Math.max(w, h);
      w = Math.round(w * scale);
      h = Math.round(h * scale);
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(im, 0, 0, w, h);
      baseDataUrl = c.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.92);
      resized = true;
    } else {
      baseDataUrl = rawUrl;
    }
    baseRatio = w / h;
    aiResultUrl = "";
    updatePreview();
    toast(resized ? t("toast_resized") : t("toast_loaded"));
  } catch {
    toast(t("toast_load_fail"));
  }
}

// Slider compare
function setSplit(pct) {
  const clamped = Math.max(0, Math.min(100, pct));
  afterLayer.style.clipPath = `inset(0 0 0 ${clamped}%)`;
  cmpHandle.style.left = `${clamped}%`;
  cmpHandle.setAttribute("aria-valuenow", String(Math.round(clamped)));
}
let dragging = false;
const moveFromX = (cx) => {
  const r = cmpCard.getBoundingClientRect();
  setSplit(((cx - r.left) / r.width) * 100);
};
cmpCard.addEventListener("pointerdown", (e) => {
  dragging = true;
  cmpCard.setPointerCapture?.(e.pointerId);
  moveFromX(e.clientX);
});
cmpCard.addEventListener("pointermove", (e) => { if (dragging) moveFromX(e.clientX); });
cmpCard.addEventListener("pointerup", () => { dragging = false; });
cmpCard.addEventListener("pointercancel", () => { dragging = false; });

// Drag & Drop upload
["dragenter", "dragover"].forEach(evName => {
  cmpWrap.addEventListener(evName, (e) => {
    e.preventDefault();
    cmpWrap.classList.add("drag-over");
    dropOverlay.hidden = false;
  });
});
["dragleave", "drop"].forEach(evName => {
  cmpWrap.addEventListener(evName, (e) => {
    e.preventDefault();
    if (evName === "dragleave" && cmpWrap.contains(e.relatedTarget)) return;
    cmpWrap.classList.remove("drag-over");
    dropOverlay.hidden = true;
  });
});
cmpWrap.addEventListener("drop", (e) => {
  const f = e.dataTransfer?.files?.[0];
  if (f) handleImageFile(f);
});

// Events
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => applyLang(b.dataset.lang));
document.querySelectorAll(".pchip").forEach(b => {
  b.onclick = () => {
    activePreset = b.dataset.preset;
    aiResultUrl = "";
    document.querySelectorAll(".pchip").forEach(x => x.classList.toggle("active", x === b));
    aiPrompt.value = PRESETS[activePreset].prompt;
    updatePreview();
  };
});
document.querySelectorAll("[data-ratio]").forEach(b => {
  b.onclick = () => {
    exportRatio = b.dataset.ratio;
    applyRatioUI();
  };
});

document.getElementById("range-intensity").oninput = (e) => {
  const v = Number(e.target.value) || 0;
  intensity = v / 100;
  document.getElementById("val-intensity").textContent = `${v}%`;
  if (!aiResultUrl) updatePreview();
};
document.getElementById("range-brightness").oninput = (e) => {
  brightness = Number(e.target.value) || 0;
  document.getElementById("val-brightness").textContent = brightness > 0 ? `+${brightness}` : String(brightness);
  if (!aiResultUrl) updatePreview();
};
document.getElementById("range-temp").oninput = (e) => {
  colorTemp = Number(e.target.value) || 5000;
  document.getElementById("val-temp").textContent = `${colorTemp}K`;
  if (!aiResultUrl) updatePreview();
};
document.getElementById("btn-reset-tune").onclick = () => {
  intensity = 1; brightness = 0; colorTemp = 5000; aiResultUrl = "";
  document.getElementById("range-intensity").value = "100";
  document.getElementById("val-intensity").textContent = "100%";
  document.getElementById("range-brightness").value = "0";
  document.getElementById("val-brightness").textContent = "0";
  document.getElementById("range-temp").value = "5000";
  document.getElementById("val-temp").textContent = "5000K";
  updatePreview();
  toast(t("toast_tune_reset"));
};

document.getElementById("file-input").addEventListener("change", (ev) => {
  const f = ev.target.files?.[0];
  if (f) handleImageFile(f);
  ev.target.value = "";
});
const SAMPLE_PHOTO_URL = "sample-product.jpg";

async function loadSamplePhoto() {
  try {
    const res = await fetch(SAMPLE_PHOTO_URL);
    if (!res.ok) throw new Error("missing sample");
    const blob = await res.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ""));
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
    const im = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = dataUrl;
    });
    baseRatio = im.naturalWidth / im.naturalHeight || 3 / 4;
    baseDataUrl = dataUrl;
    aiResultUrl = "";
    updatePreview();
  } catch {
    baseDataUrl = makeSamplePhoto();
    aiResultUrl = "";
    updatePreview();
  }
}

document.getElementById("btn-reset-sample").onclick = () => {
  loadSamplePhoto();
};

// Export with aspect ratio cover-crop + PNG/JPG/WebP (0.92 quality)
document.getElementById("btn-download").onclick = async () => {
  const src = aiResultUrl || baseDataUrl;
  const format = document.getElementById("select-format").value || "png";
  const im = new Image();
  await new Promise((res) => { im.onload = res; im.src = src; });
  const sw = im.naturalWidth || 800, sh = im.naturalHeight || 1000;

  let targetRatio = sw / sh;
  if (exportRatio === "1:1") targetRatio = 1;
  else if (exportRatio === "9:16") targetRatio = 9 / 16;
  else if (exportRatio === "16:9") targetRatio = 16 / 9;

  // Compute cover-crop source rect
  const srcRatio = sw / sh;
  let sx = 0, sy = 0, cw = sw, ch = sh;
  if (srcRatio > targetRatio) {
    cw = sh * targetRatio;
    sx = (sw - cw) / 2;
  } else if (srcRatio < targetRatio) {
    ch = sw / targetRatio;
    sy = (sh - ch) / 2;
  }
  const outW = Math.round(cw), outH = Math.round(ch);
  const c = document.createElement("canvas");
  c.width = outW; c.height = outH;
  const g = c.getContext("2d");
  if (!aiResultUrl) g.filter = buildFilterString();
  g.drawImage(im, sx, sy, cw, ch, 0, 0, outW, outH);
  g.filter = "none";
  if (!aiResultUrl && colorTemp !== 5000) {
    g.globalCompositeOperation = "soft-light";
    g.fillStyle = tempOverlayColor();
    g.fillRect(0, 0, outW, outH);
    g.globalCompositeOperation = "source-over";
  }

  const mime = format === "jpeg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
  const ext = format === "jpeg" ? "jpg" : format;
  const quality = format === "png" ? undefined : 0.92;
  const a = document.createElement("a");
  a.href = c.toDataURL(mime, quality);
  a.download = `flashtone-${activePreset}-${exportRatio.replace(":", "x")}.${ext}`;
  a.click();
  toast(t("toast_saved"));
};

// Key Modal
const keyModal = document.getElementById("key-modal");
document.getElementById("btn-open-key").onclick = () => {
  document.getElementById("input-gemini-key").value = getKey();
  document.getElementById("input-gemini-model").value = getModel();
  keyModal.hidden = false;
};
document.getElementById("btn-close-key").onclick = () => { keyModal.hidden = true; };
keyModal.addEventListener("click", (e) => { if (e.target === keyModal) keyModal.hidden = true; });
document.getElementById("btn-save-key").onclick = () => {
  const k = document.getElementById("input-gemini-key").value.trim();
  const m = document.getElementById("input-gemini-model").value.trim() || DEFAULT_MODEL;
  if (!k) return toast(t("toast_key_empty"));
  localStorage.setItem(KEY_STORAGE, k);
  localStorage.setItem(MODEL_STORAGE, m);
  refreshKeyUI();
  keyModal.hidden = true;
  toast(t("toast_key_saved"));
};
document.getElementById("btn-clear-key").onclick = () => {
  localStorage.removeItem(KEY_STORAGE);
  refreshKeyUI();
  keyModal.hidden = true;
  toast(t("toast_key_cleared"));
};

function friendlyApiError(status, fallbackMsg) {
  if (status === 401) return t("err_401");
  if (status === 403) return t("err_403");
  if (status === 404) return t("err_404");
  if (status === 429) return t("err_429");
  return fallbackMsg || `HTTP ${status}`;
}

async function callGemini(apiKey, model, promptText, mime, b64, imageConfig) {
  const genCfg = { responseModalities: ["IMAGE"] };
  if (imageConfig) genCfg.imageConfig = imageConfig;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: promptText },
            { inline_data: { mime_type: mime, data: b64 } }
          ]
        }],
        generationConfig: genCfg
      })
    }
  );
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

document.getElementById("btn-ai-run").onclick = async () => {
  const apiKey = getKey();
  if (!apiKey) {
    toast(t("toast_need_key"));
    document.getElementById("btn-open-key").click();
    return;
  }
  const btn = document.getElementById("btn-ai-run");
  const model = getModel();
  const cutout = document.getElementById("chk-cutout").checked;
  const resChoice = document.getElementById("select-res").value || "1K";
  let promptText = (aiPrompt.value || PRESETS[activePreset].prompt).trim();
  if (cutout) promptText += " Cleanly isolate the main subject on a pure transparent background (cutout / alpha PNG, no background clutter).";
  if (exportRatio !== "original") promptText += ` Compose cleanly for ${exportRatio} aspect ratio.`;

  const match = baseDataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return;

  btn.disabled = true;
  aiErr.hidden = true;
  aiStatus.hidden = false;
  aiStatus.textContent = t("ai_loading");

  try {
    const imgCfg = { imageSize: resChoice };
    if (exportRatio !== "original") imgCfg.aspectRatio = exportRatio;

    let out = await callGemini(apiKey, model, promptText, match[1], match[2], imgCfg);
    // Graceful fallback if API rejects optional imageConfig fields (HTTP 400)
    if (!out.ok && out.status === 400) {
      aiStatus.textContent = t("ai_loading_fb");
      out = await callGemini(apiKey, model, promptText, match[1], match[2], null);
    }
    if (!out.ok) {
      throw new Error(friendlyApiError(out.status, out.data?.error?.message));
    }

    const parts = out.data?.candidates?.[0]?.content?.parts || [];
    const imgPart = parts.find(p => p?.inlineData?.data || p?.inline_data?.data);
    if (!imgPart) throw new Error(t("ai_no_img"));
    const inline = imgPart.inlineData || imgPart.inline_data;
    const outMime = inline.mimeType || inline.mime_type || "image/png";
    const resultUrl = `data:${outMime};base64,${inline.data}`;

    aiResultUrl = resultUrl;
    aiHistory = [{ url: resultUrl, preset: activePreset, at: Date.now() }, ...aiHistory].slice(0, 4);
    updatePreview();
    renderHistory();
    aiStatus.textContent = t("ai_done");
    toast(t("ai_done"));
  } catch (err) {
    aiStatus.hidden = true;
    aiErr.hidden = false;
    const msg = err?.name === "TypeError" ? t("err_cors") : (err?.message || String(err));
    aiErr.textContent = msg;
  } finally {
    btn.disabled = false;
  }
};

// Init
aiPrompt.value = PRESETS[activePreset].prompt;
applyLang(lang);
setSplit(50);
loadSamplePhoto();


/* ---------- Supabase Auth (Google OAuth + Email) & Paddle Billing v2 ---------- */
const FT_SB_URL = "https://accdkjxfjnasmsoixzeq.supabase.co";
const FT_SB_KEY = "sb_publishable_xN1n4oJIUsh6VFIT5C6F0Q_IlSm9-5J";
const ftSupabase = (window.supabase && window.supabase.createClient)
  ? window.supabase.createClient(FT_SB_URL, FT_SB_KEY)
  : null;

const FT_BILLING = {
  paddleClientToken: "live_c64b7b39d6c66087c0410aa1fad",
  paddleEnvironment: "production",
  paddlePrices: {
    Pro: "pri_01mapjb5726nj07hjx0j9mt0rx", // 공유 Pro 플랜 ($9.99/mo)
    Credits: "" // 일회성 크레딧 팩 가격 ID 생성 후 입력 (예: pri_...)
  }
};
let ftPaddleInit = false;
let ftUser = null;
let ftProfile = null;

const ftAuthModal = document.getElementById("ft-auth-modal");
const ftPriceModal = document.getElementById("ft-price-modal");
const ftAuthBtn = document.getElementById("btn-ft-auth");
const ftAuthStatus = document.getElementById("ft-auth-status");
const ftAuthErr = document.getElementById("ft-auth-err");

function ftShowAuthErr(msg) {
  if (!ftAuthErr) return;
  ftAuthErr.textContent = msg;
  ftAuthErr.hidden = false;
}

function ftRefreshAuthUI() {
  const en = lang === "en";
  if (ftAuthBtn) ftAuthBtn.textContent = ftUser ? (en ? "Sign out" : "로그아웃") : (en ? "Sign in" : "로그인");
  const pBtn = document.getElementById("btn-ft-pricing");
  if (pBtn) pBtn.textContent = en ? "Pricing" : "요금제";
  if (ftAuthStatus) {
    if (ftUser) {
      const plan = ftProfile?.plan ? String(ftProfile.plan).toUpperCase() : "FREE";
      ftAuthStatus.textContent = `${ftUser.email} · ${plan}`;
      ftAuthStatus.hidden = false;
    } else {
      ftAuthStatus.hidden = true;
    }
  }
  const map = en ? {
    "ft-auth-title": "Sign in to FlashTone Studio",
    "ft-auth-desc": "Sign in to sync your plan and AI credits. Free instant adjustments work without an account.",
    "ft-google-label": "Continue with Google",
    "ft-divider-label": "Or sign in with email",
    "ft-email-lbl": "Email",
    "ft-pw-lbl": "Password",
    "btn-ft-signup": "Sign up",
    "btn-ft-signin": "Sign in",
    "ft-price-title": "FlashTone Studio Pricing",
    "ft-price-desc": "Secure global checkout powered by Paddle.",
    "ft-plan-free-d": "Instant adjust · 4 presets · BYOK AI",
    "ft-plan-pro-d": "50 AI credits/mo · Includes ClipHook Pro",
    "ft-plan-cred-d": "One-time 30 AI image credits",
    "btn-ft-buy-pro": "Subscribe with Paddle",
    "btn-ft-buy-cred": FT_BILLING.paddlePrices.Credits ? "Buy Credit Pack" : "Coming Soon"
  } : {
    "ft-auth-title": "FlashTone Studio 로그인",
    "ft-auth-desc": "로그인하면 플랜 상태와 AI 크레딧이 계정에 연동됩니다. 무료 즉시 보정은 로그인 없이 쓸 수 있어요.",
    "ft-google-label": "Google로 계속하기",
    "ft-divider-label": "또는 이메일로 로그인",
    "ft-email-lbl": "이메일",
    "ft-pw-lbl": "비밀번호",
    "btn-ft-signup": "회원가입",
    "btn-ft-signin": "로그인",
    "ft-price-title": "FlashTone Studio 요금제",
    "ft-price-desc": "Paddle 글로벌 결제로 안전하게 구독하거나 크레딧 팩을 충전할 수 있습니다.",
    "ft-plan-free-d": "즉시 톤 보정 · 프리셋 4종 · BYOK AI",
    "ft-plan-pro-d": "월 50 AI 변환 크레딧 · ClipHook Pro 연동",
    "ft-plan-cred-d": "일회성 30장 AI 변환 크레딧",
    "btn-ft-buy-pro": "Paddle로 구독하기",
    "btn-ft-buy-cred": FT_BILLING.paddlePrices.Credits ? "크레딧 팩 구매" : "준비 중"
  };
  for (const [id, text] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
}

async function ftHandleUser(user) {
  ftUser = user;
  ftProfile = null;
  if (user && ftSupabase) {
    try {
      const { data } = await ftSupabase.from("profiles").select("plan, ai_credits").eq("id", user.id).single();
      if (data) ftProfile = data;
    } catch {}
    if (ftAuthModal && !ftAuthModal.hidden) ftAuthModal.hidden = true;
  }
  ftRefreshAuthUI();
}

ftAuthBtn?.addEventListener("click", async () => {
  if (ftUser && ftSupabase) {
    await ftSupabase.auth.signOut();
    toast(lang === "en" ? "Signed out." : "로그아웃했습니다.");
    return;
  }
  if (ftAuthErr) ftAuthErr.hidden = true;
  if (ftAuthModal) ftAuthModal.hidden = false;
});
document.getElementById("btn-close-ft-auth")?.addEventListener("click", () => { if (ftAuthModal) ftAuthModal.hidden = true; });
ftAuthModal?.addEventListener("click", (e) => { if (e.target === ftAuthModal) ftAuthModal.hidden = true; });

document.getElementById("btn-ft-pricing")?.addEventListener("click", () => { if (ftPriceModal) ftPriceModal.hidden = false; });
document.getElementById("btn-close-ft-price")?.addEventListener("click", () => { if (ftPriceModal) ftPriceModal.hidden = true; });
ftPriceModal?.addEventListener("click", (e) => { if (e.target === ftPriceModal) ftPriceModal.hidden = true; });

document.getElementById("btn-ft-google")?.addEventListener("click", async () => {
  if (!ftSupabase) return ftShowAuthErr(lang === "en" ? "Supabase client not ready." : "Supabase 연결이 준비되지 않았습니다.");
  const btn = document.getElementById("btn-ft-google");
  if (ftAuthErr) ftAuthErr.hidden = true;
  if (btn) btn.disabled = true;
  try {
    const { error } = await ftSupabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: "https://jake4176.github.io/flashtone/" }
    });
    if (error) throw error;
  } catch (e) {
    ftShowAuthErr(e.message || "Google sign-in failed.");
    if (btn) btn.disabled = false;
  }
});

async function ftEmailAuth(mode) {
  if (!ftSupabase) return;
  const email = document.getElementById("ft-auth-email")?.value.trim() || "";
  const password = document.getElementById("ft-auth-password")?.value || "";
  if (!email || password.length < 6) {
    return ftShowAuthErr(lang === "en" ? "Enter a valid email and 6+ character password." : "이메일과 6자 이상 비밀번호를 입력해 주세요.");
  }
  if (ftAuthErr) ftAuthErr.hidden = true;
  try {
    if (mode === "signup") {
      const { data, error } = await ftSupabase.auth.signUp({ email, password });
      if (error) throw error;
      if (data?.session) {
        ftAuthModal.hidden = true;
        toast(lang === "en" ? "Signed up and logged in!" : "회원가입 및 로그인 완료!");
      } else {
        ftShowAuthErr(lang === "en" ? "Check your email to confirm your account." : "이메일 인증 링크를 확인해 주세요.");
      }
    } else {
      const { error } = await ftSupabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      ftAuthModal.hidden = true;
      toast(lang === "en" ? "Logged in!" : "로그인했습니다!");
    }
  } catch (e) {
    ftShowAuthErr(e.message || "Authentication failed.");
  }
}
document.getElementById("btn-ft-signup")?.addEventListener("click", () => ftEmailAuth("signup"));
document.getElementById("btn-ft-signin")?.addEventListener("click", () => ftEmailAuth("signin"));

function openFtPaddle(tier) {
  const priceId = FT_BILLING.paddlePrices[tier];
  if (!priceId) {
    toast(lang === "en" ? "Credit pack checkout coming soon!" : "크레딧 팩 결제는 곧 오픈됩니다!");
    return;
  }
  if (!window.Paddle || !window.Paddle.Checkout) {
    toast(lang === "en" ? "Paddle checkout failed to load." : "Paddle 결제 모듈을 불러오지 못했습니다.");
    return;
  }
  if (!ftUser) {
    if (ftPriceModal) ftPriceModal.hidden = true;
    if (ftAuthModal) ftAuthModal.hidden = false;
    toast(lang === "en" ? "Please sign in first to link your subscription." : "구독 연동을 위해 먼저 로그인해 주세요.");
    return;
  }
  if (!ftPaddleInit) {
    if (FT_BILLING.paddleEnvironment === "sandbox" && window.Paddle.Environment) {
      window.Paddle.Environment.set("sandbox");
    }
    window.Paddle.Initialize({ token: FT_BILLING.paddleClientToken });
    ftPaddleInit = true;
  }
  window.Paddle.Checkout.open({
    items: [{ priceId, quantity: 1 }],
    customer: ftUser.email ? { email: ftUser.email } : undefined,
    customData: { user_id: ftUser.id, plan: tier === "Pro" ? "pro" : "credits" }
  });
}
document.querySelectorAll("[data-ft-checkout]").forEach(btn => {
  btn.addEventListener("click", () => openFtPaddle(btn.dataset.ftCheckout));
});
document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setTimeout(ftRefreshAuthUI, 0)));

ftRefreshAuthUI();
if (ftSupabase) {
  ftSupabase.auth.getSession().then(({ data }) => ftHandleUser(data?.session?.user || null)).catch(() => ftRefreshAuthUI());
  ftSupabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user || null;
    ftHandleUser(user);
    if (user && ftAuthModal && (event === "SIGNED_IN" || !ftAuthModal.hidden)) ftAuthModal.hidden = true;
  });
}


/* ---------- CatalogPack 4-Asset E-commerce Kit ---------- */
let ftMode = "relight";
const wsEl = document.querySelector(".workspace");
const catView = document.getElementById("catalog-view");

function drawCoverImage(ctx, im, w, h, filterStr, tintColor) {
  const ir = im.naturalWidth / im.naturalHeight;
  const cr = w / h;
  let sx = 0, sy = 0, sw = im.naturalWidth, sh = im.naturalHeight;
  if (ir > cr) { sw = im.naturalHeight * cr; sx = (im.naturalWidth - sw) / 2; }
  else { sh = im.naturalWidth / cr; sy = (im.naturalHeight - sh) / 2; }
  ctx.save();
  ctx.filter = filterStr || "none";
  ctx.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
  ctx.restore();
  if (tintColor) {
    ctx.save();
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = tintColor;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

async function renderCatalogPack() {
  const src = aiResultUrl || baseDataUrl;
  if (!src) return;
  const im = await new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  }).catch(() => null);
  if (!im) return;

  const prodName = (document.getElementById("cat-name")?.value || "").trim() || "Product Name";
  const prodPrice = (document.getElementById("cat-price")?.value || "").trim() || "";
  const prodBadge = (document.getElementById("cat-badge")?.value || "").trim() || "";

  // 1. 1:1 Clean Studio Cut
  const cvClean = document.getElementById("cv-clean");
  if (cvClean) {
    const g = cvClean.getContext("2d");
    drawCoverImage(g, im, cvClean.width, cvClean.height, "brightness(1.18) contrast(1.16) saturate(1.08)");
  }

  // 2. 1:1 Warm Lifestyle
  const cvWarm = document.getElementById("cv-warm");
  if (cvWarm) {
    const g = cvWarm.getContext("2d");
    drawCoverImage(g, im, cvWarm.width, cvWarm.height, "brightness(1.06) contrast(1.12) saturate(1.18) sepia(0.22)", "rgba(255,178,92,0.28)");
  }

  // 3. 4:5 Promo Poster
  const cvPoster = document.getElementById("cv-poster");
  if (cvPoster) {
    const W = cvPoster.width, H = cvPoster.height;
    const g = cvPoster.getContext("2d");
    drawCoverImage(g, im, W, H, "brightness(1.04) contrast(1.2) saturate(1.12)");
    const grad = g.createLinearGradient(0, H * 0.45, 0, H);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(8,9,12,0.88)");
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    if (prodBadge) {
      g.font = "800 18px Pretendard, system-ui, sans-serif";
      const bw = g.measureText(prodBadge).width + 32;
      g.fillStyle = "#f5c451";
      g.beginPath(); g.roundRect(28, 28, bw, 38, 999); g.fill();
      g.fillStyle = "#09090b";
      g.textAlign = "left"; g.textBaseline = "middle";
      g.fillText(prodBadge, 44, 48);
    }
    g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillStyle = "#ffffff";
    g.font = "800 36px Pretendard, system-ui, sans-serif";
    g.fillText(prodName.slice(0, 18), 32, H - 78);
    if (prodPrice) {
      g.fillStyle = "#f5c451";
      g.font = "900 34px Pretendard, system-ui, sans-serif";
      g.fillText(prodPrice, 32, H - 34);
    }
  }

  // 4. 9:16 Short Cover
  const cvShort = document.getElementById("cv-short");
  if (cvShort) {
    const W = cvShort.width, H = cvShort.height;
    const g = cvShort.getContext("2d");
    drawCoverImage(g, im, W, H, "brightness(1.0) contrast(1.22) saturate(1.16)");
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "rgba(8,9,12,0.65)");
    grad.addColorStop(0.38, "rgba(8,9,12,0.12)");
    grad.addColorStop(0.7, "rgba(8,9,12,0.22)");
    grad.addColorStop(1, "rgba(8,9,12,0.85)");
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    if (prodBadge) {
      g.fillStyle = "#f5c451";
      g.font = "800 18px Pretendard, system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText(prodBadge, W / 2, 108);
    }
    g.fillStyle = "#ffffff";
    g.font = "900 34px Pretendard, system-ui, sans-serif";
    g.textAlign = "center";
    g.fillText(prodName.slice(0, 14), W / 2, 158);
    if (prodPrice) {
      g.fillStyle = "#f5c451";
      g.font = "800 28px Pretendard, system-ui, sans-serif";
      g.fillText(prodPrice, W / 2, H - 96);
    }
    g.fillStyle = "rgba(255,255,255,0.72)";
    g.font = "600 14px Pretendard, system-ui, sans-serif";
    g.fillText("FlashTone Studio", W / 2, H - 46);
  }
}

function downloadCanvasPng(canvasId, filename) {
  const cv = document.getElementById(canvasId);
  if (!cv) return;
  const a = document.createElement("a");
  a.href = cv.toDataURL("image/png");
  a.download = filename;
  a.click();
}

function setFtMode(mode) {
  ftMode = mode === "catalog" ? "catalog" : "relight";
  document.querySelectorAll("[data-ft-mode]").forEach(b => b.classList.toggle("active", b.dataset.ftMode === ftMode));
  if (wsEl) wsEl.hidden = ftMode === "catalog";
  if (catView) catView.hidden = ftMode !== "catalog";
  if (ftMode === "catalog") renderCatalogPack();
}

function ftRefreshCatalogLang() {
  const en = lang === "en";
  const m = en ? {
    "mode-relight": "Relight",
    "mode-catalog": "CatalogPack (4)",
    "cat-title": "CatalogPack — 4 Seller Assets from 1 Photo",
    "cat-desc": "Turn your photo into a 1:1 clean shot, 1:1 warm lifestyle cut, 4:5 promo poster, and 9:16 Short cover.",
    "btn-cat-dl-all": "Download All 4 (PNG)",
    "link-cat-bizkit": "BizKit All Margins ↗",
    "link-cat-cliphook": "ClipHook Reels ↗",
    "cat-lbl-name": "Product Name / Copy",
    "cat-lbl-price": "Price",
    "cat-lbl-badge": "Promo Badge",
    "cat-c1": "1:1 Clean Cut",
    "cat-c2": "1:1 Warm Lifestyle",
    "cat-c3": "4:5 Promo Poster",
    "cat-c4": "9:16 Short Cover",
    "btn-dl-clean": "Save PNG",
    "btn-dl-warm": "Save PNG",
    "btn-dl-poster": "Save PNG",
    "btn-dl-short": "Save PNG"
  } : {
    "mode-relight": "조명 보정",
    "mode-catalog": "CatalogPack 4종",
    "cat-title": "CatalogPack — 사진 1장으로 쇼핑몰 4종 세트",
    "cat-desc": "현재 올린 사진(또는 샘플)으로 1:1 대표컷 · 웜 라이프스타일 · 4:5 할인 포스터 · 9:16 쇼츠 커버를 한 번에 생성합니다.",
    "btn-cat-dl-all": "4종 전체 저장 (PNG)",
    "link-cat-bizkit": "BizKit All 마진 계산 ↗",
    "link-cat-cliphook": "ClipHook 릴스 제작 ↗",
    "cat-lbl-name": "상품명 / 카피",
    "cat-lbl-price": "가격",
    "cat-lbl-badge": "할인·포인트 배지",
    "cat-c1": "1:1 대표 클린컷",
    "cat-c2": "1:1 웜 라이프스타일",
    "cat-c3": "4:5 할인 포스터",
    "cat-c4": "9:16 쇼츠 커버",
    "btn-dl-clean": "저장 (PNG)",
    "btn-dl-warm": "저장 (PNG)",
    "btn-dl-poster": "저장 (PNG)",
    "btn-dl-short": "저장 (PNG)"
  };
  for (const [id, text] of Object.entries(m)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
}

document.querySelectorAll("[data-ft-mode]").forEach(btn => {
  btn.addEventListener("click", () => setFtMode(btn.dataset.ftMode));
});
["cat-name", "cat-price", "cat-badge"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", () => {
    if (ftMode === "catalog") renderCatalogPack();
  });
});
document.querySelectorAll("[data-cat-dl]").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.catDl;
    const map = { clean: "cv-clean", warm: "cv-warm", poster: "cv-poster", short: "cv-short" };
    downloadCanvasPng(map[key], `catalogpack-${key}.png`);
    toast(lang === "en" ? "Saved PNG!" : "PNG를 저장했어요!");
  });
});
document.getElementById("btn-cat-dl-all")?.addEventListener("click", () => {
  [["cv-clean", "catalogpack-1x1-clean.png"], ["cv-warm", "catalogpack-1x1-warm.png"], ["cv-poster", "catalogpack-4x5-poster.png"], ["cv-short", "catalogpack-9x16-short.png"]]
    .forEach(([id, fn], i) => setTimeout(() => downloadCanvasPng(id, fn), i * 250));
  toast(lang === "en" ? "Downloading all 4 PNGs!" : "4종 PNG를 차례로 저장하고 있어요!");
});
document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setTimeout(ftRefreshCatalogLang, 0)));
ftRefreshCatalogLang();
