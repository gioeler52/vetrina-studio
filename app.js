/* ==========================================================================
   Vetrina Studio — Configurazione Unica & Interazioni
   Modifica solo SITE_CONFIG qui sotto dopo aver creato la tua email / Stripe.
   ========================================================================== */

const SITE_CONFIG = {
  brandName: "Vetrina Studio",
  contactEmail: "ciao@vetrinastudio.it", // <-- Sostituisci con la tua nuova email
  whatsappNumber: "", // <-- Es. "393331234567" (solo cifre con 39, lascia vuoto finché non lo attivi)
  legalLine: "Vetrina Studio · Produzione video digitali · Inserisci P.IVA e sede legale prima del lancio.",
  // Incolla qui i tuoi Stripe Payment Links (opzionale): i pulsanti "Paga subito" compariranno da soli.
  stripeLinks: {
    singolo: "",
    lancio: "",
    crescita: "",
    completo: "",
    mensile: "",
  },
};

const PLANS = {
  singolo: {
    id: "singolo",
    name: "Singolo",
    videos: 1,
    price: 50,
    unitLabel: "1 video Full HD · €50 / video",
    saving: 0,
    delivery: "Consegna: entro 48 ore",
    includesHorizontal: false,
  },
  lancio: {
    id: "lancio",
    name: "Lancio · 3 Video",
    videos: 3,
    price: 139,
    unitLabel: "3 video Full HD · €46,30 / video",
    saving: 11,
    delivery: "Consegna: entro 72 ore",
    includesHorizontal: false,
  },
  crescita: {
    id: "crescita",
    name: "Crescita · 5 Video",
    videos: 5,
    price: 245,
    unitLabel: "5 video Full HD · €49 / video",
    saving: 5,
    delivery: "Consegna: 3–4 giorni lavorativi",
    includesHorizontal: true,
  },
  completo: {
    id: "completo",
    name: "Pacchetto Completo",
    videos: 10,
    price: 400,
    unitLabel: "10 video Full HD · €40 / video",
    saving: 100,
    delivery: "Consegna: 4–5 giorni lavorativi",
    includesHorizontal: true,
  },
  mensile: {
    id: "mensile",
    name: "Formula Mensile",
    videos: 8,
    price: 340,
    unitLabel: "8 video / mese · €42,50 / video",
    saving: 60,
    delivery: "Consegna: 2 video ogni settimana",
    includesHorizontal: true,
  },
};

const REEL_EXAMPLES = {
  dentista: {
    image: "assets/preview-dentista.jpg",
    alt: "Anteprima video verticale per studio dentistico con due presentatrici",
    location: "VIA CAVOUR 7 · MILANO",
    duration: "00:38",
    speaker: "Coppia di presentatrici · Tono accogliente",
    format: "Reel 9:16 + Google Maps · 2 presentatrici",
    sectorValue: "Dentista",
    lines: [
      {
        tc: "00:04",
        text: "“Cerchi uno studio dentistico chiaro sui tempi e sui prezzi? Siamo in Via Cavour 7, a due minuti dalla metro.”",
      },
      {
        tc: "00:18",
        text: "“Dall'igiene orale agli allineatori trasparenti, ogni prima visita parte da una valutazione senza fretta.”",
      },
      {
        tc: "00:31",
        text: "“Scrivici su WhatsApp per bloccare l'orario di questa settimana. Ti aspettiamo in Via Cavour 7.”",
      },
    ],
  },
  fisioterapia: {
    image: "assets/preview-fisioterapia.jpg",
    alt: "Anteprima video verticale per studio di fisioterapia e osteopatia",
    location: "CORSO GARIBALDI 42 · TORINO",
    duration: "00:42",
    speaker: "Presentatore singolo · Tono chiaro e diretto",
    format: "Reel 9:16 + Monitor Sala d'Attesa 16:9",
    sectorValue: "Fisioterapista / Osteopata",
    lines: [
      {
        tc: "00:05",
        text: "“Schiena rigida a fine giornata o dolore cervicale che torna ogni mese? Non aspettare che si blocchi.”",
      },
      {
        tc: "00:20",
        text: "“In Corso Garibaldi 42 costruiamo percorsi mirati di fisioterapia e osteopatia, seduta dopo seduta.”",
      },
      {
        tc: "00:35",
        text: "“Prenota la valutazione iniziale dal link in bio o su WhatsApp: risposte in giornata.”",
      },
    ],
  },
  parrucchiere: {
    image: "assets/preview-parrucchiere.jpg",
    alt: "Anteprima video verticale per salone parrucchiere",
    location: "VIA BRERA 19 · MILANO",
    duration: "00:34",
    speaker: "Presentatrice · Tono caldo ed editoriale",
    format: "Reel 9:16 + Promo infrasettimanale",
    sectorValue: "Parrucchiere / Barber",
    lines: [
      {
        tc: "00:03",
        text: "“Voglia di cambiare luce ai capelli senza stravolgere il tuo stile? Passa a trovarci in Via Brera 19.”",
      },
      {
        tc: "00:16",
        text: "“Dal martedì al giovedì dedichiamo la consulenza colore e il trattamento ricostruzione su misura.”",
      },
      {
        tc: "00:28",
        text: "“Guarda gli orari liberi di questa settimana e prenota in un messaggio.”",
      },
    ],
  },
  tatuatore: {
    image: "assets/preview-tatuatore.jpg",
    alt: "Anteprima video verticale per studio tatuaggi fine-line",
    location: "VIA ZAMBONI 14 · BOLOGNA",
    duration: "00:36",
    speaker: "Presentatore · Tono essenziale e pulito",
    format: "Reel 9:16 · Apertura agenda mensile",
    sectorValue: "Tatuatore / Piercing",
    lines: [
      {
        tc: "00:04",
        text: "“Abbiamo aperto l'agenda del mese nello studio di Via Zamboni 14: progetti fine-line e disegni su misura.”",
      },
      {
        tc: "00:17",
        text: "“Ogni tatuaggio parte da una consulenza dedicata per studiare zona, proporzioni e guarigione.”",
      },
      {
        tc: "00:30",
        text: "“Inviaci l'idea e le dimensioni indicative in DM o su WhatsApp per fissare il tuo slot.”",
      },
    ],
  },
};

(function initVetrinaStudio() {
  // 1. Apply global contact config
  document.querySelectorAll(".js-contact-email").forEach((el) => {
    el.textContent = SITE_CONFIG.contactEmail;
    el.setAttribute("href", `mailto:${SITE_CONFIG.contactEmail}`);
  });

  const legalEl = document.getElementById("footer-legal-info");
  if (legalEl && SITE_CONFIG.legalLine) {
    legalEl.textContent = SITE_CONFIG.legalLine;
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (SITE_CONFIG.whatsappNumber) {
    const waRow = document.getElementById("footer-whatsapp-row");
    const waLink = document.getElementById("footer-whatsapp-link");
    if (waRow && waLink) {
      waRow.hidden = false;
      waLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
    }
  }

  // 2. Mobile menu drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 3. Interactive Reel Preview Storyboard
  let currentSectorKey = "dentista";
  let currentLineIdx = 0;
  let autoplayTimer = null;

  const reelImage = document.getElementById("reel-image");
  const reelLocation = document.getElementById("reel-location");
  const reelTimecode = document.getElementById("reel-timecode");
  const reelSpeaker = document.getElementById("reel-speaker");
  const reelCaption = document.getElementById("reel-caption");
  const reelProgressBar = document.getElementById("reel-progress-bar");
  const reelFormat = document.getElementById("reel-format");
  const reelPlayBtn = document.getElementById("reel-play-btn");
  const reelPlayLabel = document.getElementById("reel-play-label");
  const playIndicator = document.getElementById("play-indicator");
  const reelNextBtn = document.getElementById("reel-next-btn");
  const reelOrderLink = document.getElementById("reel-order-link");
  const sectorTabs = document.querySelectorAll(".sector-tab");

  function renderReelLine() {
    const data = REEL_EXAMPLES[currentSectorKey];
    const line = data.lines[currentLineIdx];
    reelTimecode.textContent = `${line.tc} / ${data.duration}`;
    reelCaption.textContent = line.text;
    const pct = ((currentLineIdx + 1) / data.lines.length) * 100;
    reelProgressBar.style.width = `${pct}%`;
  }

  function renderSector(sectorKey) {
    currentSectorKey = sectorKey;
    currentLineIdx = 0;
    const data = REEL_EXAMPLES[sectorKey];

    sectorTabs.forEach((tab) => {
      const active = tab.dataset.sector === sectorKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    reelImage.classList.add("is-switching");
    window.setTimeout(() => {
      reelImage.src = data.image;
      reelImage.alt = data.alt;
      reelImage.classList.remove("is-switching");
    }, 120);

    reelLocation.textContent = data.location;
    reelSpeaker.textContent = data.speaker;
    reelFormat.textContent = data.format;
    renderReelLine();
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    playIndicator.classList.remove("is-playing");
    reelPlayLabel.textContent = "Scorri script";
  }

  function toggleAutoplay() {
    if (autoplayTimer) {
      stopAutoplay();
      return;
    }
    playIndicator.classList.add("is-playing");
    reelPlayLabel.textContent = "In riproduzione";
    autoplayTimer = window.setInterval(() => {
      const data = REEL_EXAMPLES[currentSectorKey];
      currentLineIdx = (currentLineIdx + 1) % data.lines.length;
      renderReelLine();
    }, 3200);
  }

  sectorTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderSector(tab.dataset.sector);
    });
  });

  if (reelPlayBtn) {
    reelPlayBtn.addEventListener("click", toggleAutoplay);
  }

  if (reelNextBtn) {
    reelNextBtn.addEventListener("click", () => {
      const data = REEL_EXAMPLES[currentSectorKey];
      currentLineIdx = (currentLineIdx + 1) % data.lines.length;
      renderReelLine();
    });
  }

  if (reelOrderLink) {
    reelOrderLink.addEventListener("click", () => {
      const sectorSelect = document.getElementById("business-sector");
      if (sectorSelect) {
        sectorSelect.value = REEL_EXAMPLES[currentSectorKey].sectorValue;
      }
    });
  }

  renderReelLine();

  // 4. Order Configurator Logic
  const orderForm = document.getElementById("order-form");
  const planRadios = document.querySelectorAll('input[name="plan"]');
  const expressCheckbox = document.getElementById("addon-express");
  const horizontalCheckbox = document.getElementById("addon-horizontal");
  const horizontalNote = document.getElementById("addon-horizontal-note");
  const horizontalPrice = document.getElementById("addon-horizontal-price");

  const summaryPlanName = document.getElementById("summary-plan-name");
  const summaryPlanSub = document.getElementById("summary-plan-sub");
  const summaryBase = document.getElementById("summary-base");
  const summaryExpressLine = document.getElementById("summary-express-line");
  const summaryHorizLine = document.getElementById("summary-horiz-line");
  const summarySavingLine = document.getElementById("summary-saving-line");
  const summarySaving = document.getElementById("summary-saving");
  const summaryDelivery = document.getElementById("summary-delivery");
  const summaryTotalPrice = document.getElementById("summary-total-price");
  const stripePayBtn = document.getElementById("stripe-pay-btn");

  function getSelectedPlan() {
    const checked = document.querySelector('input[name="plan"]:checked');
    return PLANS[checked ? checked.value : "completo"];
  }

  function updateSummary() {
    const plan = getSelectedPlan();
    const isExpress = expressCheckbox.checked;

    if (plan.includesHorizontal) {
      horizontalCheckbox.checked = true;
      horizontalCheckbox.disabled = true;
      horizontalPrice.textContent = "Incluso";
      horizontalPrice.classList.add("addon-free");
      horizontalNote.textContent = "Già incluso gratuitamente nel pacchetto selezionato.";
    } else {
      if (horizontalCheckbox.disabled) {
        horizontalCheckbox.disabled = false;
        horizontalCheckbox.checked = false;
      }
      horizontalPrice.textContent = "+€15";
      horizontalPrice.classList.remove("addon-free");
      horizontalNote.textContent = "Versione 16:9 aggiuntiva per sito web o schermo in sala d'attesa.";
    }

    const extraHorizontalCost = !plan.includesHorizontal && horizontalCheckbox.checked ? 15 : 0;
    const extraExpressCost = isExpress ? 20 : 0;
    const total = plan.price + extraHorizontalCost + extraExpressCost;

    summaryPlanName.textContent = plan.name;
    summaryPlanSub.textContent = plan.unitLabel;
    summaryBase.textContent = `€${plan.price}`;
    summaryExpressLine.hidden = !isExpress;
    summaryHorizLine.hidden = extraHorizontalCost === 0;

    if (plan.saving > 0) {
      summarySavingLine.hidden = false;
      summarySaving.textContent = `-€${plan.saving}`;
    } else {
      summarySavingLine.hidden = true;
    }

    summaryDelivery.textContent = isExpress ? "Consegna prioritaria: entro 24 ore" : plan.delivery;
    summaryTotalPrice.textContent = `€${total}`;

    const stripeUrl = SITE_CONFIG.stripeLinks[plan.id];
    if (stripeUrl && !isExpress && extraHorizontalCost === 0) {
      stripePayBtn.hidden = false;
      stripePayBtn.href = stripeUrl;
    } else {
      stripePayBtn.hidden = true;
    }
  }

  function buildBriefText() {
    const plan = getSelectedPlan();
    const businessName = (document.getElementById("business-name").value || "").trim() || "[Nome attività]";
    const sector = document.getElementById("business-sector").value;
    const address = (document.getElementById("business-address").value || "").trim() || "[Città e indirizzo]";
    const contact = (document.getElementById("contact-info").value || "").trim() || "[Nome e recapito]";
    const topics = (document.getElementById("video-topics").value || "").trim() || "Da definire insieme";
    const isExpress = expressCheckbox.checked;
    const extraHorizontal = !plan.includesHorizontal && horizontalCheckbox.checked;
    const scriptPreview = document.getElementById("addon-script-preview").checked;

    const total = plan.price + (isExpress ? 20 : 0) + (extraHorizontal ? 15 : 0);

    const lines = [
      `RICHIESTA VIDEO — ${SITE_CONFIG.brandName}`,
      `----------------------------------------`,
      `Pacchetto: ${plan.name} (${plan.videos} video) — €${plan.price}`,
      `Consegna express 24h: ${isExpress ? "Sì (+€20)" : "No"}`,
      `Formato 16:9: ${plan.includesHorizontal ? "Incluso" : extraHorizontal ? "Sì (+€15)" : "Solo verticale 9:16"}`,
      `Approvazione script prima del rendering: ${scriptPreview ? "Sì" : "No"}`,
      `TOTALE STIMATO: €${total}`,
      ``,
      `DATI ATTIVITÀ`,
      `Nome studio/attività: ${businessName}`,
      `Settore: ${sector}`,
      `Indirizzo da citare: ${address}`,
      `Referente / contatto: ${contact}`,
      `Argomenti / note: ${topics}`,
    ];

    return {
      subject: `Richiesta ${plan.name} — ${businessName}`,
      body: lines.join("\n"),
      businessName,
    };
  }

  function validateBriefFields() {
    const requiredIds = ["business-name", "business-address", "contact-info"];
    for (const id of requiredIds) {
      const el = document.getElementById(id);
      if (el && !el.value.trim()) {
        el.focus();
        showToast("Compila nome attività, indirizzo e recapito per preparare il brief.");
        return false;
      }
    }
    return true;
  }

  // Toast helper
  let toastTimeout = null;
  const toastEl = document.getElementById("toast");
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimeout) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  planRadios.forEach((radio) => radio.addEventListener("change", updateSummary));
  expressCheckbox.addEventListener("change", updateSummary);
  horizontalCheckbox.addEventListener("change", updateSummary);

  // Clicking "Scegli ..." in pricing cards jumps cleanly to configurator & selects plan
  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetPlan = btn.dataset.plan;
      const radio = document.querySelector(`input[name="plan"][value="${targetPlan}"]`);
      if (radio) {
        radio.checked = true;
        updateSummary();
      }
      document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => document.getElementById("business-name").focus(), 450);
    });
  });

  // Clicking "Configura per ..." in sector cards jumps & selects sector
  document.querySelectorAll(".choose-sector-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sectorSelect = document.getElementById("business-sector");
      if (sectorSelect) {
        sectorSelect.value = btn.dataset.selectSector;
      }
      document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => document.getElementById("business-name").focus(), 450);
    });
  });

  // Email button
  document.getElementById("send-email-btn").addEventListener("click", () => {
    if (!validateBriefFields()) return;
    const { subject, body } = buildBriefText();
    const mailto = `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast(`Aperta bozza email verso ${SITE_CONFIG.contactEmail}`);
  });

  // Copy / WhatsApp button
  document.getElementById("copy-brief-btn").addEventListener("click", async () => {
    if (!validateBriefFields()) return;
    const { body } = buildBriefText();

    if (SITE_CONFIG.whatsappNumber) {
      window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
      showToast("Aperto WhatsApp con il riepilogo pronto.");
      return;
    }

    try {
      await navigator.clipboard.writeText(body);
      showToast("Riepilogo copiato negli appunti: puoi incollarlo su WhatsApp o email.");
    } catch {
      showToast("Seleziona e copia i dati dal modulo oppure usa il tasto Email.");
    }
  });

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => e.preventDefault());
  }

  updateSummary();
})();
