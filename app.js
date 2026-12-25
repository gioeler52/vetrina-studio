/* ==========================================================================
   VAETRIX — Ultra-Clean Luxury Engine (70% less text, max visual punch)
   ========================================================================== */

const VETRIX_CONFIG = {
  brandName: "VAETRIX",
  contactEmail: "vaetrix.rix@gmail.com",
  whatsappNumber: "",
  stripeLinks: { prova: "", start: "", pro: "", dominio: "", presenza: "", crescita: "", dominio_m: "", scala: "" },
};

const PLANS_ONETIME = [
  {
    id: "prova",
    kicker: "1 Video · Rischio Zero",
    name: "Prova",
    oldPrice: 80,
    price: 50,
    unit: "€50 / video · 48h",
    saving: 30,
    eta: "48 ore",
    includesTv: false,
    featured: false,
    cta: "Prova — €50",
    features: ["1 video 9:16 Full HD", "Script + montaggio + sottotitoli", "100% scalabile sui 10 video"],
  },
  {
    id: "start",
    kicker: "3 Video · Risparmi €21",
    name: "Start",
    oldPrice: 150,
    price: 129,
    unit: "€43 / video · 72h",
    saving: 21,
    eta: "72 ore",
    includesTv: false,
    featured: false,
    cta: "Scegli 3 video — €129",
    features: ["3 video 9:16 Full HD", "3 copertine feed Instagram", "1 revisione per video"],
  },
  {
    id: "pro",
    kicker: "5 Video · Social + TV",
    name: "Pro",
    oldPrice: null,
    price: 229,
    unit: "€45,80 / video · 4gg",
    saving: 21,
    eta: "4 giorni",
    includesTv: true,
    featured: false,
    cta: "Scegli 5 video — €229",
    features: ["5 video Full HD + copertine", "Formato 16:9 TV incluso", "2 revisioni per video"],
  },
  {
    id: "dominio",
    kicker: "10 Video · Più Scelto",
    name: "Dominio",
    oldPrice: 500,
    price: 400,
    unit: "€40 / video · -€100",
    saving: 100,
    eta: "4 giorni (priorità)",
    includesTv: true,
    featured: true,
    cta: "Blocca 10 video — €400",
    features: ["10 video Full HD (3 mesi)", "+3 Video Recensioni Google 5★", "+16:9 TV + 10 copertine", "+Esclusiva max 2 studi/comune"],
  },
];

const PLANS_MONTHLY = [
  {
    id: "presenza",
    kicker: "4 Video / Mese",
    name: "Presenza",
    oldPrice: null,
    price: 190,
    unit: "1/sett · €47,50 / video",
    saving: 10,
    eta: "1 video/settimana",
    includesTv: false,
    featured: false,
    cta: "Attiva — €190/m",
    features: ["4 video nuovi ogni mese", "Copertine + sottotitoli", "Zero vincoli"],
  },
  {
    id: "crescita",
    kicker: "8 Video / Mese",
    name: "Crescita",
    oldPrice: null,
    price: 340,
    unit: "2/sett · €42,50 / video",
    saving: 60,
    eta: "2 video/settimana",
    includesTv: true,
    featured: false,
    cta: "Attiva — €340/m",
    features: ["8 video nuovi ogni mese", "9:16 + 16:9 TV inclusi", "Zero vincoli"],
  },
  {
    id: "dominio_m",
    kicker: "12 Video / Mese · Best",
    name: "Dominio",
    oldPrice: 540,
    price: 450,
    unit: "3/sett · €37,50 / video",
    saving: 90,
    eta: "3 video/settimana",
    includesTv: true,
    featured: true,
    cta: "Blocca — €450/m",
    features: ["12 video nuovi ogni mese", "+3 Video Recensioni 5★", "+16:9 TV + Esclusiva comune"],
  },
  {
    id: "scala",
    kicker: "20 Video / Mese",
    name: "Scala",
    oldPrice: null,
    price: 690,
    unit: "5/sett · €34,50 / video",
    saving: 160,
    eta: "Priorità 24h",
    includesTv: true,
    featured: false,
    cta: "Attiva — €690/m",
    features: ["20 video nuovi ogni mese", "Varianti hook per Ads", "Multi-sede + priorità 24h"],
  },
];

const VERTICALS = {
  all: {
    eyebrow: "VAETRIX · VIDEO & ADS LOCALI",
    headline: "Basta pagare €1.200/mese per fare balletti imbarazzanti.",
    lead: "Non ti filmi. Non scrivi nulla. Video verticali e Ads locali pronti in 48 ore.",
    reelHeading: "Tocca e guarda i formati.",
    compareHeading: "Gli altri ti bloccano lo studio. Noi no.",
    defaultSector: "Studio Dentistico",
    placeholderName: "Es. Studio Cavour",
    reels: [
      { kind: "photo", tag: "DENTISTI", duration: "00:36", loc: "VIA RECCHI 7 · COMO", sector: "Studio Dentistico", title: "Prima Visita", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Studio dentistico chiaro sui tempi a Como? Via Fratelli Recchi 7.”" }, { tc: "00:18", text: "“Igiene, allineatori e prima visita senza fretta.”" }, { tc: "00:30", text: "“Scrivici su WhatsApp per questa settimana.”" }] },
      { kind: "photo", tag: "FISIOTERAPIA", duration: "00:38", loc: "VIA 5 GIORNATE 72 · COMO", sector: "Fisioterapia / Osteopatia", title: "Cervicale & Schiena", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cervicale o lombare bloccata? Aspettare non risolve.”" }, { tc: "00:18", text: "“In Via Cinque Giornate 72 trattiamo la causa vera.”" }, { tc: "00:31", text: "“Prenota la valutazione su WhatsApp.”" }] },
      { kind: "photo", tag: "ESTETICA", duration: "00:32", loc: "VIA BORSIERI 15 · COMO", sector: "Centro Estetico / Benessere", title: "Skincare & Viso", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Risultati veri sul viso già dalla prima seduta a Como.”" }, { tc: "00:15", text: "“Percorsi su misura in Via Borsieri 15.”" }, { tc: "00:26", text: "“4 slot rimasti questa settimana: scrivici in DM.”" }] },
      { kind: "photo", tag: "SALONI", duration: "00:30", loc: "VIA AUGUADRI 10 · COMO", sector: "Parrucchiere / Barber", title: "Colore & Taglio", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Nuova luce ai capelli senza stravolgere il tuo stile.”" }, { tc: "00:14", text: "“Slot dedicati mar–gio in Via Auguadri 10.”" }, { tc: "00:24", text: "“Blocca il tuo orario con un messaggio.”" }] },
      { kind: "photo", tag: "TATUATORI", duration: "00:34", loc: "VIA ANZANI 39 · COMO", sector: "Studio Tatuaggi / Piercing", title: "Agenda Aperta", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Agenda del mese aperta in Via Anzani 39 a Como.”" }, { tc: "00:16", text: "“Fine-line e progetti custom disegnati su misura.”" }, { tc: "00:27", text: "“Mandaci l’idea in DM prima che chiuda il mese.”" }] },
    ],
  },
  fisioterapisti: {
    eyebrow: "VAETRIX · FISIOTERAPIA & OSTEOPATIA",
    headline: "Stanco di pagare €1.200/mese per fare balletti davanti al telefono?",
    lead: "Lavori tutto il giorno col corpo. Non ti filmi, non scrivi nulla: video e Ads locali pronti in 48 ore.",
    reelHeading: "Formati dedicati a fisioterapisti.",
    compareHeading: "Mentre sei al lettino, noi ti portiamo pazienti.",
    defaultSector: "Fisioterapia / Osteopatia",
    placeholderName: "Es. Studio Fisio Como",
    reels: [
      { kind: "photo", tag: "VALUTAZIONE", duration: "00:38", loc: "VIA 5 GIORNATE 72 · COMO", sector: "Fisioterapia / Osteopatia", title: "Schiena & Cervicale", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cervicale bloccata o mal di schiena ogni settimana?”" }, { tc: "00:18", text: "“In Via Cinque Giornate 72 partiamo dalla causa vera.”" }, { tc: "00:31", text: "“Scrivici su WhatsApp per gli orari liberi.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:34", loc: "CANTÙ · GOOGLE MAPS", sector: "Fisioterapia / Osteopatia", title: "Recensioni Pazienti", bigQuote: "“Dopo 6 mesi fermo, in 4 sedute sono tornato a correre.”", subMeta: "4,9 ★ Google", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Oltre 100 pazienti a 5 stelle su Google.”" }, { tc: "00:16", text: "“Percorso chiaro fin dalla prima valutazione.”" }, { tc: "00:28", text: "“Prenota ora in un messaggio.”" }] },
      { kind: "kinetic", tag: "HOOK & TV", duration: "00:32", loc: "9:16 + 16:9", sector: "Fisioterapia / Osteopatia", title: "Stop Antinfiammatori", bigQuote: "Collo bloccato tre mattine a settimana?", subMeta: "Reels + TV Sala d’Attesa", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“L’antinfiammatorio copre il segnale, non risolve.”" }, { tc: "00:16", text: "“Fisioterapia, osteopatia e postura su misura.”" }, { tc: "00:26", text: "“Blocca la tua valutazione questa settimana.”" }] },
    ],
  },
  dentisti: {
    eyebrow: "VAETRIX · STUDI DENTISTICI",
    headline: "Mentre sei alla poltrona, lo studio accanto ti ruba i pazienti.",
    lead: "Zero riprese in studio. Zero balletti. Video autorevoli e Ads locali pronti in 48 ore.",
    reelHeading: "Formati dedicati a studi dentistici.",
    compareHeading: "Un solo paziente ripaga 5 volte il pacchetto.",
    defaultSector: "Studio Dentistico",
    placeholderName: "Es. Studio Dentistico Rossi",
    reels: [
      { kind: "photo", tag: "DOVE SIAMO", duration: "00:36", loc: "VIA RECCHI 7 · COMO", sector: "Studio Dentistico", title: "Studio & Prima Visita", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Studio dentistico chiaro sui tempi a Como? Via Recchi 7.”" }, { tc: "00:17", text: "“Igiene, allineatori e prima visita senza fretta.”" }, { tc: "00:29", text: "“Prenota su WhatsApp questa settimana.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:35", loc: "CANTÙ · GOOGLE MAPS", sector: "Studio Dentistico", title: "Recensioni Pazienti", bigQuote: "“Puntuali, chiarissimi sul preventivo e zero dolore.”", subMeta: "5,0 ★ Google", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Ecco perché i pazienti scelgono il nostro studio.”" }, { tc: "00:17", text: "“Trasparenza totale prima di ogni trattamento.”" }, { tc: "00:29", text: "“Fissa la prima visita in segreteria.”" }] },
      { kind: "kinetic", tag: "ALLINEATORI", duration: "00:34", loc: "9:16 + 16:9 TV", sector: "Studio Dentistico", title: "Prima Visita Senza Ansia", bigQuote: "Rimandi il controllo da mesi per paura di fretta o sorprese?", subMeta: "Reels + TV Reception", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“La prima visita serve a spiegarti tutto con calma.”" }, { tc: "00:15", text: "“Preventivo scritto e tempi certi dal giorno uno.”" }, { tc: "00:27", text: "“Scrivici ora per fissare il controllo.”" }] },
    ],
  },
  estetica: {
    eyebrow: "VAETRIX · CENTRI ESTETICI & SKINCARE",
    headline: "Trattamenti da €200 e cabine vuote dal martedì al giovedì?",
    lead: "Non ti filmi a fine giornata. Video verticali e Ads locali entro 8 km pronti in 48 ore.",
    reelHeading: "Formati dedicati a centri estetici.",
    compareHeading: "Riempi le cabine senza perdere un’ora.",
    defaultSector: "Centro Estetico / Benessere",
    placeholderName: "Es. Centro Estetico Luce",
    reels: [
      { kind: "photo", tag: "SKINCARE", duration: "00:32", loc: "VIA BORSIERI 15 · COMO", sector: "Centro Estetico / Benessere", title: "Percorso Viso Glow", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Pelle rigenerata già dalla prima seduta a Como.”" }, { tc: "00:15", text: "“Protocolli su misura in Via Borsieri 15.”" }, { tc: "00:26", text: "“4 posti liberi questa settimana: scrivici.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:34", loc: "COMO · GOOGLE MAPS", sector: "Centro Estetico / Benessere", title: "Recensioni Clienti", bigQuote: "“Risultati veri sul viso già dalla seconda seduta.”", subMeta: "4,9 ★ Google", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Laser, viso e rimodellamento in ambiente riservato.”" }, { tc: "00:16", text: "“Valutato 4,9 stelle dalle clienti di Como.”" }, { tc: "00:27", text: "“Prenota la consulenza su WhatsApp.”" }] },
      { kind: "kinetic", tag: "MAR–GIO", duration: "00:30", loc: "ADS META 8 KM", sector: "Centro Estetico / Benessere", title: "Offerta Infrasettimanale", bigQuote: "4 slot dedicati mar–gio sul percorso viso.", subMeta: "Pronto per Meta Ads", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Un’ora libera tra martedì e giovedì?”" }, { tc: "00:14", text: "“Formula dedicata sui trattamenti viso e corpo.”" }, { tc: "00:24", text: "“Blocca l’orario in DM adesso.”" }] },
    ],
  },
  saloni: {
    eyebrow: "VAETRIX · PARRUCCHIERI & BARBER",
    headline: "Il salone meno bravo di te è pieno perché posta ogni settimana.",
    lead: "Sei in piedi tutto il giorno. Non ti filmi: Reels e Ads locali pronti in 48 ore.",
    reelHeading: "Formati per saloni e barber shop.",
    compareHeading: "Tre nuove clienti colore ripagano 10 video.",
    defaultSector: "Parrucchiere / Barber",
    placeholderName: "Es. Atelier Capelli",
    reels: [
      { kind: "photo", tag: "HAIR SALON", duration: "00:30", loc: "VIA AUGUADRI 10 · COMO", sector: "Parrucchiere / Barber", title: "Colore & Balayage", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Nuova luce ai capelli senza rovinarli.”" }, { tc: "00:14", text: "“Slot dedicati mar–gio in Via Auguadri 10.”" }, { tc: "00:24", text: "“Prenota su WhatsApp questa settimana.”" }] },
      { kind: "photo", tag: "BARBER", duration: "00:28", loc: "V.LE G. CESARE 7 · COMO", sector: "Parrucchiere / Barber", title: "Taglio & Barba", img: "assets/preview-barber.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Sfumatura precisa e barba al millimetro.”" }, { tc: "00:13", text: "“Viale Giulio Cesare 7 — zero attese.”" }, { tc: "00:22", text: "“Blocca il posto prima del weekend.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:32", loc: "CANTÙ · GOOGLE MAPS", sector: "Parrucchiere / Barber", title: "Recensioni Salone", bigQuote: "“Primo salone dove mi ascoltano davvero sul colore.”", subMeta: "4,9 ★ Google", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Consulenza colore su misura per il tuo capello.”" }, { tc: "00:15", text: "“Ricostruzione visibile in una sola seduta.”" }, { tc: "00:25", text: "“Scrivici ora per fissare.”" }] },
    ],
  },
  tatuatori: {
    eyebrow: "VAETRIX · TATUAGGI & PIERCING",
    headline: "Le storie “agenda aperta” muoiono in 24 ore. Un video riempie il mese.",
    lead: "Zero cliché. Zero tempo davanti alla camera. Video curati e Ads locali in 48 ore.",
    reelHeading: "Formati per studi di tatuaggi.",
    compareHeading: "Un solo tatuaggio medio ripaga 10 video.",
    defaultSector: "Studio Tatuaggi / Piercing",
    placeholderName: "Es. Ink Studio Como",
    reels: [
      { kind: "photo", tag: "BOOKING", duration: "00:34", loc: "VIA ANZANI 39 · COMO", sector: "Studio Tatuaggi / Piercing", title: "Agenda del Mese", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Agenda del mese aperta in Via Anzani 39.”" }, { tc: "00:16", text: "“Fine-line e progetti custom su misura.”" }, { tc: "00:27", text: "“Mandaci l’idea in DM per bloccare la data.”" }] },
      { kind: "kinetic", tag: "CUSTOM", duration: "00:32", loc: "CERNOBBIO · 9:16", sector: "Studio Tatuaggi / Piercing", title: "Zero Copia-Incolla", bigQuote: "Ogni disegno nasce sul tuo corpo. Zero copia-incolla da Pinterest.", subMeta: "Reels · Fine-line & Custom", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Fine-line pulito che invecchia bene nel tempo.”" }, { tc: "00:15", text: "“Consulenza dedicata su zona e proporzioni.”" }, { tc: "00:26", text: "“Scrivici su WhatsApp per fissare.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:28", loc: "COMO · GOOGLE MAPS", sector: "Studio Tatuaggi / Piercing", title: "Igiene & Linee", bigQuote: "“Studio pulitissimo, linee perfette anche dopo un anno.”", subMeta: "5,0 ★ Google", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Posti contati ogni mese per cura totale.”" }, { tc: "00:14", text: "“Via Pasquale Paoli 43 a Como.”" }, { tc: "00:22", text: "“Scrivici in DM per gli slot liberi.”" }] },
    ],
  },
};

(function initVaetrix() {
  const verticalKey = document.body.dataset.vertical || "all";
  const basePath = document.body.dataset.base || "";
  const v = VERTICALS[verticalKey] || VERTICALS.all;
  const assetUrl = (rel) => `${basePath}${rel}`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("hero-eyebrow", v.eyebrow);
  setText("hero-title", v.headline);
  setText("hero-lead", v.lead);
  setText("reel-heading", v.reelHeading);
  setText("compare-heading", v.compareHeading);

  const nameInput = document.getElementById("f-name");
  if (nameInput) nameInput.placeholder = v.placeholderName;
  const sectorSel = document.getElementById("f-sector");
  if (sectorSel) sectorSel.value = v.defaultSector;

  const heroReel = v.reels[0];
  if (heroReel) {
    const hImg = document.getElementById("hero-card-img");
    if (hImg) { hImg.src = assetUrl(heroReel.img); hImg.alt = heroReel.title; }
    setText("hero-card-tag", heroReel.tag);
    setText("hero-card-time", heroReel.duration);
    setText("hero-card-loc", heroReel.loc);
    setText("hero-card-title", heroReel.title);
    const hTrig = document.getElementById("hero-card-trigger");
    if (hTrig) hTrig.addEventListener("click", () => openPlayer(0));
  }

  document.querySelectorAll(".v-link").forEach((l) => l.classList.toggle("is-current", l.dataset.v === verticalKey));
  document.querySelectorAll(".js-email").forEach((el) => {
    el.textContent = VETRIX_CONFIG.contactEmail;
    el.href = `mailto:${VETRIX_CONFIG.contactEmail}`;
  });
  setText("year", String(new Date().getFullYear()));

  // Mobile nav
  const burger = document.querySelector(".burger");
  const mobileNav = document.getElementById("mobile-nav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      burger.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    }));
  }

  // Reels gallery (clean — NO paragraph quote overlaid on images!)
  const reelGrid = document.getElementById("reel-grid");
  if (reelGrid) {
    if (v.reels.length > 3) reelGrid.classList.add("is-carousel");
    v.reels.forEach((r, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const kind = r.kind || "photo";
      card.className = `reel-card${kind === "review" ? " reel-card-review" : ""}${kind === "kinetic" ? " reel-card-kinetic" : ""}`;
      card.setAttribute("aria-label", `Guarda ${r.title}`);

      if (kind === "review" || kind === "kinetic") {
        card.innerHTML = `
          <div class="reel-card-top">
            <span class="reel-tag">${r.tag}</span>
            <span class="reel-time">${r.duration}</span>
          </div>
          <div class="reel-typo-body">
            ${kind === "review" ? `<span class="reel-stars" aria-hidden="true">★★★★★</span>` : ""}
            <span class="reel-big-quote">${r.bigQuote}</span>
            <span class="reel-review-meta">${r.subMeta}</span>
          </div>
          <div class="reel-card-bottom">
            <span class="reel-loc">${r.loc}</span>
            <strong class="reel-title">${r.title}</strong>
          </div>
        `;
      } else {
        card.innerHTML = `
          <img src="${assetUrl(r.img)}" alt="${r.title}" class="reel-photo" loading="${idx < 3 ? "eager" : "lazy"}" />
          <div class="reel-scrim" aria-hidden="true"></div>
          <div class="reel-card-top">
            <span class="reel-tag">${r.tag}</span>
            <span class="reel-time">${r.duration}</span>
          </div>
          <span class="reel-play" aria-hidden="true"></span>
          <div class="reel-card-bottom">
            <span class="reel-loc">${r.loc}</span>
            <strong class="reel-title">${r.title}</strong>
          </div>
        `;
      }
      card.addEventListener("click", () => openPlayer(idx));
      reelGrid.appendChild(card);
    });
  }

  const prevWall = document.getElementById("reel-prev");
  const nextWall = document.getElementById("reel-next");
  if (prevWall && nextWall && reelGrid) {
    prevWall.addEventListener("click", () => reelGrid.scrollBy({ left: -300, behavior: "smooth" }));
    nextWall.addEventListener("click", () => reelGrid.scrollBy({ left: 300, behavior: "smooth" }));
  }

  // Modal Player
  const modal = document.getElementById("reel-modal");
  const pImg = document.getElementById("player-img");
  const pVid = document.getElementById("player-video");
  const pLoc = document.getElementById("player-loc");
  const pSector = document.getElementById("player-sector");
  const pTc = document.getElementById("player-tc");
  const pCap = document.getElementById("player-caption");
  const pToggle = document.getElementById("player-toggle");
  const pBars = document.querySelectorAll("#player-bars i");

  let curReel = 0, curLine = 0, playing = true, timer = null;

  function renderLine() {
    const r = v.reels[curReel];
    const line = r.lines[curLine];
    pTc.textContent = `${line.tc} / ${r.duration}`;
    pCap.textContent = line.text;
    pBars.forEach((b, i) => { b.style.width = i <= curLine ? "100%" : "0%"; });
  }
  function startLoop() {
    if (timer) window.clearInterval(timer);
    playing = true; pToggle.textContent = "Pausa";
    timer = window.setInterval(() => { curLine = (curLine + 1) % v.reels[curReel].lines.length; renderLine(); }, 3000);
  }
  function stopLoop() {
    if (timer) window.clearInterval(timer);
    timer = null; playing = false; pToggle.textContent = "Riprendi";
  }
  function loadReel(idx) {
    curReel = (idx + v.reels.length) % v.reels.length;
    curLine = 0;
    const r = v.reels[curReel];
    pLoc.textContent = r.loc;
    pSector.textContent = r.sector;
    if (r.videoSrc) {
      pImg.hidden = true; pVid.hidden = false; pVid.src = assetUrl(r.videoSrc); pVid.play().catch(() => {});
    } else {
      pVid.pause(); pVid.hidden = true; pImg.hidden = false; pImg.src = assetUrl(r.img); pImg.alt = r.title;
    }
    renderLine(); startLoop();
  }
  function openPlayer(idx) { modal.hidden = false; document.body.style.overflow = "hidden"; loadReel(idx); }
  function closePlayer() { stopLoop(); pVid.pause(); modal.hidden = true; document.body.style.overflow = ""; }

  document.getElementById("player-close").addEventListener("click", closePlayer);
  document.getElementById("modal-bg").addEventListener("click", closePlayer);
  document.getElementById("player-prev").addEventListener("click", () => loadReel(curReel - 1));
  document.getElementById("player-next").addEventListener("click", () => loadReel(curReel + 1));
  pToggle.addEventListener("click", () => (playing ? stopLoop() : startLoop()));
  document.getElementById("player-cta").addEventListener("click", () => { closePlayer(); document.getElementById("ordina").scrollIntoView({ behavior: "smooth" }); });
  const hw = document.getElementById("hero-watch-btn");
  if (hw) hw.addEventListener("click", () => openPlayer(0));

  // Pricing Toggle
  let billingMode = "onetime";
  const plansGrid = document.getElementById("plans-grid");
  const switchBtns = document.querySelectorAll(".switch-btn");

  function renderPlans() {
    const list = billingMode === "onetime" ? PLANS_ONETIME : PLANS_MONTHLY;
    plansGrid.innerHTML = "";
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = `plan-card${p.featured ? " is-featured" : ""}`;
      card.innerHTML = `
        <span class="plan-kicker">${p.kicker}</span>
        <h3>${p.name}</h3>
        <div class="plan-price">
          <div class="price-line">
            ${p.oldPrice ? `<span class="price-strike">€${p.oldPrice}</span>` : ""}
            <span class="price-main">€${p.price}</span>
            ${billingMode === "monthly" ? `<span class="price-per">/m</span>` : ""}
          </div>
          <span class="price-unit">${p.unit}</span>
        </div>
        <ul class="plan-ul">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <button type="button" class="btn ${p.featured ? "btn-gold" : "btn-black"} btn-full">${p.cta}</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        setOrderMode(billingMode, p.id);
        document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
      });
      plansGrid.appendChild(card);
    });
  }

  switchBtns.forEach((b) => b.addEventListener("click", () => {
    billingMode = b.dataset.mode;
    switchBtns.forEach((x) => {
      const on = x.dataset.mode === billingMode;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-pressed", String(on));
    });
    renderPlans();
  }));
  renderPlans();

  // Order Configurator
  let orderMode = "onetime", currentPlanId = "dominio";
  const radioWrap = document.getElementById("plan-radios");
  const modeTabs = document.querySelectorAll(".mode-tab");
  const optAds = document.getElementById("opt-ads");
  const optExpress = document.getElementById("opt-express");
  const optTv = document.getElementById("opt-tv");
  const optTvPrice = document.getElementById("opt-tv-price");

  function findPlan(mode, id) {
    const arr = mode === "onetime" ? PLANS_ONETIME : PLANS_MONTHLY;
    return arr.find((p) => p.id === id) || arr[arr.length - 1];
  }

  function renderOrderRadios() {
    const arr = orderMode === "onetime" ? PLANS_ONETIME : PLANS_MONTHLY;
    radioWrap.innerHTML = "";
    arr.forEach((p) => {
      const lbl = document.createElement("label");
      lbl.className = "r-opt";
      lbl.innerHTML = `
        <input type="radio" name="orderPlan" value="${p.id}" ${p.id === currentPlanId ? "checked" : ""} />
        <span class="r-box"><strong>${p.name}</strong><small>€${p.price}${orderMode === "monthly" ? "/m" : ""}</small></span>
      `;
      lbl.querySelector("input").addEventListener("change", () => { currentPlanId = p.id; updateSummary(); });
      radioWrap.appendChild(lbl);
    });
  }

  function setOrderMode(mode, planId) {
    orderMode = mode;
    currentPlanId = planId || (mode === "onetime" ? "dominio" : "dominio_m");
    modeTabs.forEach((t) => t.classList.toggle("is-active", t.dataset.omode === orderMode));
    renderOrderRadios();
    updateSummary();
  }

  modeTabs.forEach((t) => t.addEventListener("click", () => setOrderMode(t.dataset.omode)));

  document.querySelectorAll("[data-ads-action]").forEach((btn) => btn.addEventListener("click", () => {
    if (btn.dataset.adsAction === "addon") { optAds.checked = true; updateSummary(); }
    else { setOrderMode("monthly", "crescita"); optAds.checked = true; updateSummary(); }
    document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
  }));

  function updateSummary() {
    const plan = findPlan(orderMode, currentPlanId);
    const adsOn = optAds.checked;
    const expOn = optExpress.checked;

    if (plan.includesTv) {
      optTv.checked = true; optTv.disabled = true;
      optTvPrice.textContent = "Incluso"; optTvPrice.classList.add("addon-free");
    } else {
      if (optTv.disabled) { optTv.disabled = false; optTv.checked = false; }
      optTvPrice.textContent = "+€15"; optTvPrice.classList.remove("addon-free");
    }

    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const expCost = expOn ? 20 : 0;
    const isBundle = orderMode === "monthly" && plan.id === "crescita" && adsOn;
    const adsCost = adsOn ? (isBundle ? 210 : 250) : 0;
    const total = plan.price + tvCost + expCost + adsCost;

    setText("sum-title", `${plan.name} · ${plan.kicker.split(" · ")[0]}`);
    setText("sum-sub", plan.unit);
    setText("sum-base", `€${plan.price}${orderMode === "monthly" ? "/m" : ""}`);
    document.getElementById("sum-ads-row").hidden = !adsOn;
    setText("sum-ads-val", isBundle ? "+€210/m (Bundle €550)" : "+€250/m");
    document.getElementById("sum-exp-row").hidden = !expOn;
    document.getElementById("sum-tv-row").hidden = tvCost === 0;
    document.getElementById("sum-save-row").hidden = plan.saving <= 0;
    setText("sum-save", `-€${plan.saving}`);
    setText("sum-eta", expOn ? "Express 24h" : plan.eta);
    setText("sum-total", `€${total}${orderMode === "monthly" ? "/m" : ""}`);
  }

  optAds.addEventListener("change", updateSummary);
  optExpress.addEventListener("change", updateSummary);
  optTv.addEventListener("change", updateSummary);

  let toastT = null;
  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    if (toastT) window.clearTimeout(toastT);
    toastT = window.setTimeout(() => { toastEl.hidden = true; }, 3200);
  }

  function validateOrder() {
    for (const id of ["f-name", "f-address", "f-contact"]) {
      const el = document.getElementById(id);
      if (!el.value.trim()) { el.focus(); showToast("Compila nome, indirizzo e recapito."); return false; }
    }
    return true;
  }

  function composeBrief() {
    const plan = findPlan(orderMode, currentPlanId);
    const adsOn = optAds.checked, expOn = optExpress.checked;
    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const isBundle = orderMode === "monthly" && plan.id === "crescita" && adsOn;
    const total = plan.price + tvCost + (expOn ? 20 : 0) + (adsOn ? (isBundle ? 210 : 250) : 0);
    const name = document.getElementById("f-name").value.trim();
    return {
      subject: `Richiesta ${plan.name} — ${name}`,
      body: [
        `VAETRIX — ${orderMode === "monthly" ? "MENSILE" : "UNA TANTUM"}`,
        `Pacchetto: ${plan.name} (€${plan.price})`,
        `Ads Locali: ${adsOn ? (isBundle ? "Bundle €550/m" : "+€250/m") : "No"}`,
        `Express 24h: ${expOn ? "Sì" : "No"} | 16:9 TV: ${plan.includesTv || tvCost ? "Sì" : "No"}`,
        `TOTALE: €${total}${orderMode === "monthly" ? "/m" : ""}`,
        ``,
        `Studio: ${name}`,
        `Settore: ${document.getElementById("f-sector").value}`,
        `Via/Città: ${document.getElementById("f-address").value.trim()}`,
        `Contatto: ${document.getElementById("f-contact").value.trim()}`,
      ].join("\n"),
    };
  }

  document.getElementById("btn-email").addEventListener("click", () => {
    if (!validateOrder()) return;
    const { subject, body } = composeBrief();
    window.location.href = `mailto:${encodeURIComponent(VETRIX_CONFIG.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(`Apro email verso ${VETRIX_CONFIG.contactEmail}`);
  });

  document.getElementById("btn-copy").addEventListener("click", async () => {
    if (!validateOrder()) return;
    const { body } = composeBrief();
    try { await navigator.clipboard.writeText(body); showToast("Copiato! Incolla su WhatsApp o IG."); }
    catch { showToast("Usa il pulsante Email."); }
  });

  const mBar = document.getElementById("mobile-bar");
  const ordSec = document.getElementById("ordina");
  if ("IntersectionObserver" in window && mBar && ordSec) {
    new IntersectionObserver((e) => { mBar.hidden = e[0].isIntersecting; }, { threshold: 0.15 }).observe(ordSec);
  }

  setOrderMode("onetime", "dominio");
})();
