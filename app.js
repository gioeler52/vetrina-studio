/* ==========================================================================
   VETRIX — Configurazione Unica & Player Interattivo Showreel
   Modifica solo VETRIX_CONFIG qui sotto quando aggiungi email / IG / WhatsApp / Stripe.
   ========================================================================== */

const VETRIX_CONFIG = {
  brandName: "VETRIX",
  contactEmail: "ciao@vetrix.it",      // <-- Inserisci qui la tua email reale
  instagramHandle: "",                  // <-- Es. "vetrix.studio" (senza @)
  whatsappNumber: "",                   // <-- Es. "393331234567" (solo cifre)
  legalLine: "VETRIX Studio · Produzione video verticali ad alta conversione.",
  stripeLinks: {
    prova: "",
    start: "",
    pro: "",
    dominio: "",
    mensile: "",
  },
};

const PLANS = {
  prova: {
    id: "prova",
    title: "Prova · 1 Video",
    videos: 1,
    price: 50,
    saving: 30,
    sub: "1 video Full HD · €50 / video (100% scalabile)",
    eta: "Consegna garantita: entro 48 ore",
    includesTv: false,
    hasBonuses: false,
  },
  start: {
    id: "start",
    title: "Start · 3 Video",
    videos: 3,
    price: 139,
    saving: 11,
    sub: "3 video Full HD · €46,30 / video",
    eta: "Consegna garantita: entro 72 ore",
    includesTv: false,
    hasBonuses: false,
  },
  pro: {
    id: "pro",
    title: "Pro · 5 Video",
    videos: 5,
    price: 245,
    saving: 0,
    sub: "5 video Full HD · €49 / video + 16:9 TV",
    eta: "Consegna: 3–4 giorni lavorativi",
    includesTv: true,
    hasBonuses: false,
  },
  dominio: {
    id: "dominio",
    title: "Dominio · 10 Video",
    videos: 10,
    price: 400,
    saving: 100,
    sub: "10 video Full HD · €40 / video + 4 Bonus inclusi",
    eta: "Consegna prioritaria: 4 giorni lavorativi",
    includesTv: true,
    hasBonuses: true,
  },
  mensile: {
    id: "mensile",
    title: "Continuità · 8 Video/Mese",
    videos: 8,
    price: 340,
    saving: 60,
    sub: "8 video nuovi/mese · €42,50 / video · Zero vincoli",
    eta: "Consegna: 2 video ogni settimana",
    includesTv: true,
    hasBonuses: true,
  },
};

/* Quando hai i tuoi veri MP4 (da Seedance/Synthesia), aggiungi videoSrc: "assets/tuo-video.mp4" */
const REELS = [
  {
    id: "dentista",
    badge: "PIÙ RICHIESTO",
    duration: "00:36",
    sector: "Studio Dentistico",
    location: "VIA FRATELLI RECCHI 7 · COMO",
    title: "Presentazione + Dove Siamo",
    image: "assets/preview-dentista.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:04", text: "“Cerchi uno studio dentistico a Como con tempi chiari e prima visita senza fretta? Siamo in Via Fratelli Recchi 7.”" },
      { tc: "00:17", text: "“Dall’igiene orale agli allineatori trasparenti, ogni percorso parte da una valutazione chiara fin dal primo minuto.”" },
      { tc: "00:29", text: "“Scrivici su WhatsApp per bloccare l’orario di questa settimana. Ti aspettiamo in Via Fratelli Recchi 7.”" },
    ],
  },
  {
    id: "estetica",
    badge: "ALTA CONVERSIONE",
    duration: "00:32",
    sector: "Centro Estetico / Benessere",
    location: "VIA BORSIERI 15 · COMO",
    title: "Trattamento Viso & Skincare",
    image: "assets/preview-estetica.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:03", text: "“Se a Como cerchi un centro estetico dove esci davvero rigenerata già dalla prima seduta, salva questo video.”" },
      { tc: "00:15", text: "“In Via Borsieri 15 trovi percorsi viso e corpo studiati sulla tua pelle, zero trattamenti standard.”" },
      { tc: "00:26", text: "“Questa settimana abbiamo ancora 4 posti liberi: scrivici in DM per prenotare il tuo.”" },
    ],
  },
  {
    id: "parrucchiere",
    badge: "REELS & TIKTOK",
    duration: "00:30",
    sector: "Parrucchiere / Barber",
    location: "VIA AUGUADRI 10 · COMO",
    title: "Promo Infrasettimanale Salone",
    image: "assets/preview-parrucchiere.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:03", text: "“Voglia di nuova luce ai capelli senza stravolgere il tuo stile? Passa a trovarci in Via Auguadri 10.”" },
      { tc: "00:14", text: "“Dal martedì al giovedì dedichiamo consulenza colore e trattamento ricostruzione su misura.”" },
      { tc: "00:24", text: "“Scrivici su WhatsApp o Instagram per bloccare il tuo slot questa settimana.”" },
    ],
  },
  {
    id: "fisioterapia",
    badge: "9:16 + 16:9 TV",
    duration: "00:40",
    sector: "Fisioterapia / Osteopatia",
    location: "VIA CINQUE GIORNATE 72 · COMO",
    title: "Mal di Schiena & Valutazione",
    image: "assets/preview-fisioterapia.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:05", text: "“Cervicale bloccata a fine giornata o dolore lombare che torna ogni mese? Aspettare che passi non funziona.”" },
      { tc: "00:19", text: "“In Via Cinque Giornate 72 partiamo sempre da una valutazione precisa per risolvere la causa, non solo il sintomo.”" },
      { tc: "00:33", text: "“Controlla gli orari liberi di questa settimana e fissa la tua seduta in un messaggio.”" },
    ],
  },
  {
    id: "barber",
    badge: "PROMO LOCALE",
    duration: "00:28",
    sector: "Parrucchiere / Barber",
    location: "VIALE GIULIO CESARE 7 · COMO",
    title: "Taglio & Barba · Prenota Ora",
    image: "assets/preview-barber.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:03", text: "“Taglio pulito, sfumatura precisa e barba curata al millimetro nel cuore di Como.”" },
      { tc: "00:13", text: "“Ti aspettiamo in Viale Giulio Cesare 7 — zero attese infinite, prenoti il tuo orario in dieci secondi.”" },
      { tc: "00:22", text: "“Tocca il link in bio o scrivici ora per bloccare il posto prima del weekend.”" },
    ],
  },
  {
    id: "tatuatore",
    badge: "APERTURA AGENDA",
    duration: "00:34",
    sector: "Studio Tatuaggi / Piercing",
    location: "VIA ANZANI 39 · COMO",
    title: "Booking Aperto del Mese",
    image: "assets/preview-tatuatore.jpg",
    videoSrc: "",
    lines: [
      { tc: "00:04", text: "“Abbiamo appena aperto l’agenda del mese nel nostro studio di Via Anzani 39 a Como.”" },
      { tc: "00:16", text: "“Ogni progetto fine-line o custom parte da una consulenza dedicata su zona, proporzioni e massima igiene.”" },
      { tc: "00:27", text: "“Mandaci la tua idea e le dimensioni in DM per bloccare la data prima che chiuda il calendario.”" },
    ],
  },
];

(function initVetrix() {
  // 1. Apply config links
  document.querySelectorAll(".js-email-link").forEach((el) => {
    el.textContent = VETRIX_CONFIG.contactEmail;
    el.href = `mailto:${VETRIX_CONFIG.contactEmail}`;
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const legalEl = document.getElementById("legal-line");
  if (legalEl && VETRIX_CONFIG.legalLine) legalEl.textContent = VETRIX_CONFIG.legalLine;

  if (VETRIX_CONFIG.instagramHandle) {
    const igRow = document.getElementById("footer-ig-row");
    const igLink = document.getElementById("footer-ig-link");
    if (igRow && igLink) {
      igRow.hidden = false;
      igLink.textContent = `@${VETRIX_CONFIG.instagramHandle}`;
      igLink.href = `https://instagram.com/${VETRIX_CONFIG.instagramHandle}`;
    }
  }

  if (VETRIX_CONFIG.whatsappNumber) {
    const waRow = document.getElementById("footer-wa-row");
    const waLink = document.getElementById("footer-wa-link");
    if (waRow && waLink) {
      waRow.hidden = false;
      waLink.href = `https://wa.me/${VETRIX_CONFIG.whatsappNumber}`;
    }
  }

  // 2. Mobile drawer
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // 3. Render 6-Card Vertical Showreel Wall
  const wall = document.getElementById("reel-wall");
  REELS.forEach((reel, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reel-card";
    card.setAttribute("aria-label", `Apri anteprima video ${reel.sector} - ${reel.title}`);
    card.innerHTML = `
      <img src="${reel.image}" alt="${reel.sector}" class="reel-card-img" loading="${index < 3 ? "eager" : "lazy"}" />
      <div class="reel-card-scrim" aria-hidden="true"></div>
      <div class="reel-card-top">
        <span class="reel-badge-tag">${reel.badge}</span>
        <span class="reel-tc-chip">${reel.duration}</span>
      </div>
      <span class="reel-play-center" aria-hidden="true"></span>
      <div class="reel-card-bottom">
        <span class="reel-card-sector">${reel.sector}</span>
        <strong class="reel-card-title">${reel.title}</strong>
        <span class="reel-card-quote">${reel.lines[0].text}</span>
      </div>
    `;
    card.addEventListener("click", () => openPlayer(index));
    wall.appendChild(card);
  });

  document.getElementById("wall-prev").addEventListener("click", () => {
    wall.scrollBy({ left: -290, behavior: "smooth" });
  });
  document.getElementById("wall-next").addEventListener("click", () => {
    wall.scrollBy({ left: 290, behavior: "smooth" });
  });
  document.getElementById("hero-open-reel").addEventListener("click", () => openPlayer(0));

  // 4. Fullscreen Interactive Reels Modal Player
  const modal = document.getElementById("reel-modal");
  const playerImg = document.getElementById("player-img");
  const playerVideo = document.getElementById("player-video");
  const playerLoc = document.getElementById("player-loc");
  const playerSector = document.getElementById("player-sector");
  const playerTc = document.getElementById("player-tc");
  const playerCaption = document.getElementById("player-caption");
  const playerWave = document.getElementById("player-wave");
  const playerToggle = document.getElementById("player-toggle");
  const barFills = document.querySelectorAll("#player-bars i");

  let activeReelIdx = 0;
  let activeLineIdx = 0;
  let playing = true;
  let lineTimer = null;

  function updateBars() {
    barFills.forEach((bar, i) => {
      if (i < activeLineIdx) bar.style.width = "100%";
      else if (i === activeLineIdx) bar.style.width = "100%";
      else bar.style.width = "0%";
    });
  }

  function renderActiveLine() {
    const reel = REELS[activeReelIdx];
    const line = reel.lines[activeLineIdx];
    playerTc.textContent = `${line.tc} / ${reel.duration}`;
    playerCaption.textContent = line.text;
    updateBars();
  }

  function startPlaybackLoop() {
    if (lineTimer) window.clearInterval(lineTimer);
    playing = true;
    playerToggle.textContent = "Pausa";
    playerWave.classList.remove("is-paused");
    playerImg.classList.add("is-moving");

    lineTimer = window.setInterval(() => {
      const reel = REELS[activeReelIdx];
      activeLineIdx = (activeLineIdx + 1) % reel.lines.length;
      renderActiveLine();
    }, 3200);
  }

  function pausePlaybackLoop() {
    if (lineTimer) {
      window.clearInterval(lineTimer);
      lineTimer = null;
    }
    playing = false;
    playerToggle.textContent = "Riprendi";
    playerWave.classList.add("is-paused");
    playerImg.classList.remove("is-moving");
  }

  function loadReel(idx) {
    activeReelIdx = (idx + REELS.length) % REELS.length;
    activeLineIdx = 0;
    const reel = REELS[activeReelIdx];

    playerLoc.textContent = reel.location;
    playerSector.textContent = reel.sector;

    if (reel.videoSrc) {
      playerImg.hidden = true;
      playerVideo.hidden = false;
      playerVideo.src = reel.videoSrc;
      playerVideo.play().catch(() => {});
    } else {
      playerVideo.pause();
      playerVideo.hidden = true;
      playerImg.hidden = false;
      playerImg.src = reel.image;
      playerImg.alt = reel.sector;
    }

    renderActiveLine();
    startPlaybackLoop();
  }

  function openPlayer(idx) {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    loadReel(idx);
  }

  function closePlayer() {
    pausePlaybackLoop();
    playerVideo.pause();
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("player-close").addEventListener("click", closePlayer);
  document.getElementById("modal-backdrop").addEventListener("click", closePlayer);
  document.getElementById("player-prev").addEventListener("click", () => loadReel(activeReelIdx - 1));
  document.getElementById("player-next").addEventListener("click", () => loadReel(activeReelIdx + 1));
  playerToggle.addEventListener("click", () => {
    if (playing) pausePlaybackLoop();
    else startPlaybackLoop();
  });

  document.getElementById("player-order-btn").addEventListener("click", () => {
    const sector = REELS[activeReelIdx].sector;
    closePlayer();
    const sel = document.getElementById("f-sector");
    if (sel) sel.value = sector;
    document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.getElementById("f-name").focus(), 420);
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closePlayer();
    if (e.key === "ArrowRight") loadReel(activeReelIdx + 1);
    if (e.key === "ArrowLeft") loadReel(activeReelIdx - 1);
  });

  // 5. Order Configurator
  const radios = document.querySelectorAll('input[name="plan"]');
  const optExpress = document.getElementById("opt-express");
  const optTv = document.getElementById("opt-tv");
  const optTvNote = document.getElementById("opt-tv-note");
  const optTvPrice = document.getElementById("opt-tv-price");

  const sumTitle = document.getElementById("sum-title");
  const sumSub = document.getElementById("sum-sub");
  const sumBase = document.getElementById("sum-base");
  const sumExpressRow = document.getElementById("sum-express-row");
  const sumTvRow = document.getElementById("sum-tv-row");
  const sumSaveRow = document.getElementById("sum-save-row");
  const sumSave = document.getElementById("sum-save");
  const sumBonusRow = document.getElementById("sum-bonus-row");
  const sumEta = document.getElementById("sum-eta");
  const sumTotal = document.getElementById("sum-total");
  const btnStripe = document.getElementById("btn-stripe");

  function selectedPlan() {
    const checked = document.querySelector('input[name="plan"]:checked');
    return PLANS[checked ? checked.value : "dominio"];
  }

  function refreshSummary() {
    const plan = selectedPlan();
    const express = optExpress.checked;

    if (plan.includesTv) {
      optTv.checked = true;
      optTv.disabled = true;
      optTvPrice.textContent = "Incluso";
      optTvPrice.classList.add("addon-tag-free");
      optTvNote.textContent = "Già incluso gratis nel pacchetto selezionato.";
    } else {
      if (optTv.disabled) {
        optTv.disabled = false;
        optTv.checked = false;
      }
      optTvPrice.textContent = "+€15";
      optTvPrice.classList.remove("addon-tag-free");
      optTvNote.textContent = "Adattamento orizzontale per sito web o schermo in reception.";
    }

    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const expressCost = express ? 20 : 0;
    const total = plan.price + tvCost + expressCost;

    sumTitle.textContent = plan.title;
    sumSub.textContent = plan.sub;
    sumBase.textContent = `€${plan.price}`;
    sumExpressRow.hidden = !express;
    sumTvRow.hidden = tvCost === 0;
    sumBonusRow.hidden = !plan.hasBonuses;

    if (plan.saving > 0) {
      sumSaveRow.hidden = false;
      sumSave.textContent = `-€${plan.saving}`;
    } else {
      sumSaveRow.hidden = true;
    }

    sumEta.textContent = express ? "Consegna Express: entro 24 ore" : plan.eta;
    sumTotal.textContent = `€${total}`;

    const stripeUrl = VETRIX_CONFIG.stripeLinks[plan.id];
    if (stripeUrl && !express && tvCost === 0) {
      btnStripe.hidden = false;
      btnStripe.href = stripeUrl;
    } else {
      btnStripe.hidden = true;
    }
  }

  radios.forEach((r) => r.addEventListener("change", refreshSummary));
  optExpress.addEventListener("change", refreshSummary);
  optTv.addEventListener("change", refreshSummary);

  document.querySelectorAll(".js-choose-plan").forEach((btn) => {
    btn.addEventListener("click", () => {
      const radio = document.querySelector(`input[name="plan"][value="${btn.dataset.plan}"]`);
      if (radio) {
        radio.checked = true;
        refreshSummary();
      }
      document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => document.getElementById("f-name").focus(), 420);
    });
  });

  // Toast
  let toastTimer = null;
  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function validateForm() {
    for (const id of ["f-name", "f-address", "f-contact"]) {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.focus();
        showToast("Compila nome attività, indirizzo e recapito per inviare.");
        return false;
      }
    }
    return true;
  }

  function buildOrderMessage() {
    const plan = selectedPlan();
    const express = optExpress.checked;
    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const total = plan.price + (express ? 20 : 0) + tvCost;
    const name = document.getElementById("f-name").value.trim();
    const sector = document.getElementById("f-sector").value;
    const address = document.getElementById("f-address").value.trim();
    const contact = document.getElementById("f-contact").value.trim();
    const notes = document.getElementById("f-notes").value.trim() || "Da definire";

    return {
      subject: `Richiesta ${plan.title} — ${name}`,
      body: [
        `RICHIESTA VIDEO — ${VETRIX_CONFIG.brandName}`,
        `Pacchetto: ${plan.title} (€${plan.price})`,
        `Express 24h: ${express ? "Sì (+€20)" : "No"}`,
        `Formato 16:9 TV: ${plan.includesTv ? "Incluso" : tvCost ? "Sì (+€15)" : "No"}`,
        `TOTALE STIMATO: €${total}`,
        ``,
        `Attività: ${name}`,
        `Settore: ${sector}`,
        `Indirizzo: ${address}`,
        `Contatto: ${contact}`,
        `Note / servizi: ${notes}`,
      ].join("\n"),
    };
  }

  document.getElementById("btn-email").addEventListener("click", () => {
    if (!validateForm()) return;
    const { subject, body } = buildOrderMessage();
    window.location.href = `mailto:${encodeURIComponent(VETRIX_CONFIG.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(`Aperta bozza email verso ${VETRIX_CONFIG.contactEmail}`);
  });

  document.getElementById("btn-copy").addEventListener("click", async () => {
    if (!validateForm()) return;
    const { body } = buildOrderMessage();
    if (VETRIX_CONFIG.whatsappNumber) {
      window.open(`https://wa.me/${VETRIX_CONFIG.whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
      showToast("Aperto WhatsApp con il riepilogo.");
      return;
    }
    try {
      await navigator.clipboard.writeText(body);
      showToast("Riepilogo copiato! Incollalo su WhatsApp o Instagram DM.");
    } catch {
      showToast("Usa il tasto Email oppure copia i dati dal modulo.");
    }
  });

  // Hide mobile sticky bar when #ordina is visible
  const stickyBar = document.getElementById("mobile-sticky");
  const ordinaSec = document.getElementById("ordina");
  if ("IntersectionObserver" in window && stickyBar && ordinaSec) {
    const io = new IntersectionObserver(
      (entries) => {
        stickyBar.hidden = entries[0].isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(ordinaSec);
  }

  refreshSummary();
})();
