const I18N = {
  zh: {
    navValkyries: "女武神",
    navGallery: "視覺畫廊",
    navCocreate: "互動許願",
    navCompliance: "隱私與條款",
    heroKicker: "ARCADE BULLET-HELL SHOOTER",
    heroTitlePart1: "蒼穹",
    heroTitlePart2: "之翼",
    heroTagline: "極速街機彈幕 × 女武神空戰 × 玩家互動共創",
    comingSoon: "COMING SOON · MOBILE & WEB",
    exploreCta: "探索女武神 ↓",
    pauseMotion: "暫停動態",
    playMotion: "播放動態",
    rosterTitle: "女武神與專屬戰機",
    tapZoom: "點擊放大",
    galleryTitle: "精選視覺畫廊",
    wishTitle: "互動式許願 · 由你決定下一位女武神",
    wishLead: "在遊戲內直接許願票選下一位實裝女武神與全新關卡主題，與開發團隊共同打造蒼穹艦隊。",
    rinTag: "緋櫻變形機甲",
    serenaTag: "極光稜鏡浮游",
    lilithTag: "暗紫哥德聖柩",
    ratingTitle: "建議分級：輔12級（12+ / IARC 12+ / ESRB Teen）",
    ratingDesc: "含輕微科幻戰鬥特效與動漫風格服裝，無寫實暴力或裸露內容。部分版本含選用內購或廣告。",
    linkPrivacy: "隱私權政策 Privacy Policy",
    linkTerms: "服務條款 Terms of Service",
    linkSupport: "支援與資料刪除 Support"
  },
  en: {
    navValkyries: "Valkyries",
    navGallery: "Gallery",
    navCocreate: "Co-Create",
    navCompliance: "Privacy & Terms",
    heroKicker: "ARCADE BULLET-HELL SHOOTER",
    heroTitlePart1: "AERO ",
    heroTitlePart2: "VALKYRIE",
    heroTagline: "High-Speed Arcade Shmup × Valkyrie Aces × Player Co-Creation",
    comingSoon: "COMING SOON · MOBILE & WEB",
    exploreCta: "Meet the Valkyries ↓",
    pauseMotion: "Pause Motion",
    playMotion: "Play Motion",
    rosterTitle: "Valkyries & Signature Fighters",
    tapZoom: "Tap to zoom",
    galleryTitle: "Featured Visual Gallery",
    wishTitle: "Interactive Wish · Vote the Next Valkyrie",
    wishLead: "Wish and vote directly in-game for upcoming Valkyries and future stages alongside the development team.",
    rinTag: "Sakura Transform Mecha",
    serenaTag: "Aurora Prism Funnels",
    lilithTag: "Gothic Reliquary Pods",
    ratingTitle: "Recommended Rating: 12+ / IARC 12+ / ESRB Teen",
    ratingDesc: "Mild fantasy sci-fi combat and stylized anime attire. No nudity or graphic violence. Optional in-app purchases or ads in select editions.",
    linkPrivacy: "Privacy Policy",
    linkTerms: "Terms of Service",
    linkSupport: "Support & Data Deletion"
  },
  ja: {
    navValkyries: "ヴァルキリー",
    navGallery: "ギャラリー",
    navCocreate: "共創リクエスト",
    navCompliance: "規約・プライバシー",
    heroKicker: "ARCADE BULLET-HELL SHOOTER",
    heroTitlePart1: "蒼穹",
    heroTitlePart2: "の翼",
    heroTagline: "高速アーケード弾幕 × 美少女ヴァルキリー × プレイヤー共創",
    comingSoon: "COMING SOON · MOBILE & WEB",
    exploreCta: "ヴァルキリーを見る ↓",
    pauseMotion: "動画を一時停止",
    playMotion: "動画を再生",
    rosterTitle: "ヴァルキリー＆専用機体",
    tapZoom: "タップで拡大",
    galleryTitle: "ビジュアルギャラリー",
    wishTitle: "インタラクティブ投票 · 次期ヴァルキリーを選ぼう",
    wishLead: "ゲーム内から次期実装ヴァルキリーや新ステージを直接リクエスト＆投票できます。",
    rinTag: "緋桜可変メック",
    serenaTag: "オーロラ・プリズム",
    lilithTag: "ゴシック聖柩ビット",
    ratingTitle: "推奨レーティング：12+（IARC 12+ / Teen）",
    ratingDesc: "軽微なSFバトル表現とアニメ調衣装を含みます。過度な暴力や露出はありません。一部版に任意課金・広告を含みます。",
    linkPrivacy: "プライバシーポリシー",
    linkTerms: "利用規約",
    linkSupport: "サポート・データ削除"
  }
};

const VALKYRIES = [
  {
    id: "hirin",
    accent: "#ff5a4e",
    pilotImg: "assets/img/pilot-hayate.webp",
    fighterImg: "assets/img/fighter-hayate.png",
    chibiVideo: "assets/video/chibi-hirin.mp4",
    name: { zh: "緋凜", en: "HIRIN", ja: "緋凛" },
    en: "HIRIN",
    fighter: { zh: "疾風 HAYATE", en: "HAYATE", ja: "疾風 HAYATE" },
    role: { zh: "高速突擊型", en: "High-Speed Assault", ja: "高速突撃型" },
    quote: {
      zh: "「速度就是我的答案，火神砲全開！」",
      en: "\"Speed is my answer—Vulcans at full blast!\"",
      ja: "「スピードこそが答え！バルカン全開！」"
    },
    ult: { zh: "紅蓮・音速幻影斬", en: "Crimson Sonic Mirage", ja: "紅蓮・音速ファントム斬" }
  },
  {
    id: "reina",
    accent: "#4d88ff",
    pilotImg: "assets/img/pilot-raiden.webp",
    fighterImg: "assets/img/fighter-raiden.png",
    chibiVideo: "assets/video/chibi-reina.mp4",
    name: { zh: "雷娜", en: "REINA", ja: "レイナ" },
    en: "REINA",
    fighter: { zh: "雷霆 RAIDEN", en: "RAIDEN", ja: "雷霆 RAIDEN" },
    role: { zh: "重砲壓制型", en: "Heavy Gunner", ja: "重砲制圧型" },
    quote: {
      zh: "「火力覆蓋開始。目標，沉默吧。」",
      en: "\"Firepower coverage active. Targets, fall silent.\"",
      ja: "「火力制圧開始。目標、沈黙せよ。」"
    },
    ult: { zh: "天罰・軌道電漿巨砲", en: "Orbital Plasma Buster", ja: "天罰・軌道プラズマ巨砲" }
  },
  {
    id: "tsukuyomi",
    accent: "#39c2ff",
    pilotImg: "assets/img/pilot-sougetsu.webp",
    fighterImg: "assets/img/fighter-sougetsu.png",
    chibiVideo: "assets/video/chibi-tsukuyomi.mp4",
    name: { zh: "月詠", en: "TSUKUYOMI", ja: "月詠" },
    en: "TSUKUYOMI",
    fighter: { zh: "蒼月 SOUGETSU", en: "SOUGETSU", ja: "蒼月 SOUGETSU" },
    role: { zh: "全能均衡型", en: "Balanced Allrounder", ja: "万能均衡型" },
    quote: {
      zh: "「月光之下，敵人無處遁形。」",
      en: "\"Under the moonlight, no enemy can hide.\"",
      ja: "「月光の下に、敵の逃げ場はない。」"
    },
    ult: { zh: "蒼穹・十二新月亂舞", en: "Twelve Crescent Waltz", ja: "蒼穹・十二新月乱舞" }
  },
  {
    id: "sakurano",
    accent: "#ff7ab8",
    pilotImg: "assets/img/pilot-ouka.webp",
    fighterImg: "assets/img/fighter-ouka.png",
    chibiVideo: "assets/video/chibi-sakurano.mp4",
    name: { zh: "櫻乃", en: "SAKURANO", ja: "桜乃" },
    en: "SAKURANO",
    fighter: { zh: "櫻華 OUKA", en: "OUKA", ja: "桜華 OUKA" },
    role: { zh: "機甲僚機型", en: "Mecha BIT Support", ja: "メカBIT支援型" },
    quote: {
      zh: "「機器人夥伴們，跟著我一起衝！」",
      en: "\"Robot buddies, charge forward with me!\"",
      ja: "「ロボちゃんたち、一緒に突撃だよ！」"
    },
    ult: { zh: "滿開・千本櫻浮游結界", en: "Senbonzakura BIT Barrier", ja: "満開・千本桜BIT結界" }
  },
  {
    id: "mira",
    accent: "#a87dff",
    pilotImg: "assets/img/pilot-mira.webp",
    fighterImg: "assets/img/fighter-nightmoon.png",
    chibiVideo: "assets/video/chibi-mira.mp4",
    name: { zh: "蜜拉", en: "MIRA", ja: "ミラ" },
    en: "MIRA",
    fighter: { zh: "夜月 NIGHT MOON", en: "NIGHT MOON", ja: "夜月 NIGHT MOON" },
    role: { zh: "限定奇襲型", en: "Stealth Railgunner", ja: "限定強襲型" },
    quote: {
      zh: "「夜幕是我的舞台，獵物一個也別想逃。」",
      en: "\"The night is my stage—no prey escapes.\"",
      ja: "「夜空は私のステージ。獲物は逃がさないわ。」"
    },
    ult: { zh: "滿月・暗夜磁軌齊射", en: "Full Moon Railgun Salvo", ja: "満月・ナイトレール斉射" }
  }
];

let currentLang = "zh";
let activeIdx = 0;

const rosterTabs = document.getElementById("rosterTabs");
const stagePilotImg = document.getElementById("stagePilotImg");
const stageFighterImg = document.getElementById("stageFighterImg");
const stageChibiVideo = document.getElementById("stageChibiVideo");
const stageRole = document.getElementById("stageRole");
const stageName = document.getElementById("stageName");
const stageFighterName = document.getElementById("stageFighterName");
const stageQuote = document.getElementById("stageQuote");
const stageUlt = document.getElementById("stageUlt");
const stageArtBtn = document.getElementById("stageArtBtn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCap = document.getElementById("lightboxCap");
const heroVideo = document.getElementById("heroVideo");
const motionToggle = document.getElementById("motionToggle");

function renderTabs() {
  rosterTabs.innerHTML = "";
  VALKYRIES.forEach((v, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "roster-tab" + (idx === activeIdx ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(idx === activeIdx));
    btn.style.setProperty("--tab-accent", v.accent);
    btn.textContent = currentLang === "en" ? v.en : `${v.name[currentLang]} ${v.en}`;
    btn.addEventListener("click", () => {
      activeIdx = idx;
      renderTabs();
      renderStage();
    });
    rosterTabs.appendChild(btn);
  });
}

function renderStage() {
  const v = VALKYRIES[activeIdx];
  stagePilotImg.src = v.pilotImg;
  stagePilotImg.alt = v.en;
  stageFighterImg.src = v.fighterImg;
  stageFighterImg.alt = v.fighter.en;

  const srcEl = stageChibiVideo.querySelector("source");
  if (srcEl.getAttribute("src") !== v.chibiVideo) {
    srcEl.setAttribute("src", v.chibiVideo);
    stageChibiVideo.load();
    stageChibiVideo.play().catch(() => {});
  }

  stageRole.textContent = v.role[currentLang];
  stageRole.style.color = v.accent;
  stageName.innerHTML = currentLang === "en"
    ? `${v.en}`
    : `${v.name[currentLang]} <span>${v.en}</span>`;
  stageFighterName.textContent = v.fighter[currentLang];
  stageQuote.textContent = v.quote[currentLang];
  stageUlt.textContent = v.ult[currentLang];
  stageArtBtn.dataset.src = v.pilotImg;
  stageArtBtn.dataset.cap = `${v.name.zh} ${v.en} · ${v.fighter.zh}`;
}

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : "zh";
  document.documentElement.lang = currentLang === "zh" ? "zh-Hant" : currentLang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.lang === currentLang);
  });
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  updateMotionButtonLabel();
  renderTabs();
  renderStage();
}

function openLightbox(src, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = cap || "Artwork preview";
  lightboxCap.textContent = cap || "Aero Valkyrie";
  lightbox.showModal();
}

function updateMotionButtonLabel() {
  const dict = I18N[currentLang];
  const paused = heroVideo.paused;
  motionToggle.innerHTML = `${paused ? "▶" : "⏸"} <span>${paused ? dict.playMotion : dict.pauseMotion}</span>`;
  motionToggle.setAttribute("aria-label", paused ? dict.playMotion : dict.pauseMotion);
}

// Language buttons
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

// Lightbox triggers
stageArtBtn.addEventListener("click", () => {
  openLightbox(stageArtBtn.dataset.src, stageArtBtn.dataset.cap);
});

document.querySelectorAll(".gal-card, .wish-card").forEach((card) => {
  card.addEventListener("click", () => {
    openLightbox(card.dataset.src, card.dataset.cap);
  });
});

// Safari fallback for <dialog closedby="any"> light-dismiss (Modern Web Guidance)
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightbox.addEventListener("pointerdown", (e) => {
    pressedOutside = isOutside(e, lightbox);
  });
  lightbox.addEventListener("pointerup", (e) => {
    if (pressedOutside && isOutside(e, lightbox)) lightbox.close();
  });
}

// WCAG 2.2.2 Pause / Play control for ambient hero video
motionToggle.addEventListener("click", () => {
  if (heroVideo.paused) {
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
  updateMotionButtonLabel();
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.pause();
}

// Auto-detect initial language
const navLang = (navigator.language || "zh").toLowerCase();
if (navLang.startsWith("ja")) applyLang("ja");
else if (navLang.startsWith("zh")) applyLang("zh");
else applyLang("en");
