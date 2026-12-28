/* ==========================================================================
   VAETRIX — Ultra-Clean Luxury Engine (70% less text, max visual punch)
   ========================================================================== */

const VETRIX_CONFIG = {
  brandName: "VAETRIX",
  contactEmail: "vaetrix.rix@gmail.com",
  whatsappNumber: "",
  stripeLinks: {
    prova: "https://buy.stripe.com/eVqfZgesKcWX9ve6kY3wQ00",
    start: "https://buy.stripe.com/3cIdR898qe119ve6kY3wQ01",
    pro: "https://buy.stripe.com/aFa5kC5We6yzbDmgZC3wQ02",
    dominio: "https://buy.stripe.com/9B65kC5We4qr36Q8t63wQ03",
    presenza: "https://buy.stripe.com/3cI7sK4Sa3mnazi9xa3wQ04",
    crescita: "https://buy.stripe.com/dRm7sKdoGg998ra5gU3wQ05",
    dominio_m: "https://buy.stripe.com/7sYeVc84mg99fTC38M3wQ06",
    scala: "https://buy.stripe.com/9B6aEW5WeaOP36QbFi3wQ07",
    bundle_ads: "https://buy.stripe.com/bJeeVc2K23mnazi6kY3wQ08",
    ads_addon: "https://buy.stripe.com/aFafZg2K2cWX0YIaBe3wQ09",
  },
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
    cta: "Testa ora — €50",
    features: ["1 video 9:16 pronto in 48h", "Approvi lo script prima", "100% scalabile sui 10 video"],
  },
  {
    id: "start",
    kicker: "3 Video · Invece di €150",
    name: "Start",
    oldPrice: 150,
    price: 129,
    unit: "€43 / video · -€21",
    saving: 21,
    eta: "72 ore",
    includesTv: false,
    featured: false,
    cta: "Prendi 3 video — €129",
    features: ["3 video 9:16 ad alta conversione", "3 copertine profilo incluse", "Pronti in 72 ore"],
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
    cta: "Prendi 5 video — €229",
    features: ["5 video + 5 copertine", "Formato 16:9 TV sala d’attesa", "2 revisioni per video"],
  },
  {
    id: "dominio",
    kicker: "Scelto dal 78% · -€100",
    name: "Dominio",
    oldPrice: 500,
    price: 400,
    unit: "Solo €40 / video · 10 Video",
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
    eyebrow: "MAX 2 ATTIVITÀ PER COMUNE · CONSEGNA 48H",
    headline: "Sei un professionista, non un tiktoker. Smetti di regalare clienti a chi vale meno di te.",
    lead: "Ogni settimana clienti della tua città prenotano dal collega meno bravo solo perché lui compare sul loro telefono e tu no.",
    reelHeading: "Chi compare meglio, incassa di più.",
    compareHeading: "O paghi €1.200/mese per sembrare ridicolo, o scegli Vaetrix.",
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
    eyebrow: "SOLO PER FISIOTERAPISTI · MAX 2 STUDI PER COMUNE",
    headline: "Curi il corpo delle persone, non fai balletti per l’algoritmo.",
    lead: "Mentre lavori al lettino, chi ha mal di schiena nella tua città prenota dal centro che compare per primo sul suo telefono. Noi invertiamo il gioco in 48 ore.",
    reelHeading: "Autorità clinica. Zero imbarazzo in camera.",
    compareHeading: "Basta agenzie da €1.200/mese. Un ciclo di sedute ripaga 10 video.",
    defaultSector: "Fisioterapia / Osteopatia",
    placeholderName: "Es. Studio Fisio Como",
    reels: [
      { kind: "photo", tag: "VALUTAZIONE", duration: "00:38", loc: "VIA 5 GIORNATE 72 · COMO", sector: "Fisioterapia / Osteopatia", title: "Schiena & Cervicale", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cervicale bloccata o mal di schiena ogni settimana?”" }, { tc: "00:18", text: "“In Via Cinque Giornate 72 partiamo dalla causa vera.”" }, { tc: "00:31", text: "“Scrivici su WhatsApp per gli orari liberi.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:34", loc: "CANTÙ · GOOGLE MAPS", sector: "Fisioterapia / Osteopatia", title: "Recensioni Pazienti", bigQuote: "“Dopo 6 mesi fermo, in 4 sedute sono tornato a correre.”", subMeta: "4,9 ★ Google", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Oltre 100 pazienti a 5 stelle su Google.”" }, { tc: "00:16", text: "“Percorso chiaro fin dalla prima valutazione.”" }, { tc: "00:28", text: "“Prenota ora in un messaggio.”" }] },
      { kind: "kinetic", tag: "HOOK & TV", duration: "00:32", loc: "9:16 + 16:9", sector: "Fisioterapia / Osteopatia", title: "Stop Antinfiammatori", bigQuote: "Collo bloccato tre mattine a settimana?", subMeta: "Reels + TV Sala d’Attesa", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“L’antinfiammatorio copre il segnale, non risolve.”" }, { tc: "00:16", text: "“Fisioterapia, osteopatia e postura su misura.”" }, { tc: "00:26", text: "“Blocca la tua valutazione questa settimana.”" }] },
    ],
  },
  dentisti: {
    eyebrow: "SOLO PER STUDI DENTISTICI · MAX 2 PER COMUNE",
    headline: "Sei un medico, non un tiktoker. Ma i pazienti ti giudicano online prima di chiamare.",
    lead: "Ogni mese perdi prime visite su allineatori e impianti a favore dello studio meno bravo ma più visibile. Noi sistemiamo la tua immagine in 48 ore senza fermare la poltrona.",
    reelHeading: "Immagine da clinica leader, non da televendita.",
    compareHeading: "Un solo paziente su impianti o allineatori ripaga 6 volte il pacchetto.",
    defaultSector: "Studio Dentistico",
    placeholderName: "Es. Studio Dentistico Rossi",
    reels: [
      { kind: "photo", tag: "DOVE SIAMO", duration: "00:36", loc: "VIA RECCHI 7 · COMO", sector: "Studio Dentistico", title: "Studio & Prima Visita", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Studio dentistico chiaro sui tempi a Como? Via Recchi 7.”" }, { tc: "00:17", text: "“Igiene, allineatori e prima visita senza fretta.”" }, { tc: "00:29", text: "“Prenota su WhatsApp questa settimana.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:35", loc: "CANTÙ · GOOGLE MAPS", sector: "Studio Dentistico", title: "Recensioni Pazienti", bigQuote: "“Puntuali, chiarissimi sul preventivo e zero dolore.”", subMeta: "5,0 ★ Google", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Ecco perché i pazienti scelgono il nostro studio.”" }, { tc: "00:17", text: "“Trasparenza totale prima di ogni trattamento.”" }, { tc: "00:29", text: "“Fissa la prima visita in segreteria.”" }] },
      { kind: "kinetic", tag: "ALLINEATORI", duration: "00:34", loc: "9:16 + 16:9 TV", sector: "Studio Dentistico", title: "Prima Visita Senza Ansia", bigQuote: "Rimandi il controllo da mesi per paura di fretta o sorprese?", subMeta: "Reels + TV Reception", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“La prima visita serve a spiegarti tutto con calma.”" }, { tc: "00:15", text: "“Preventivo scritto e tempi certi dal giorno uno.”" }, { tc: "00:27", text: "“Scrivici ora per fissare il controllo.”" }] },
    ],
  },
  estetica: {
    eyebrow: "SOLO PER CENTRI ESTETICI · MAX 2 PER COMUNE",
    headline: "Vendi bellezza di fascia alta. Un profilo spento ti fa sembrare low-cost.",
    lead: "Hai cabine libere dal martedì al giovedì mentre le clienti della tua zona prenotano altrove. Video magnetici + Ads entro 8 km: riempi l’agenda senza filmarti.",
    reelHeading: "Le clienti scelgono con gli occhi prima di scrivere.",
    compareHeading: "Due pacchetti viso venduti ripagano 10 video.",
    defaultSector: "Centro Estetico / Benessere",
    placeholderName: "Es. Centro Estetico Luce",
    reels: [
      { kind: "photo", tag: "SKINCARE", duration: "00:32", loc: "VIA BORSIERI 15 · COMO", sector: "Centro Estetico / Benessere", title: "Percorso Viso Glow", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Pelle rigenerata già dalla prima seduta a Como.”" }, { tc: "00:15", text: "“Protocolli su misura in Via Borsieri 15.”" }, { tc: "00:26", text: "“4 posti liberi questa settimana: scrivici.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:34", loc: "COMO · GOOGLE MAPS", sector: "Centro Estetico / Benessere", title: "Recensioni Clienti", bigQuote: "“Risultati veri sul viso già dalla seconda seduta.”", subMeta: "4,9 ★ Google", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Laser, viso e rimodellamento in ambiente riservato.”" }, { tc: "00:16", text: "“Valutato 4,9 stelle dalle clienti di Como.”" }, { tc: "00:27", text: "“Prenota la consulenza su WhatsApp.”" }] },
      { kind: "kinetic", tag: "MAR–GIO", duration: "00:30", loc: "ADS META 8 KM", sector: "Centro Estetico / Benessere", title: "Offerta Infrasettimanale", bigQuote: "4 slot dedicati mar–gio sul percorso viso.", subMeta: "Pronto per Meta Ads", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Un’ora libera tra martedì e giovedì?”" }, { tc: "00:14", text: "“Formula dedicata sui trattamenti viso e corpo.”" }, { tc: "00:24", text: "“Blocca l’orario in DM adesso.”" }] },
    ],
  },
  saloni: {
    eyebrow: "SOLO PER SALONI & BARBER · MAX 2 PER COMUNE",
    headline: "Sei un maestro con le forbici, non un videomaker a fine turno.",
    lead: "Il salone meno bravo di te lavora pieno solo perché compare ogni settimana sul telefono delle tue clienti. Riprenditi la tua zona in 48 ore senza toccare una telecamera.",
    reelHeading: "Fai vedere il tuo livello prima che entrino.",
    compareHeading: "Tre clienti colore ripagano 10 video pronti.",
    defaultSector: "Parrucchiere / Barber",
    placeholderName: "Es. Atelier Capelli",
    reels: [
      { kind: "photo", tag: "HAIR SALON", duration: "00:30", loc: "VIA AUGUADRI 10 · COMO", sector: "Parrucchiere / Barber", title: "Colore & Balayage", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Nuova luce ai capelli senza rovinarli.”" }, { tc: "00:14", text: "“Slot dedicati mar–gio in Via Auguadri 10.”" }, { tc: "00:24", text: "“Prenota su WhatsApp questa settimana.”" }] },
      { kind: "photo", tag: "BARBER", duration: "00:28", loc: "V.LE G. CESARE 7 · COMO", sector: "Parrucchiere / Barber", title: "Taglio & Barba", img: "assets/preview-barber.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Sfumatura precisa e barba al millimetro.”" }, { tc: "00:13", text: "“Viale Giulio Cesare 7 — zero attese.”" }, { tc: "00:22", text: "“Blocca il posto prima del weekend.”" }] },
      { kind: "review", tag: "5 STELLE", duration: "00:32", loc: "CANTÙ · GOOGLE MAPS", sector: "Parrucchiere / Barber", title: "Recensioni Salone", bigQuote: "“Primo salone dove mi ascoltano davvero sul colore.”", subMeta: "4,9 ★ Google", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Consulenza colore su misura per il tuo capello.”" }, { tc: "00:15", text: "“Ricostruzione visibile in una sola seduta.”" }, { tc: "00:25", text: "“Scrivici ora per fissare.”" }] },
    ],
  },
  tatuatori: {
    eyebrow: "SOLO PER STUDI TATTOO · MAX 2 PER COMUNE",
    headline: "Il tuo lavoro è arte sulla pelle. Smetti di venderlo con storie scritte in fretta.",
    lead: "Una storia “agenda aperta” sparisce in 24 ore. Video puliti e Ads locali attirano chi paga il tuo stile senza trattare sul prezzo.",
    reelHeading: "Zero cliché. Solo clienti che apprezzano il tuo stile.",
    compareHeading: "Un solo tatuaggio medio ripaga tutti e 10 i video.",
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
    const hTrig = document.getElementById("hero-card-trigger");
    if (hImg) { hImg.src = assetUrl(heroReel.img); hImg.alt = heroReel.title; }
    if (heroReel.videoSrc && hTrig) {
      hTrig.classList.add("is-live-video");
      const hv = document.createElement("video");
      hv.src = assetUrl(heroReel.videoSrc);
      hv.poster = assetUrl(heroReel.img);
      hv.autoplay = true;
      hv.muted = true;
      hv.loop = true;
      hv.playsInline = true;
      hv.setAttribute("muted", "");
      hv.setAttribute("playsinline", "");
      hv.preload = "metadata";
      hv.setAttribute("aria-hidden", "true");
      if (hImg) {
        hImg.hidden = true;
        hTrig.insertBefore(hv, hImg);
      } else {
        hTrig.prepend(hv);
      }
      hv.play().catch(() => {
        hv.hidden = true;
        if (hImg) hImg.hidden = false;
      });
    }
    setText("hero-card-tag", heroReel.tag);
    setText("hero-card-time", heroReel.duration);
    setText("hero-card-loc", heroReel.loc);
    setText("hero-card-title", heroReel.title);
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
      const hasLiveVideo = Boolean(r.videoSrc);
      card.className = `reel-card${kind === "review" ? " reel-card-review" : ""}${kind === "kinetic" ? " reel-card-kinetic" : ""}${hasLiveVideo ? " is-live-video" : ""}`;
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
      } else if (hasLiveVideo) {
        card.innerHTML = `
          <video class="reel-video" src="${assetUrl(r.videoSrc)}" poster="${assetUrl(r.img)}" autoplay muted loop playsinline preload="metadata"></video>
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

  // Modal Player (Real 1080p/720p Audio Video + Editorial Preview Fallback)
  const modal = document.getElementById("reel-modal");
  const playerBox = modal ? modal.querySelector(".player") : null;
  const pImg = document.getElementById("player-img");
  const pVid = document.getElementById("player-video");
  const pLoc = document.getElementById("player-loc");
  const pSector = document.getElementById("player-sector");
  const pTc = document.getElementById("player-tc");
  const pCap = document.getElementById("player-caption");
  const pToggle = document.getElementById("player-toggle");
  const pBars = document.querySelectorAll("#player-bars i");
  const pNav = modal ? modal.querySelector(".player-nav") : null;
  const pBottom = modal ? modal.querySelector(".player-bottom") : null;

  const pMute = document.createElement("button");
  pMute.type = "button";
  pMute.className = "p-btn p-btn-mute";
  pMute.textContent = "Audio ON";
  pMute.hidden = true;
  if (pNav && document.getElementById("player-next")) {
    pNav.insertBefore(pMute, document.getElementById("player-next"));
  }

  const pIgLink = document.createElement("a");
  pIgLink.className = "player-ig-link";
  pIgLink.target = "_blank";
  pIgLink.rel = "noopener noreferrer";
  pIgLink.textContent = "Vedi pubblicato su @vaetrixita ↗";
  pIgLink.hidden = true;
  if (pBottom) pBottom.appendChild(pIgLink);

  let curReel = 0, curLine = 0, playing = true, timer = null;

  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    return `00:${String(s).padStart(2, "0")}`;
  };

  function syncMuteUI() {
    pMute.textContent = pVid.muted ? "Muto" : "Audio ON";
    pMute.classList.toggle("is-muted", pVid.muted);
  }

  pVid.addEventListener("timeupdate", () => {
    const r = v.reels[curReel];
    if (!r || !r.videoSrc || modal.hidden) return;
    const dur = pVid.duration || 12;
    const pct = Math.min(100, (pVid.currentTime / dur) * 100);
    if (pBars[0]) pBars[0].style.width = `${pct}%`;
    pTc.textContent = `${fmtTime(pVid.currentTime)} / ${fmtTime(dur)}`;
  });

  function renderLine() {
    const r = v.reels[curReel];
    const line = r.lines[curLine];
    pTc.textContent = `${line.tc} / ${r.duration}`;
    pCap.textContent = line.text;
    pBars.forEach((b, i) => { b.style.width = i <= curLine ? "100%" : "0%"; });
  }
  function startLoop() {
    if (timer) window.clearInterval(timer);
    const r = v.reels[curReel];
    playing = true;
    pToggle.textContent = "Pausa";
    if (r && r.videoSrc) {
      pVid.play().catch(() => {});
      return;
    }
    timer = window.setInterval(() => { curLine = (curLine + 1) % v.reels[curReel].lines.length; renderLine(); }, 3000);
  }
  function stopLoop() {
    if (timer) window.clearInterval(timer);
    timer = null;
    playing = false;
    pToggle.textContent = "Riprendi";
    if (v.reels[curReel] && v.reels[curReel].videoSrc) pVid.pause();
  }
  function loadReel(idx) {
    if (timer) { window.clearInterval(timer); timer = null; }
    curReel = (idx + v.reels.length) % v.reels.length;
    curLine = 0;
    const r = v.reels[curReel];
    pLoc.textContent = r.loc;
    pSector.textContent = r.sector;
    if (r.videoSrc) {
      if (playerBox) playerBox.classList.add("is-live-video");
      if (pNav) pNav.classList.add("has-mute");
      pImg.hidden = true;
      pCap.hidden = true;
      pMute.hidden = false;
      pVid.hidden = false;
      pVid.poster = assetUrl(r.img);
      pVid.src = assetUrl(r.videoSrc);
      pVid.currentTime = 0;
      pVid.muted = false;
      syncMuteUI();
      if (pBars[0]) pBars[0].style.width = "0%";
      pTc.textContent = `00:00 / ${r.duration}`;
      pIgLink.hidden = !r.igUrl;
      if (r.igUrl) pIgLink.href = r.igUrl;
      playing = true;
      pToggle.textContent = "Pausa";
      const playPromise = pVid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          pVid.muted = true;
          syncMuteUI();
          pVid.play().catch(() => {});
        });
      }
    } else {
      if (playerBox) playerBox.classList.remove("is-live-video");
      if (pNav) pNav.classList.remove("has-mute");
      pVid.pause();
      pVid.removeAttribute("src");
      pVid.hidden = true;
      pMute.hidden = true;
      pIgLink.hidden = true;
      pCap.hidden = false;
      pImg.hidden = false;
      pImg.src = assetUrl(r.img);
      pImg.alt = r.title;
      renderLine();
      startLoop();
    }
  }
  function openPlayer(idx) { modal.hidden = false; document.body.style.overflow = "hidden"; loadReel(idx); }
  function closePlayer() { stopLoop(); pVid.pause(); pVid.muted = true; modal.hidden = true; document.body.style.overflow = ""; }

  pMute.addEventListener("click", () => {
    pVid.muted = !pVid.muted;
    syncMuteUI();
    if (!pVid.muted && pVid.paused) { playing = true; pToggle.textContent = "Pausa"; pVid.play().catch(() => {}); }
  });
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
  const optExpressPrice = optExpress ? optExpress.closest(".addon")?.querySelector(".addon-val") : null;
  const optTv = document.getElementById("opt-tv");
  const optTvPrice = document.getElementById("opt-tv-price");
  const btnStripe = document.getElementById("btn-stripe");
  const btnEmail = document.getElementById("btn-email");
  const sumBtns = btnStripe ? btnStripe.parentElement : null;

  // Promote live Stripe Checkout as primary CTA when Payment Links are configured
  let btnStripeAds = null;
  let sumFoot = null;
  if (btnStripe && sumBtns && Object.values(VETRIX_CONFIG.stripeLinks).some(Boolean)) {
    btnStripe.classList.remove("btn-ivory");
    btnStripe.classList.add("btn-gold");
    if (btnEmail) {
      btnEmail.classList.remove("btn-gold");
      btnEmail.classList.add("btn-ivory");
      btnEmail.textContent = "Oppure blocca via Email →";
    }
    sumBtns.prepend(btnStripe);

    btnStripeAds = document.createElement("a");
    btnStripeAds.id = "btn-stripe-ads";
    btnStripeAds.className = "btn btn-outline-dark btn-full";
    btnStripeAds.target = "_blank";
    btnStripeAds.rel = "noopener noreferrer";
    btnStripeAds.hidden = true;
    btnStripe.insertAdjacentElement("afterend", btnStripeAds);

    sumFoot = document.createElement("p");
    sumFoot.className = "sum-foot";
    sumBtns.insertAdjacentElement("afterend", sumFoot);
  }

  function buildStripeUrl(baseUrl, planTag) {
    if (!baseUrl) return "#";
    try {
      const u = new URL(baseUrl);
      u.searchParams.set("locale", "it");
      const contact = (document.getElementById("f-contact")?.value || "").trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
        u.searchParams.set("prefilled_email", contact);
      }
      const rawName = (document.getElementById("f-name")?.value || "").trim();
      const slug = rawName
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40);
      const ref = [verticalKey, planTag, slug].filter(Boolean).join("_").slice(0, 120);
      if (ref) u.searchParams.set("client_reference_id", ref);
      return u.toString();
    } catch {
      return baseUrl;
    }
  }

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
    const includesExpress = plan.id === "scala";

    if (includesExpress) {
      optExpress.checked = true; optExpress.disabled = true;
      if (optExpressPrice) { optExpressPrice.textContent = "Incluso"; optExpressPrice.classList.add("addon-free"); }
    } else {
      if (optExpress.disabled) { optExpress.disabled = false; optExpress.checked = false; }
      if (optExpressPrice) { optExpressPrice.textContent = "+€20"; optExpressPrice.classList.remove("addon-free"); }
    }

    if (plan.includesTv) {
      optTv.checked = true; optTv.disabled = true;
      optTvPrice.textContent = "Incluso"; optTvPrice.classList.add("addon-free");
    } else {
      if (optTv.disabled) { optTv.disabled = false; optTv.checked = false; }
      optTvPrice.textContent = "+€15"; optTvPrice.classList.remove("addon-free");
    }

    const expOn = !includesExpress && optExpress.checked;
    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const expCost = expOn ? 20 : 0;
    const isBundle = orderMode === "monthly" && plan.id === "crescita" && adsOn;
    const adsCost = adsOn ? (isBundle ? 210 : 250) : 0;
    const total = plan.price + tvCost + expCost + adsCost;

    setText("sum-title", isBundle ? "Agenda Piena · 8 Video + Ads" : `${plan.name} · ${plan.kicker.split(" · ")[0]}`);
    setText("sum-sub", isBundle ? "Bundle risparmio -€40/m · Zero vincoli" : plan.unit);
    setText("sum-base", `€${plan.price}${orderMode === "monthly" ? "/m" : ""}`);
    document.getElementById("sum-ads-row").hidden = !adsOn;
    setText("sum-ads-val", isBundle ? "+€210/m (Bundle €550)" : "+€250/m");
    document.getElementById("sum-exp-row").hidden = !expOn;
    document.getElementById("sum-tv-row").hidden = tvCost === 0;
    document.getElementById("sum-save-row").hidden = plan.saving <= 0;
    setText("sum-save", `-€${plan.saving}`);
    setText("sum-eta", expOn || includesExpress ? "Express 24h" : plan.eta);
    setText("sum-total", `€${total}${orderMode === "monthly" ? "/m" : ""}`);

    if (btnStripe) {
      const linkKey = isBundle ? "bundle_ads" : plan.id;
      const baseUrl = VETRIX_CONFIG.stripeLinks[linkKey] || "";
      if (baseUrl) {
        const checkoutPrice = isBundle ? "€550/m" : `€${plan.price}${orderMode === "monthly" ? "/m" : ""}`;
        btnStripe.hidden = false;
        btnStripe.href = buildStripeUrl(baseUrl, linkKey);
        btnStripe.textContent = `Paga ora con carta · ${checkoutPrice} →`;
      } else {
        btnStripe.hidden = true;
      }

      if (btnStripeAds) {
        const showSeparateAds = adsOn && orderMode === "onetime" && Boolean(VETRIX_CONFIG.stripeLinks.ads_addon);
        btnStripeAds.hidden = !showSeparateAds;
        if (showSeparateAds) {
          btnStripeAds.href = buildStripeUrl(VETRIX_CONFIG.stripeLinks.ads_addon, "ads_addon");
          btnStripeAds.textContent = "Attiva anche Ads Locali · €250/m →";
        }
      }

      if (sumFoot) {
        const checkoutOptional = [];
        if (adsOn && orderMode === "monthly" && !isBundle) checkoutOptional.push("Ads Locali (+€250/m)");
        if (expOn) checkoutOptional.push("Express 24h (+€20)");
        if (tvCost > 0) checkoutOptional.push("Formato 16:9 TV (+€15)");

        if (checkoutOptional.length > 0) {
          sumFoot.textContent = `Spunta ${checkoutOptional.join(" e ")} al checkout Stripe · Carta, Apple Pay, Google Pay.`;
        } else if (adsOn && orderMode === "onetime") {
          sumFoot.textContent = "Video una tantum e Ads mensili si attivano dai 2 link sopra · Carta, Apple Pay, Google Pay.";
        } else {
          sumFoot.textContent = "Checkout sicuro Stripe · Carta, Apple Pay, Google Pay · Approvi gli script prima.";
        }
      }
    }
  }

  optAds.addEventListener("change", updateSummary);
  optExpress.addEventListener("change", updateSummary);
  optTv.addEventListener("change", updateSummary);
  ["f-name", "f-contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateSummary);
  });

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
    const includesExpress = plan.id === "scala";
    const adsOn = optAds.checked, expOn = !includesExpress && optExpress.checked;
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
        `Express 24h: ${includesExpress || expOn ? "Sì" : "No"} | 16:9 TV: ${plan.includesTv || tvCost ? "Sì" : "No"}`,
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
