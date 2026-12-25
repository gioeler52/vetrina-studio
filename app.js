/* ==========================================================================
   VETRIX — Dynamic Multi-Vertical Engine + Pricing Toggle + Ads UGC
   Un unico file gestisce la Home e le 5 landing verticali:
   /dentisti/  /fisioterapisti/  /estetica/  /saloni/  /tatuatori/
   ========================================================================== */

const VETRIX_CONFIG = {
  brandName: "VAETRIX",
  contactEmail: "vaetrix.rix@gmail.com",
  instagramHandle: "",
  whatsappNumber: "",
  legalLine: "VAETRIX · Produzione video verticali e Ads locali.",
  stripeLinks: {
    prova: "",
    start: "",
    pro: "",
    dominio: "",
    presenza: "",
    crescita: "",
    dominio_m: "",
    scala: "",
  },
};

const PLANS_ONETIME = [
  {
    id: "prova",
    kicker: "Test Senza Rischi",
    name: "Prova · 1 Video",
    desc: "Vedi la resa reale sul tuo studio. 100% scalabile sul pacchetto da 10 entro 14 giorni.",
    oldPrice: 80,
    price: 50,
    unit: "1 video Full HD · €50 / video",
    saving: 30,
    eta: "Consegna garantita: 48 ore",
    includesTv: false,
    featured: false,
    cta: "Prova 1 video — €50",
    features: [
      "1 video verticale Full HD (30–45 sec)",
      "Script persuasivo sulla tua via e servizi",
      "Montaggio serrato + sottotitoli puliti",
      "Schermata finale con contatti diretti",
      "1 revisione inclusa · Consegna 48 ore",
      "100% scalabile se passi al Dominio entro 14gg",
    ],
  },
  {
    id: "start",
    kicker: "Ingresso Rapido · Risparmi €21",
    name: "Start · 3 Video",
    desc: "Tre video al posto di €150 li paghi €129: chi sei, cosa fai e come prenotare.",
    oldPrice: 150,
    price: 129,
    unit: "3 video Full HD · €43 / video",
    saving: 21,
    eta: "Consegna garantita: 72 ore",
    includesTv: false,
    featured: false,
    cta: "Scegli 3 video — €129",
    features: [
      "3 video verticali Full HD (30–45 sec)",
      "Trio fissato in alto: Studio + Servizio + Offerta",
      "3 copertine coordinate per il profilo Instagram",
      "Sottotitoli con i colori della tua attività",
      "1 revisione per video · Consegna 72 ore",
    ],
  },
  {
    id: "pro",
    kicker: "Copertura Mensile",
    name: "Pro · 5 Video",
    desc: "Cinque uscite su misura per social e schermo in reception con il tuo logo.",
    oldPrice: null,
    price: 229,
    unit: "5 video Full HD · €45,80 / video",
    saving: 21,
    eta: "Consegna: 3–4 giorni lavorativi",
    includesTv: true,
    featured: false,
    cta: "Scegli 5 video — €229",
    features: [
      "5 video Full HD (30–60 sec) con piano uscite",
      "Doppio formato: 9:16 social + 16:9 TV reception",
      "5 copertine coordinate pronte da pubblicare",
      "Integrazione logo e foto del locale",
      "2 revisioni per video · Consegna 4 giorni",
    ],
  },
  {
    id: "dominio",
    kicker: "Più Scelto · Risparmi €100",
    name: "Dominio · 10 Video",
    desc: "Con €171 in più rispetto al Pro raddoppi i video e prendi 4 bonus inclusi gratis.",
    oldPrice: 500,
    price: 400,
    unit: "10 video Full HD · solo €40 / video",
    saving: 100,
    eta: "Consegna prioritaria: 4 giorni",
    includesTv: true,
    featured: true,
    cta: "Blocca 10 video — €400",
    features: [
      "10 video Full HD (copri 2–3 mesi di social)",
      "BONUS: 3 video dalle tue vere Recensioni Google 5★",
      "BONUS: Versione 16:9 per TV sala d’attesa e sito",
      "BONUS: 10 copertine + testi caption pronti",
      "BONUS: Esclusiva prioritaria nel tuo comune",
      "2 revisioni per video · Priorità di consegna",
    ],
  },
];

const PLANS_MONTHLY = [
  {
    id: "presenza",
    kicker: "1 Video a Settimana",
    name: "Presenza · 4/mese",
    desc: "Profilo sempre vivo tutto l’anno senza muovere un dito. Disdici quando vuoi.",
    oldPrice: null,
    price: 190,
    unit: "4 video/mese · €47,50 / video",
    saving: 10,
    eta: "1 video pronto ogni settimana",
    includesTv: false,
    featured: false,
    cta: "Attiva 4/mese — €190",
    features: [
      "4 video verticali nuovi ogni mese",
      "Script stagionali + offerte del periodo",
      "Sottotitoli curati e copertine feed",
      "Nessun vincolo · Disdici con un messaggio",
    ],
  },
  {
    id: "crescita",
    kicker: "2 Video a Settimana",
    name: "Crescita · 8/mese",
    desc: "Presenza costante su Reels, TikTok e Google Maps con doppio formato TV incluso.",
    oldPrice: null,
    price: 340,
    unit: "8 video/mese · €42,50 / video",
    saving: 60,
    eta: "2 video pronti ogni settimana",
    includesTv: true,
    featured: false,
    cta: "Attiva 8/mese — €340",
    features: [
      "8 video Full HD nuovi ogni mese",
      "Doppio formato 9:16 social + 16:9 TV",
      "8 copertine + caption pronte ogni mese",
      "2 revisioni per video · Zero vincoli",
    ],
  },
  {
    id: "dominio_m",
    kicker: "Più Scelto · 3 a Settimana",
    name: "Dominio · 12/mese",
    desc: "Con €110 in più rispetto agli 8 video prendi il 50% di video in più e l’esclusiva di zona.",
    oldPrice: 540,
    price: 450,
    unit: "12 video/mese · solo €37,50 / video",
    saving: 90,
    eta: "3 video pronti ogni settimana",
    includesTv: true,
    featured: true,
    cta: "Blocca 12/mese — €450",
    features: [
      "12 video Full HD nuovi ogni mese",
      "BONUS: 3 Video Recensioni Google 5★ / mese",
      "BONUS: Doppio formato 9:16 + 16:9 TV",
      "BONUS: Esclusiva max 2 studi nel tuo comune",
      "Consegna prioritaria · Zero vincoli annuali",
    ],
  },
  {
    id: "scala",
    kicker: "5 a Settimana · Multi-Sede",
    name: "Scala · 20/mese",
    desc: "Per cliniche strutturate, centri grandi o chi spinge forte con Meta & TikTok Ads.",
    oldPrice: null,
    price: 690,
    unit: "20 video/mese · solo €34,50 / video",
    saving: 160,
    eta: "Consegna settimanale + priorità 24h",
    includesTv: true,
    featured: false,
    cta: "Attiva 20/mese — €690",
    features: [
      "20 video Full HD nuovi ogni mese",
      "Varianti hook multiple per test Ads locali",
      "Doppio formato 9:16 + 16:9 + copertine",
      "Priorità consegna 24h · Multi-sede incluso",
    ],
  },
];

const VERTICALS = {
  all: {
    eyebrow: "VAETRIX · PRODUZIONE VIDEO VERTICALI & ADS LOCALI",
    headline: "Stanco di pagare €1.200/mese per fare balletti imbarazzanti davanti allo smartphone?",
    lead: "Con Vaetrix non muovi un dito. Non ti filmi. Non scrivi una parola. Produciamo video verticali di altissima qualità e campagne Ads locali su misura per chi lavora con le persone e con il corpo. Pronti in 48 ore.",
    reelHeading: "Esempi reali per i 5 settori che serviamo.",
    compareHeading: "Agenzie da €1.200/mese contro Vaetrix: la differenza è netta.",
    compareLead: "Mentre tu lavori dieci ore al giorno, lo studio nella via accanto ti porta via i clienti con due Reel fatti bene. Noi ribaltiamo la partita in 48 ore.",
    oldRole: "Studi locali e PMI",
    defaultSector: "Studio Dentistico",
    placeholderName: "Es. Studio Dentistico Cavour",
    placeholderTopics: "Es. Prima visita, trattamenti principali, orari, prenotazione WhatsApp...",
    formats: [
      { num: "01", tag: "Profilo + Google Maps", title: "Il Video “Dove Siamo & Perché Noi”", desc: "In 35 secondi spiega chiaramente dove ti trovi (via esatta in sovrimpressione), cosa fai meglio e come prenotare.", example: "“Cerchi uno studio curato a Como senza liste d’attesa infinite? Siamo in Via Fratelli Recchi 7...”" },
      { num: "02", tag: "Fiducia immediata", title: "Video Recensioni Google 5 Stelle", desc: "Prendiamo le tue vere recensioni a 5 stelle ferme su Google Maps e le trasformiamo in video magnetici che chiudono ogni dubbio.", example: "“Ecco cosa racconta chi è passato nel nostro studio questo mese...”" },
      { num: "03", tag: "Agenda piena", title: "Promo & Apertura Slot", desc: "Fatti per riempire i buchi martedì–giovedì, lanciare trattamenti ad alto margine o aprire le prenotazioni del mese.", example: "“Abbiamo ancora 4 posti liberi questa settimana per la valutazione iniziale...”" },
      { num: "04", tag: "Upsell in sede", title: "Formato TV Sala d’Attesa (16:9)", desc: "Mentre il cliente aspetta cinque minuti in reception, scopre gli altri servizi ad alto margine che offri e te li chiede da solo.", example: "Un solo trattamento extra venduto in reception ripaga tutti e 10 i video." },
    ],
    reels: [
      { tag: "DENTISTI", duration: "00:36", loc: "VIA FRATELLI RECCHI 7 · COMO", sector: "Studio Dentistico", title: "Presentazione + Prima Visita", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cerchi uno studio dentistico a Como con tempi chiari e prima visita senza fretta? Siamo in Via Fratelli Recchi 7.”" }, { tc: "00:17", text: "“Dall’igiene orale agli allineatori trasparenti, ogni percorso parte da un preventivo trasparente.”" }, { tc: "00:29", text: "“Scrivici su WhatsApp per fissare il tuo orario questa settimana.”" }] },
      { tag: "FISIOTERAPIA", duration: "00:38", loc: "VIA CINQUE GIORNATE 72 · COMO", sector: "Fisioterapia / Osteopatia", title: "Cervicale & Mal di Schiena", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cervicale bloccata a fine giornata o lombare che torna ogni mese? Aspettare che passi non funziona.”" }, { tc: "00:18", text: "“In Via Cinque Giornate 72 partiamo dalla valutazione posturale per risolvere la causa, non il sintomo.”" }, { tc: "00:31", text: "“Prenota la valutazione iniziale in un messaggio WhatsApp.”" }] },
      { tag: "ESTETICA", duration: "00:32", loc: "VIA BORSIERI 15 · COMO", sector: "Centro Estetico / Benessere", title: "Skincare & Percorsi Viso", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Se a Como cerchi un centro estetico dove vedi la differenza già dalla prima seduta, salva questo video.”" }, { tc: "00:15", text: "“In Via Borsieri 15 costruiamo percorsi viso e corpo mirati — zero trattamenti copia-incolla.”" }, { tc: "00:26", text: "“Scrivici in DM: questa settimana ci sono ancora 4 slot disponibili.”" }] },
      { tag: "SALONI", duration: "00:30", loc: "VIA AUGUADRI 10 · COMO", sector: "Parrucchiere / Barber", title: "Colore & Slot Infrasettimanali", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Voglia di dare luce nuova ai capelli senza stravolgere il tuo stile? Passa in Via Auguadri 10.”" }, { tc: "00:14", text: "“Dal martedì al giovedì dedichiamo consulenza colore e ricostruzione personalizzata.”" }, { tc: "00:24", text: "“Blocca il tuo posto questa settimana con un messaggio.”" }] },
      { tag: "TATUATORI", duration: "00:34", loc: "VIA ANZANI 39 · COMO", sector: "Studio Tatuaggi / Piercing", title: "Apertura Booking del Mese", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Agenda del mese ufficialmente aperta nello studio di Via Anzani 39 a Como.”" }, { tc: "00:16", text: "“Progetti fine-line e custom: ogni tatuaggio parte da una consulenza su zona, proporzioni e igiene.”" }, { tc: "00:27", text: "“Mandaci idea e dimensioni in DM prima che chiudano gli slot.”" }] },
    ],
  },

  fisioterapisti: {
    eyebrow: "VAETRIX · PER STUDI DI FISIOTERAPIA E OSTEOPATIA",
    headline: "Stanco di pagare €1.200/mese ad agenzie che ti fanno fare balletti imbarazzanti davanti allo smartphone?",
    lead: "Lavori dieci ore al giorno col corpo e con i pazienti. Con Vaetrix non muovi un dito: non ti filmi, non scrivi una riga. Produciamo video verticali autorevoli e campagne Ads locali per portare nuove valutazioni nel tuo studio in 48 ore.",
    reelHeading: "Solo formati costruiti per studi di fisioterapia e osteopatia.",
    compareHeading: "Mentre sei al lettino, il centro nella via accanto si prende chi cerca “fisioterapista” su Google.",
    compareLead: "Chi ha male alla schiena o alla cervicale guarda 3 profili in 30 secondi e chiama quello che sembra più chiaro e affidabile. Noi ti rendiamo quel profilo senza toglierti 5 minuti di lavoro.",
    defaultSector: "Fisioterapia / Osteopatia",
    placeholderName: "Es. Studio Fisioterapia & Osteopatia Como",
    placeholderTopics: "Es. Mal di schiena, cervicale, recupero sportivi, valutazione posturale, orari...",
    formats: [
      { num: "01", tag: "Dolore → Prenotazione", title: "Video “Cervicale, Schiena & Postura”", desc: "Intercettiamo esattamente chi ha dolore oggi nella tua città con un video chiaro di 35 secondi e la tua via esatta in sovrimpressione.", example: "“Ti svegli già con la cervicale rigida? Ecco quando serve davvero una valutazione...”" },
      { num: "02", tag: "Fiducia medica", title: "Video Recensioni Reali 5 Stelle", desc: "Trasformiamo le recensioni dei tuoi pazienti guariti su Google Maps in video puliti e autorevoli che eliminano ogni esitazione.", example: "“Dopo mesi di dolore lombare, ecco cosa racconta chi ha seguito il percorso in studio...”" },
      { num: "03", tag: "Target Sportivi", title: "Recupero Infortuni & Osteopatia", desc: "Video mirati per runner, palestre e sportivi locali della tua provincia: spiegazioni secche, zero burocrazia, prenotazione diretta.", example: "“Dolore al ginocchio o alla spalla quando ti alleni? Non aspettare di fermarti del tutto...”" },
      { num: "04", tag: "Monitor Studio 16:9", title: "Video per lo Schermo in Sala d’Attesa", desc: "Mentre il paziente aspetta 5 minuti scopre che fai anche osteopatia, pilates riabilitativo o massoterapia — e prenota il ciclo successivo.", example: "Un solo ciclo da 8 sedute venduto in più ripaga l’intero pacchetto da 10 video." },
    ],
    reels: [
      { kind: "photo", tag: "VALUTAZIONE", duration: "00:38", loc: "VIA CINQUE GIORNATE 72 · COMO", sector: "Fisioterapia / Osteopatia", title: "Mal di Schiena & Cervicale", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cervicale rigida a fine giornata o mal di schiena che torna ogni mese? Aspettare che passi da solo non funziona.”" }, { tc: "00:18", text: "“In Via Cinque Giornate 72 partiamo sempre da una valutazione precisa per trattare la causa vera del dolore.”" }, { tc: "00:31", text: "“Scrivici su WhatsApp per vedere gli orari liberi di questa settimana.”" }] },
      { kind: "review", tag: "RECENSIONI 5★", duration: "00:34", loc: "VIA CASARTELLI 17/A · CANTÙ", sector: "Fisioterapia / Osteopatia", title: "Video Recensioni Google", bigQuote: "“Dopo 6 mesi di dolore lombare, in 4 sedute sono tornato a correre.”", subMeta: "4,9 ★ su Google · Recensione verificata", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Oltre cento pazienti della zona hanno lasciato 5 stelle su Google dopo il loro percorso in studio.”" }, { tc: "00:16", text: "“Dalla prima seduta capisci esattamente cosa ha generato il dolore e in quante settimane torni a muoverti libero.”" }, { tc: "00:28", text: "“Ti aspettiamo in Via Casartelli 17/A: fissa ora la tua valutazione.”" }] },
      { kind: "kinetic", tag: "TV & REELS", duration: "00:32", loc: "VIA FRATELLI RECCHI 9 · COMO", sector: "Fisioterapia / Osteopatia", title: "3 Segnali Che Serve una Valutazione", bigQuote: "Ti svegli già con il collo bloccato tre mattine a settimana?", subMeta: "Formato Hook Virale · 9:16 + 16:9", img: "assets/preview-fisioterapia.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Se ti svegli già con la cervicale rigida tre mattine a settimana, l’antinfiammatorio sta solo coprendo il segnale.”" }, { tc: "00:16", text: "“In Via Fratelli Recchi 9 a Como lavoriamo su postura, osteopatia e recupero mirato.”" }, { tc: "00:26", text: "“Prenota la prima valutazione in un messaggio: rispondiamo in giornata.”" }] },
    ],
  },

  dentisti: {
    eyebrow: "VAETRIX · PER STUDI DENTISTICI E ODONTOIATRIA",
    headline: "Mentre sei alla poltrona, lo studio nella via accanto ti porta via i pazienti con due video fatti bene.",
    lead: "Basta agenzie da €1.500/mese che bloccano lo studio mezza giornata o ti chiedono di fare il creator. Con Vaetrix non fai nulla: produciamo video puliti, autorevoli e conformi alla comunicazione sanitaria, più campagne locali per portare nuove prime visite.",
    reelHeading: "Solo formati pensati per studi dentistici e cliniche odontoiatriche.",
    compareHeading: "Un solo paziente su allineatori o impianti vale €2.500+. Dieci video Vaetrix costano €400.",
    compareLead: "Chi cerca un dentista nella tua città sceglie prima di tutto di fidarsi. Un profilo fermo a foto vecchie regala pazienti agli studi organizzati — noi sistemiamo la tua presenza in 48 ore.",
    defaultSector: "Studio Dentistico",
    placeholderName: "Es. Studio Dentistico Rossi",
    placeholderTopics: "Es. Prima visita senza ansia, allineatori trasparenti, implantologia, igiene, parcheggio...",
    formats: [
      { num: "01", tag: "Prima Visita", title: "Presentazione Studio & Via Esatta", desc: "Video rassicurante e pulito che mostra dove siete, come funziona la prima visita e abbatte l’ansia di chi rimanda da mesi.", example: "“Cerchi uno studio dentistico a Como con tempi chiari e prima visita senza fretta?”" },
      { num: "02", tag: "Trattamenti Richi", title: "Spiegazione Allineatori, Impianti & Igiene", desc: "Contenuti informativi e autorevoli sui trattamenti a maggior margine dello studio, zero toni da televendita.", example: "“Come funziona davvero il percorso con allineatori trasparenti in 3 passaggi chiari...”" },
      { num: "03", tag: "Autorità Locale", title: "Video Recensioni Google 5 Stelle", desc: "Le migliori recensioni dei tuoi pazienti reali trasformate in video brevi pronti per Instagram, Google Maps e Ads locali.", example: "“Cosa apprezzano di più i pazienti che scelgono il nostro studio in Via Fratelli Recchi 7...”" },
      { num: "04", tag: "TV Sala d’Attesa", title: "Loop 16:9 per la Reception", desc: "Mentre il paziente aspetta l’igiene scopre che fate anche sbiancamento, ortodonzia invisibile o estetica dentale.", example: "Un solo piano di cura extra nato in sala d’attesa ripaga 5 volte l’investimento." },
    ],
    reels: [
      { kind: "photo", tag: "DOVE SIAMO", duration: "00:36", loc: "VIA FRATELLI RECCHI 7 · COMO", sector: "Studio Dentistico", title: "Presentazione Studio (2 Volti)", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Cerchi uno studio dentistico a Como dove tempi, prima visita e piano di cura sono chiari fin dal primo minuto?”" }, { tc: "00:17", text: "“Siamo in Via Fratelli Recchi 7: dall’igiene orale agli allineatori trasparenti, ogni visita parte da un ascolto senza fretta.”" }, { tc: "00:29", text: "“Scrivici su WhatsApp o chiama in segreteria per prenotare questa settimana.”" }] },
      { kind: "review", tag: "RECENSIONI 5★", duration: "00:35", loc: "CORSO UNITÀ D'ITALIA 16 · CANTÙ", sector: "Studio Dentistico", title: "Video Recensioni Google", bigQuote: "“Puntuali, chiarissimi sul preventivo e zero dolore. Finalmente un dentista di fiducia.”", subMeta: "5,0 ★ su Google · Paziente verificato", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Puntualità, spiegazioni chiare e zero dolore: è quello che scrivono i pazienti nelle recensioni Google dello studio.”" }, { tc: "00:17", text: "“Se cerchi un punto di riferimento stabile per la salute del sorriso in zona, passa a conoscerci.”" }, { tc: "00:29", text: "“Corso Unità d’Italia 16: scrivici ora per fissare la prima visita.”" }] },
      { kind: "kinetic", tag: "ALLINEATORI & TV", duration: "00:34", loc: "VIA XX SETTEMBRE 5 · COMO", sector: "Studio Dentistico", title: "Prima Visita & Trattamenti", bigQuote: "Rimandi la prima visita da mesi perché temi fretta e costi poco chiari?", subMeta: "Formato Educativo · 9:16 + 16:9", img: "assets/preview-dentista.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Rimandi il controllo dal dentista da mesi perché temi preventivi poco chiari o fretta?”" }, { tc: "00:15", text: "“In Via XX Settembre 5 la prima visita serve prima di tutto a spiegarti con calma ogni opzione possibile.”" }, { tc: "00:27", text: "“Prenota il tuo controllo: segreteria attiva dal lunedì al venerdì.”" }] },
    ],
  },

  estetica: {
    eyebrow: "VAETRIX · PER CENTRI ESTETICI, SKINCARE E BENESSERE",
    headline: "Hai trattamenti da €200 e buchi vuoti dal martedì al giovedì. E il tuo profilo è fermo a due foto.",
    lead: "Non servono troupe costose né ore perse a riprenderti col telefono a fine giornata. Produciamo video verticali magnetici e campagne Ads mirate sulle donne della tua città per riempire le cabine ogni settimana.",
    reelHeading: "Solo formati ad alta conversione per centri estetici e skincare.",
    compareHeading: "Un video fatto bene + Ads nel raggio di 8 km riempie le cabine in 72 ore.",
    compareLead: "Nel beauty le clienti scelgono con gli occhi prima ancora di scrivere su WhatsApp. Noi rendiamo il tuo centro irresistibile in 48 ore senza toglierti tempo dalle clienti.",
    defaultSector: "Centro Estetico / Benessere",
    placeholderName: "Es. Centro Estetico Luce",
    placeholderTopics: "Es. Laser diodo, trattamenti viso anti-age, rimodellamento corpo, buchi mar-gio...",
    formats: [
      { num: "01", tag: "Riempi Cabine", title: "Video Promo Infrasettimanale", desc: "Costruito apposta per riempire i buchi del martedì, mercoledì e giovedì su laser, viso e massaggi.", example: "“Questa settimana abbiamo ancora 4 posti dedicati al percorso viso rigenerante...”" },
      { num: "02", tag: "Alto Margine", title: "Pacchetti Laser & Rimodellamento", desc: "Spieghiamo il percorso completo (non la singola seduta da €30) per vendere pacchetti ad alto margine.", example: "“Perché il percorso 6 sedute cambia davvero la pelle rispetto ai trattamenti isolati...”" },
      { num: "03", tag: "Social Proof", title: "Video Recensioni Clienti 5 Stelle", desc: "Le parole vere delle tue clienti trasformate in Reels che fanno scattare subito il messaggio su WhatsApp.", example: "“Esci davvero rigenerata già dalla prima seduta: ecco chi ci sceglie a Como...”" },
      { num: "04", tag: "Ads Locali", title: "Creatività Pronte per Meta Ads", desc: "Ganci studiati per fermare lo scroll delle donne 25–55 anni entro 8 km dal tuo centro.", example: "“Se vivi a Como e vuoi preparare la pelle alla nuova stagione, guarda qui...”" },
    ],
    reels: [
      { kind: "photo", tag: "SKINCARE UGC", duration: "00:32", loc: "VIA BORSIERI 15 · COMO", sector: "Centro Estetico / Benessere", title: "Percorso Viso & Glow", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Se a Como cerchi un centro estetico dove vedi la pelle cambiare già dalla prima seduta, salva questo video.”" }, { tc: "00:15", text: "“In Via Borsieri 15 costruiamo percorsi viso personalizzati — zero protocolli standard uguali per tutte.”" }, { tc: "00:26", text: "“Scrivici in DM o su WhatsApp: questa settimana restano 4 slot liberi.”" }] },
      { kind: "review", tag: "RECENSIONI 5★", duration: "00:34", loc: "VIA LEGA INSURREZIONALE 24 · COMO", sector: "Centro Estetico / Benessere", title: "Cosa Dicono le Clienti", bigQuote: "“Ambiente stupendo e risultati veri sul viso già dopo la seconda seduta.”", subMeta: "4,9 ★ su Google · Cliente verificata", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Ti portiamo nel nostro centro benessere in Via Lega Insurrezionale 24, nel cuore di Como.”" }, { tc: "00:16", text: "“Rimodellamento corpo, epilazione laser e percorsi viso in un ambiente riservato e curato.”" }, { tc: "00:27", text: "“Blocca la tua consulenza scrivendoci su WhatsApp.”" }] },
      { kind: "kinetic", tag: "RIEMPI MAR–GIO", duration: "00:30", loc: "VIA TORRIANI 31 · COMO", sector: "Centro Estetico / Benessere", title: "Offerta Infrasettimanale", bigQuote: "4 posti dedicati tra martedì e giovedì sul percorso viso rigenerante.", subMeta: "Formato Ads Meta Locali · 9:16", img: "assets/preview-estetica.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Hai un’ora libera tra martedì e giovedì? È il momento migliore per passare in Via Torriani 31.”" }, { tc: "00:14", text: "“Abbiamo riservato una formula dedicata sui trattamenti viso e massoterapia di questa settimana.”" }, { tc: "00:24", text: "“Mandaci un messaggio adesso prima che finiscano gli orari.”" }] },
    ],
  },

  saloni: {
    eyebrow: "VAETRIX · PER PARRUCCHIERI, HAIR SALON E BARBER SHOP",
    headline: "Stanco di vedere il salone meno bravo di te sempre pieno solo perché pubblica Reels ogni settimana?",
    lead: "Sei in piedi tutto il giorno tra tagli, colore e clienti. Con Vaetrix non devi filmarti, montare nulla o pagare €1.000/mese ad agenzie lente: produciamo noi i tuoi video verticali e le campagne locali in 48 ore.",
    reelHeading: "Solo formati fatti per riempire poltrone in salone e barberia.",
    compareHeading: "Dieci video pronti a €400: ti bastano 3 nuove clienti colore per rientrare subito.",
    compareLead: "Perfetti per lanciare nuovi trattamenti, riempire i buchi infrasettimanali e farti scoprire dai nuovi residenti della tua città.",
    defaultSector: "Parrucchiere / Barber",
    placeholderName: "Es. Atelier Capelli Brera",
    placeholderTopics: "Es. Balayage, ricostruzione, buchi mar-gio, taglio & barba, gift card...",
    formats: [
      { num: "01", tag: "Buchi Mar–Gio", title: "Promo Giorni Scarichi", desc: "Video mirati per spostare prenotazioni su martedì, mercoledì e giovedì invece di avere il sabato esploso e il martedì vuoto.", example: "“Dal martedì al giovedì dedichiamo consulenza colore e trattamento ricostruzione...”" },
      { num: "02", tag: "Servizi Top", title: "Colore, Balayage & Barber Premium", desc: "Spingiamo i servizi a scontrino più alto invece del semplice taglio base.", example: "“Vuoi luce naturale sui capelli senza rovinarli? Ecco come lavoriamo in salone...”" },
      { num: "03", tag: "Nuovi Clienti", title: "Video “Dove Siamo” per la Zona", desc: "Fatti scoprire da chi si è appena trasferito o cerca un nuovo parrucchiere/barbiere su Google Maps e Instagram.", example: "“Nel cuore di Como, in Via Auguadri 10: zero attese infinite, prenoti in 10 secondi...”" },
      { num: "04", tag: "Stagionali", title: "Gift Card, Cambi Stagione & Eventi", desc: "Contenuti pronti in 48 ore per feste, matrimoni, estate e rientro dalle ferie.", example: "“Cerchi un regalo che non finisce in un cassetto? Ecco le nostre Gift Card...”" },
    ],
    reels: [
      { kind: "photo", tag: "HAIR SALON", duration: "00:30", loc: "VIA AUGUADRI 10 · COMO", sector: "Parrucchiere / Barber", title: "Luce & Colore su Misura", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Voglia di dare nuova luce ai capelli senza stravolgere il tuo stile? Passa in Via Auguadri 10.”" }, { tc: "00:14", text: "“Taglio sartoriale, consulenza colore e trattamenti di ricostruzione — con slot dedicati anche mar–gio.”" }, { tc: "00:24", text: "“Scrivici su WhatsApp per bloccare il tuo orario questa settimana.”" }] },
      { kind: "photo", tag: "BARBER SHOP", duration: "00:28", loc: "VIALE GIULIO CESARE 7 · COMO", sector: "Parrucchiere / Barber", title: "Taglio & Barba · Zero Attese", img: "assets/preview-barber.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Taglio pulito, sfumatura precisa e barba curata al millimetro nel cuore di Como.”" }, { tc: "00:13", text: "“Ti aspettiamo in Viale Giulio Cesare 7 — prenoti il tuo orario in dieci secondi senza fare coda.”" }, { tc: "00:22", text: "“Scrivici ora o clicca il link in bio prima che si riempia il weekend.”" }] },
      { kind: "review", tag: "RECENSIONI 5★", duration: "00:32", loc: "VICOLO NAVA 5 · CANTÙ", sector: "Parrucchiere / Barber", title: "Perché Tornano Ogni Mese", bigQuote: "“Primo salone dove mi ascoltano davvero sul colore e non esco con i capelli rovinati.”", subMeta: "4,9 ★ su Google · Recensione salone", img: "assets/preview-parrucchiere.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Capelli spenti o stressati dal colore? In Vicolo Nava 5 a Cantù li riportiamo in vita in una seduta.”" }, { tc: "00:15", text: "“Consulenza personalizzata e prodotti professionali scelti sul tuo capello.”" }, { tc: "00:25", text: "“Prenota il tuo appuntamento questa settimana con un messaggio.”" }] },
    ],
  },

  tatuatori: {
    eyebrow: "VAETRIX · PER STUDI DI TATUAGGI E PIERCING",
    headline: "Le storie scritte “agenda aperta” muoiono in 24 ore. Un video fatto bene ti riempie il mese.",
    lead: "Basta agenzie che ti propongono format ridicoli o prezzi da €1.200/mese. Con Vaetrix non perdi tempo davanti alla camera: produciamo video essenziali, curati e Ads locali che portano richieste vere per progetti custom, fine-line e flash day.",
    reelHeading: "Solo estetica pulita e formati pensati per studi di tatuaggi.",
    compareHeading: "Ti basta 1 solo tatuaggio medio per ripagare l’intero pacchetto da 10 video.",
    compareLead: "Zero cliché da biker anni ’90: comunicazione pulita, credibile e curata che attira clienti disposti a pagare il tuo lavoro senza trattare sul prezzo.",
    defaultSector: "Studio Tatuaggi / Piercing",
    placeholderName: "Es. Inchiostro Sottile Tattoo",
    placeholderTopics: "Es. Apertura agenda mese, fine-line, progetti custom, igiene, flash day...",
    formats: [
      { num: "01", tag: "Booking", title: "Annuncio Apertura Agenda del Mese", desc: "Un video nitido e fissato in alto che spiega subito date disponibili, stile dello studio e come mandare la richiesta.", example: "“Agenda del mese ufficialmente aperta in Via Anzani 39 a Como...”" },
      { num: "02", tag: "Clienti Nuovi", title: "Primo Tatuaggio, Consulenza & Igiene", desc: "Intercetta chi vuole tatuarsi ma ha dubbi su standard d’igiene, studio del disegno e guarigione.", example: "“Ogni progetto parte da una consulenza dedicata su zona, proporzioni e durata...”" },
      { num: "03", tag: "Eventi Rapidi", title: "Lancio Flash Day & Guest Artist", desc: "Video pronti in 48 ore per spingere un Flash Day del weekend o l’arrivo di un guest in studio.", example: "“Sabato 18 Flash Day in studio: disegni esclusivi a tiratura unica...”" },
      { num: "04", tag: "Ads Locali", title: "Campagne Geolocalizzate su Como/Provincia", desc: "Mostriamo i tuoi video solo a chi vive entro 15 km dallo studio e segue contenuti tattoo/design.", example: "Richieste dirette in DM o WhatsApp con idea, zona e misura già indicate." },
    ],
    reels: [
      { kind: "photo", tag: "BOOKING APERTO", duration: "00:34", loc: "VIA ANZANI 39 · COMO", sector: "Studio Tatuaggi / Piercing", title: "Apertura Agenda Mensile", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:04", text: "“Abbiamo appena aperto l’agenda del mese nel nostro studio di Via Anzani 39 a Como.”" }, { tc: "00:16", text: "“Fine-line e progetti custom: ogni lavoro parte da una consulenza su zona, proporzioni e massima cura dell’igiene.”" }, { tc: "00:27", text: "“Mandaci l’idea e le dimensioni indicative in DM per bloccare la tua data.”" }] },
      { kind: "kinetic", tag: "FINE-LINE & CUSTOM", duration: "00:32", loc: "VIA CINQUE GIORNATE 76 · CERNOBBIO", sector: "Studio Tatuaggi / Piercing", title: "Zero Disegni Copia-Incolla", bigQuote: "Ogni progetto nasce sul tuo corpo in studio. Zero copia-incolla da Pinterest.", subMeta: "Formato Manifesto · 9:16 Reels", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Stai pensando a un tatuaggio fine-line pulito che invecchi bene nel tempo? Passa a conoscerci a Cernobbio.”" }, { tc: "00:15", text: "“Disegniamo ogni progetto sul tuo corpo in studio, zero copia-incolla presi da Pinterest.”" }, { tc: "00:26", text: "“Scrivici su WhatsApp per fissare la consulenza questa settimana.”" }] },
      { kind: "review", tag: "FLASH DAY & 5★", duration: "00:28", loc: "VIA PAOLI 43 · COMO", sector: "Studio Tatuaggi / Piercing", title: "Igiene, Precisione & Slot", bigQuote: "“Studio pulitissimo, mano leggerissima e linee perfette anche dopo un anno.”", subMeta: "5,0 ★ su Google · Studio Como", img: "assets/preview-tatuatore.jpg", videoSrc: "", lines: [{ tc: "00:03", text: "“Questo mese dedichiamo due giornate ai progetti piccoli e medi senza lunghe liste d’attesa.”" }, { tc: "00:14", text: "“Siamo in Via Pasquale Paoli 43 a Como: posti contati per garantire cura totale su ogni seduta.”" }, { tc: "00:22", text: "“Rispondi in DM adesso per vedere gli orari ancora liberi.”" }] },
    ],
  },
};

(function initVetrixApp() {
  const verticalKey = document.body.dataset.vertical || "all";
  const basePath = document.body.dataset.base || "";
  const v = VERTICALS[verticalKey] || VERTICALS.all;

  const assetUrl = (rel) => `${basePath}${rel}`;

  // 1. Hydrate vertical-specific copy
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("hero-eyebrow", v.eyebrow);
  setText("hero-title", v.headline);
  setText("hero-lead", v.lead);
  setText("reel-heading", v.reelHeading);
  setText("compare-heading", v.compareHeading);
  setText("compare-lead", v.compareLead);

  // Hydrate hero right featured gallery reel card with THIS vertical's primary reel
  const heroReel = v.reels[0];
  if (heroReel) {
    const hImg = document.getElementById("hero-card-img");
    if (hImg) {
      hImg.src = assetUrl(heroReel.img);
      hImg.alt = heroReel.title;
    }
    setText("hero-card-tag", heroReel.tag);
    setText("hero-card-time", heroReel.duration);
    setText("hero-card-loc", heroReel.loc);
    setText("hero-card-title", heroReel.title);
    const hTrig = document.getElementById("hero-card-trigger");
    if (hTrig) hTrig.addEventListener("click", () => openPlayer(0));
  }

  // Subtle reveal on scroll
  const revEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            ro.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revEls.forEach((el) => ro.observe(el));
  } else {
    revEls.forEach((el) => el.classList.add("is-in"));
  }

  const nameInput = document.getElementById("f-name");
  if (nameInput) nameInput.placeholder = v.placeholderName;
  const topicsInput = document.getElementById("f-notes");
  if (topicsInput) topicsInput.placeholder = v.placeholderTopics;
  const sectorSel = document.getElementById("f-sector");
  if (sectorSel) sectorSel.value = v.defaultSector;

  // Highlight active vertical link in top sub-bar
  document.querySelectorAll(".v-link").forEach((link) => {
    link.classList.toggle("is-current", link.dataset.v === verticalKey);
  });

  // Apply contact config
  document.querySelectorAll(".js-email").forEach((el) => {
    el.textContent = VETRIX_CONFIG.contactEmail;
    el.href = `mailto:${VETRIX_CONFIG.contactEmail}`;
  });
  setText("year", String(new Date().getFullYear()));
  setText("legal-line", VETRIX_CONFIG.legalLine);

  if (VETRIX_CONFIG.instagramHandle) {
    const r = document.getElementById("footer-ig-row");
    const a = document.getElementById("footer-ig-link");
    if (r && a) {
      r.hidden = false;
      a.textContent = `@${VETRIX_CONFIG.instagramHandle}`;
      a.href = `https://instagram.com/${VETRIX_CONFIG.instagramHandle}`;
    }
  }
  if (VETRIX_CONFIG.whatsappNumber) {
    const r = document.getElementById("footer-wa-row");
    const a = document.getElementById("footer-wa-link");
    if (r && a) {
      r.hidden = false;
      a.href = `https://wa.me/${VETRIX_CONFIG.whatsappNumber}`;
    }
  }

  // Mobile nav drawer
  const burger = document.querySelector(".burger");
  const mobileNav = document.getElementById("mobile-nav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Render Vertical-Specific Reels Strip
  const reelGrid = document.getElementById("reel-grid");
  if (reelGrid) {
    if (v.reels.length > 3) reelGrid.classList.add("is-carousel");
    v.reels.forEach((r, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const kind = r.kind || "photo";
      card.className = `reel-card${kind === "review" ? " reel-card-review" : ""}${kind === "kinetic" ? " reel-card-kinetic" : ""}`;
      card.setAttribute("aria-label", `Guarda esempio ${r.title}`);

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
          <span class="reel-play" style="top:auto;bottom:108px;left:auto;right:14px;transform:none;width:40px;height:40px;" aria-hidden="true"></span>
          <div class="reel-card-bottom">
            <span class="reel-loc">${r.loc}</span>
            <strong class="reel-title">${r.title}</strong>
            <span class="reel-quote">${r.lines[0].text}</span>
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
            <span class="reel-quote">${r.lines[0].text}</span>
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

  // 3. Render Vertical-Specific Formats
  const formatsWrap = document.getElementById("formats-grid");
  if (formatsWrap) {
    v.formats.forEach((f) => {
      const art = document.createElement("article");
      art.className = "format-card";
      art.innerHTML = `
        <div class="format-top">
          <span class="format-num">${f.num}</span>
          <span class="format-tag">${f.tag}</span>
        </div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
        <div class="format-example"><span>ESEMPIO</span>${f.example}</div>
      `;
      formatsWrap.appendChild(art);
    });
  }

  // 4. Interactive Reels Modal Player
  const modal = document.getElementById("reel-modal");
  const pImg = document.getElementById("player-img");
  const pVid = document.getElementById("player-video");
  const pLoc = document.getElementById("player-loc");
  const pSector = document.getElementById("player-sector");
  const pTc = document.getElementById("player-tc");
  const pCap = document.getElementById("player-caption");
  const pToggle = document.getElementById("player-toggle");
  const pBars = document.querySelectorAll("#player-bars i");

  let curReel = 0;
  let curLine = 0;
  let playing = true;
  let timer = null;

  function renderLine() {
    const r = v.reels[curReel];
    const line = r.lines[curLine];
    pTc.textContent = `${line.tc} / ${r.duration}`;
    pCap.textContent = line.text;
    pBars.forEach((b, i) => {
      b.style.width = i <= curLine ? "100%" : "0%";
    });
  }

  function startLoop() {
    if (timer) window.clearInterval(timer);
    playing = true;
    pToggle.textContent = "Pausa";
    timer = window.setInterval(() => {
      curLine = (curLine + 1) % v.reels[curReel].lines.length;
      renderLine();
    }, 3200);
  }

  function stopLoop() {
    if (timer) window.clearInterval(timer);
    timer = null;
    playing = false;
    pToggle.textContent = "Riprendi";
  }

  function loadReel(idx) {
    curReel = (idx + v.reels.length) % v.reels.length;
    curLine = 0;
    const r = v.reels[curReel];
    pLoc.textContent = r.loc;
    pSector.textContent = r.sector;
    if (r.videoSrc) {
      pImg.hidden = true;
      pVid.hidden = false;
      pVid.src = assetUrl(r.videoSrc);
      pVid.play().catch(() => {});
    } else {
      pVid.pause();
      pVid.hidden = true;
      pImg.hidden = false;
      pImg.src = assetUrl(r.img);
      pImg.alt = r.title;
    }
    renderLine();
    startLoop();
  }

  function openPlayer(idx) {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    loadReel(idx);
  }

  function closePlayer() {
    stopLoop();
    pVid.pause();
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("player-close").addEventListener("click", closePlayer);
  document.getElementById("modal-bg").addEventListener("click", closePlayer);
  document.getElementById("player-prev").addEventListener("click", () => loadReel(curReel - 1));
  document.getElementById("player-next").addEventListener("click", () => loadReel(curReel + 1));
  pToggle.addEventListener("click", () => (playing ? stopLoop() : startLoop()));
  document.getElementById("player-cta").addEventListener("click", () => {
    closePlayer();
    document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
  });
  const heroWatch = document.getElementById("hero-watch-btn");
  if (heroWatch) heroWatch.addEventListener("click", () => openPlayer(0));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closePlayer();
    if (e.key === "ArrowRight") loadReel(curReel + 1);
    if (e.key === "ArrowLeft") loadReel(curReel - 1);
  });

  // 5. Pricing Section Toggle (Una Tantum | Abbonamento Mensile)
  let billingMode = "onetime";
  const plansGrid = document.getElementById("plans-grid");
  const switchBtns = document.querySelectorAll(".switch-btn");

  function renderPricingCards() {
    const list = billingMode === "onetime" ? PLANS_ONETIME : PLANS_MONTHLY;
    plansGrid.innerHTML = "";
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = `plan-card${p.featured ? " is-featured" : ""}`;
      card.innerHTML = `
        <span class="plan-kicker">${p.kicker}</span>
        <h3>${p.name}</h3>
        <p class="plan-desc">${p.desc}</p>
        <div class="plan-price">
          <div class="price-line">
            ${p.oldPrice ? `<span class="price-strike">€${p.oldPrice}</span>` : ""}
            <span class="price-main">€${p.price}</span>
            ${billingMode === "monthly" ? `<span class="price-per">/mese</span>` : ""}
          </div>
          <span class="price-unit">${p.unit}</span>
        </div>
        <ul class="plan-ul">
          ${p.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <button type="button" class="btn ${p.featured ? "btn-gold" : "btn-black"} btn-full" data-pick-mode="${billingMode}" data-pick-id="${p.id}">${p.cta}</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        setOrderMode(billingMode, p.id);
        document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
        window.setTimeout(() => document.getElementById("f-name").focus(), 400);
      });
      plansGrid.appendChild(card);
    });
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      billingMode = btn.dataset.mode;
      switchBtns.forEach((b) => {
        const active = b.dataset.mode === billingMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderPricingCards();
    });
  });

  renderPricingCards();

  // 6. Order Configurator (Una Tantum + Mensile + Ads UGC Locali)
  let orderMode = "onetime";
  let currentPlanId = "dominio";

  const radioWrap = document.getElementById("plan-radios");
  const modeTabs = document.querySelectorAll(".mode-tab");
  const optAds = document.getElementById("opt-ads");
  const optExpress = document.getElementById("opt-express");
  const optTv = document.getElementById("opt-tv");
  const optTvNote = document.getElementById("opt-tv-note");
  const optTvPrice = document.getElementById("opt-tv-price");

  const sumTitle = document.getElementById("sum-title");
  const sumSub = document.getElementById("sum-sub");
  const sumBase = document.getElementById("sum-base");
  const sumAdsRow = document.getElementById("sum-ads-row");
  const sumExpRow = document.getElementById("sum-exp-row");
  const sumTvRow = document.getElementById("sum-tv-row");
  const sumSaveRow = document.getElementById("sum-save-row");
  const sumSave = document.getElementById("sum-save");
  const sumEta = document.getElementById("sum-eta");
  const sumTotal = document.getElementById("sum-total");
  const btnStripe = document.getElementById("btn-stripe");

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
        <span class="r-box">
          <strong>${p.name.split(" · ")[0]}</strong>
          <small>€${p.price}${orderMode === "monthly" ? "/m" : ""}</small>
        </span>
      `;
      lbl.querySelector("input").addEventListener("change", () => {
        currentPlanId = p.id;
        updateSummary();
      });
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

  modeTabs.forEach((t) => {
    t.addEventListener("click", () => setOrderMode(t.dataset.omode));
  });

  // Ads section shortcut buttons
  document.querySelectorAll("[data-ads-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.adsAction;
      if (act === "addon") {
        optAds.checked = true;
        updateSummary();
      } else if (act === "bundle") {
        setOrderMode("monthly", "crescita");
        optAds.checked = true;
        updateSummary();
      }
      document.getElementById("ordina").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => document.getElementById("f-name").focus(), 400);
    });
  });

  function updateSummary() {
    const plan = findPlan(orderMode, currentPlanId);
    const adsOn = optAds.checked;
    const expOn = optExpress.checked;

    if (plan.includesTv) {
      optTv.checked = true;
      optTv.disabled = true;
      optTvPrice.textContent = "Incluso";
      optTvPrice.classList.add("addon-free");
      optTvNote.textContent = "Incluso gratis nel pacchetto selezionato.";
    } else {
      if (optTv.disabled) {
        optTv.disabled = false;
        optTv.checked = false;
      }
      optTvPrice.textContent = "+€15";
      optTvPrice.classList.remove("addon-free");
      optTvNote.textContent = "Versione 16:9 per sito web e TV sala d’attesa.";
    }

    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const expCost = expOn ? 20 : 0;
    // Bundle discount: Crescita 8/mese (€340) + Ads (€250) = €550/mese (-€40 bundle)
    const isBundle = orderMode === "monthly" && plan.id === "crescita" && adsOn;
    const adsCost = adsOn ? (isBundle ? 210 : 250) : 0;
    const total = plan.price + tvCost + expCost + adsCost;

    sumTitle.textContent = plan.name;
    sumSub.textContent = plan.unit;
    sumBase.textContent = `€${plan.price}${orderMode === "monthly" ? "/mese" : ""}`;
    sumAdsRow.hidden = !adsOn;
    document.getElementById("sum-ads-val").textContent = isBundle ? "+€210/m (Bundle €550)" : "+€250/mese";
    sumExpRow.hidden = !expOn;
    sumTvRow.hidden = tvCost === 0;

    if (plan.saving > 0) {
      sumSaveRow.hidden = false;
      sumSave.textContent = `-€${plan.saving}`;
    } else {
      sumSaveRow.hidden = true;
    }

    sumEta.textContent = expOn ? "Consegna Express: entro 24 ore" : plan.eta;
    sumTotal.textContent = `€${total}${orderMode === "monthly" ? "/m" : ""}`;

    const sUrl = VETRIX_CONFIG.stripeLinks[plan.id];
    btnStripe.hidden = !(sUrl && !adsOn && !expOn && tvCost === 0);
    if (sUrl) btnStripe.href = sUrl;
  }

  optAds.addEventListener("change", updateSummary);
  optExpress.addEventListener("change", updateSummary);
  optTv.addEventListener("change", updateSummary);

  let toastT = null;
  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastT) window.clearTimeout(toastT);
    toastT = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function validateOrder() {
    for (const id of ["f-name", "f-address", "f-contact"]) {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.focus();
        showToast("Compila nome attività, indirizzo e recapito.");
        return false;
      }
    }
    return true;
  }

  function composeBrief() {
    const plan = findPlan(orderMode, currentPlanId);
    const adsOn = optAds.checked;
    const expOn = optExpress.checked;
    const tvCost = !plan.includesTv && optTv.checked ? 15 : 0;
    const isBundle = orderMode === "monthly" && plan.id === "crescita" && adsOn;
    const adsCost = adsOn ? (isBundle ? 210 : 250) : 0;
    const total = plan.price + tvCost + (expOn ? 20 : 0) + adsCost;

    const name = document.getElementById("f-name").value.trim();
    const sector = document.getElementById("f-sector").value;
    const address = document.getElementById("f-address").value.trim();
    const contact = document.getElementById("f-contact").value.trim();
    const notes = document.getElementById("f-notes").value.trim() || "Da definire";

    return {
      subject: `Richiesta ${plan.name} — ${name}`,
      body: [
        `RICHIESTA VAETRIX (${orderMode === "monthly" ? "MENSILE" : "UNA TANTUM"})`,
        `Pacchetto: ${plan.name} (€${plan.price})`,
        `Gestione Ads UGC Locali: ${adsOn ? (isBundle ? "Sì — Bundle €550/mese" : "Sì (+€250/mese)") : "No"}`,
        `Consegna Express 24h: ${expOn ? "Sì (+€20)" : "No"}`,
        `Formato 16:9 TV: ${plan.includesTv ? "Incluso" : tvCost ? "Sì (+€15)" : "No"}`,
        `TOTALE STIMATO: €${total}${orderMode === "monthly" ? "/mese" : ""}`,
        ``,
        `Attività: ${name}`,
        `Settore: ${sector}`,
        `Indirizzo: ${address}`,
        `Contatto: ${contact}`,
        `Servizi / Note: ${notes}`,
      ].join("\n"),
    };
  }

  document.getElementById("btn-email").addEventListener("click", () => {
    if (!validateOrder()) return;
    const { subject, body } = composeBrief();
    window.location.href = `mailto:${encodeURIComponent(VETRIX_CONFIG.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(`Aperta email verso ${VETRIX_CONFIG.contactEmail}`);
  });

  document.getElementById("btn-copy").addEventListener("click", async () => {
    if (!validateOrder()) return;
    const { body } = composeBrief();
    if (VETRIX_CONFIG.whatsappNumber) {
      window.open(`https://wa.me/${VETRIX_CONFIG.whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
      return;
    }
    try {
      await navigator.clipboard.writeText(body);
      showToast("Riepilogo copiato! Incollalo su WhatsApp o Instagram.");
    } catch {
      showToast("Usa il pulsante Email per inviare la richiesta.");
    }
  });

  // Hide mobile sticky bar at #ordina
  const mBar = document.getElementById("mobile-bar");
  const ordSec = document.getElementById("ordina");
  if ("IntersectionObserver" in window && mBar && ordSec) {
    new IntersectionObserver(
      (entries) => {
        mBar.hidden = entries[0].isIntersecting;
      },
      { threshold: 0.15 }
    ).observe(ordSec);
  }

  setOrderMode("onetime", "dominio");
})();
