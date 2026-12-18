// ============================================================
// DATI DEL SITO: EVENTI E NOTIZIE
// Patto Digitale Argentario · Comenius
// ============================================================

const PATTO_DATA = {
  // ------------------------------------------------------------
  // PROSSIMI EVENTI (FUTURI)
  // ------------------------------------------------------------
  futureEvents: [
    {
      id: "ev-online-30nov",
      title: "Facciamo un patto?",
      category: "Formazione & Dialogo",
      initiative: "Patto Argentario",
      isOnline: true,
      territory: "Online su ZOOM",
      date: "Lunedì 30 Novembre 2026",
      dateIso: "2026-11-30",
      time: "Ore 20:45",
      location: "Piattaforma Zoom",
      locationBadge: "online", // 'cognola', 'povo', 'online'
      summary: "Organizzato e promosso dai rappresentanti e dalle rappresentanti delle classi prime, ma aperto a tutte e tutti. Come educare al digitale? Quando il primo smartphone? Ha senso vietare? Spostamenti in autonomia.",
      speakers: "Daniele Cuder (MEC & Board Nazionale Patti Digitali) · Andrea Gobbi e Benedetta Bertolini (Genitori e referenti Patto Argentario)",
      zoomLink: "https://us06web.zoom.us/j/82794957513?pwd=CBBbWGe9PAed2PQCuaDUViWILKIaR2.1",
      zoomPasscode: "645405",
      posterPdf: "assets/eventi/meeting oline 30-11-26/Patto_Digitale_30_11_26_V3.pdf",
      posterImg: "assets/eventi/meeting oline 30-11-26/locandina-1.png",
      badge: "Incontro Online",
      badgeType: "warning",
      actionLabel: "Partecipa su Zoom",
      actionLink: "https://us06web.zoom.us/j/82794957513?pwd=CBBbWGe9PAed2PQCuaDUViWILKIaR2.1"
    },
    {
      id: "ev-giochi-28nov",
      title: "È la tua volta! Giochi da tavolo & Stracòt (Overcooked dal vivo)",
      category: "Giornate dell'Educare",
      initiative: "Giornate dell'Educare",
      isOnline: false,
      territory: "Cognola",
      date: "Sabato 28 Novembre 2026",
      dateIso: "2026-11-28",
      time: "Ore 14:00 - 17:00",
      location: "Istituto Comenius, Cognola (Fascia 7-99 anni)",
      locationBadge: "cognola",
      summary: "Un pomeriggio interamente dedicato al gioco da tavolo e alla cooperazione per famiglie, ragazze, ragazzi, educatrici ed educatori. Highlight speciale: 'Stracòt', l'esilarante versione dal vivo di Overcooked a squadre in sfide da 8 minuti a colpi di dadi e fornelli con volontarie e volontari di Ludimus! A cura delle famiglie del Patto Argentario.",
      note: "Attività libera e gratuita con merenda offerta. È gradita la prenotazione.",
      signupLink: "https://docs.google.com/forms/d/e/1FAIpQLSf5Nya907Gd99kCpAfuNyLZsid7UTZmsxHpq8YCGVB7QjcT1A/viewform",
      posterPdf: "assets/eventi/educare 2026/giornate_dell_educare_nov_26.pdf",
      posterImg: "assets/eventi/educare 2026/locandina-1.png",
      badge: "A Cognola",
      badgeType: "primary",
      actionLabel: "Prenota il tuo posto",
      actionLink: "https://docs.google.com/forms/d/e/1FAIpQLSf5Nya907Gd99kCpAfuNyLZsid7UTZmsxHpq8YCGVB7QjcT1A/viewform"
    },
    {
      id: "ev-coderdojo-19dic",
      title: "CoderDojo Elf Lab - Laboratori Natalizi",
      category: "Giornate dell'Educare",
      initiative: "Giornate dell'Educare",
      isOnline: false,
      territory: "Povo",
      date: "Sabato 19 Dicembre 2026",
      dateIso: "2026-12-19",
      time: "Ore 14:30 - 16:30",
      location: "Spazio Zero a Povo, Via del Salè 1 (Fascia 7-15 anni)",
      locationBadge: "povo",
      summary: "CoderDojo Trento ti aspetta tra creatività digitale, videogiochi, biglietti luminosi, stampa e modellazione 3D ed elettronica a tema natalizio! Chi vuole può venire in costume a tema elfi.",
      note: "Attività libera e gratuita con merenda offerta. Iscrizione obbligatoria.",
      signupLink: "https://www.eventbrite.it/e/registrazione-coderdojo-al-laboratorio-degli-elfi-19-dicembre-spazio-zero-povo-2002496959311",
      posterPdf: "assets/eventi/educare 2026/giornate_dell_educare_nov_26.pdf",
      posterImg: "assets/eventi/educare 2026/locandina-1.png",
      badge: "A Povo",
      badgeType: "success",
      actionLabel: "Iscriviti su Eventbrite",
      actionLink: "https://www.eventbrite.it/e/registrazione-coderdojo-al-laboratorio-degli-elfi-19-dicembre-spazio-zero-povo-2002496959311"
    }
  ],

  // ------------------------------------------------------------
  // EVENTI PASSATI
  // ------------------------------------------------------------
  pastEvents: [
    {
      id: "ev-past-14nov",
      title: "Missione: Come funziona? Laboratori di riparazione",
      category: "Giornate dell'Educare",
      territory: "Povo",
      date: "Sabato 14 Novembre 2026",
      time: "Ore 14:30 - 16:30",
      location: "Spazio Zero a Povo, Via del Salè 1",
      locationBadge: "povo",
      summary: "Due sfide per giovani curiose e curiosi: smontare ed esplorare i componenti di vecchie console retrò per capire come ripararle, e costruire meccanismi ed ingranaggi con LEGO tecnici.",
      posterPdf: "assets/eventi/educare 2026/giornate_dell_educare_nov_26.pdf",
      badge: "Svolto a Povo"
    },
    {
      id: "ev-past-10ott",
      title: "Fuori, si gioca! Giochi all'aperto",
      category: "Giornate dell'Educare",
      territory: "Cognola",
      date: "Sabato 10 Ottobre 2026",
      time: "Ore 14:00 - 17:00",
      location: "Istituto Comenius, Cognola",
      locationBadge: "cognola",
      summary: "Primo grande pomeriggio all'aria aperta alla riscoperta del gioco condiviso, animato dal gruppo Scout FSE, le famiglie del Patto Digitale Argentario-Comenius e le cooperative Geco e Kaleidoscopio. Raccolta idee per il nuovo spazio in collina.",
      posterPdf: "assets/eventi/educare 2026/giornate_dell_educare_nov_26.pdf",
      badge: "Svolto a Cognola"
    },
    {
      id: "ev-past-28feb",
      title: "Presentazione Ufficiale del Patto Digitale Argentario",
      category: "Comunità",
      territory: "Cognola",
      date: "28 Febbraio 2026",
      time: "Ore 20:30",
      location: "Teatro di Cognola",
      locationBadge: "cognola",
      summary: "La serata di battesimo del Patto di comunità con la partecipazione delle famiglie dell'Argentario, i docenti dell'IC Comenius e i rappresentanti della Circoscrizione.",
      badge: "Teatro di Cognola"
    }
  ],

  // ------------------------------------------------------------
  // NOTIZIE E AGGIORNAMENTI
  // ------------------------------------------------------------
  news: [
    {
      id: "news-1",
      title: "Aperto lo scaffale dedicato al digitale presso la Biblioteca dell'Argentario",
      type: "locale",
      categoryLabel: "Argentario & Trento",
      date: "Novembre 2026",
      summary: "Grazie alla preziosa collaborazione con la Biblioteca dell'Argentario, è attivo uno scaffale speciale con libri, saggi e guide educative per genitori, educatrici, educatori, ragazze e ragazzi sul tema dei media digitali e dell'equilibrio tra schermi e vita reale.",
      // Nessun pulsante 'Approfondisci' come richiesto!
      hasLink: false
    },
    {
      id: "news-campagna-smartphone",
      title: "Campagna Nazionale: 'Aspettando lo smartphone'",
      type: "nazionale",
      categoryLabel: "Iniziativa Nazionale",
      date: "Autunno 2026",
      summary: "Scopri la campagna promossa dalla rete nazionale dei Patti Digitali: strumenti, riflessioni pedagogiche e consigli pratici per supportare le famiglie nella scelta di attendere la fine della terza media prima di consegnare uno smartphone autonomo.",
      link: "https://aspettandolosmartphone.pattidigitali.it/",
      isExternal: true,
      hasLink: true,
      readMoreText: "Vai alla Campagna ↗"
    },
    {
      id: "news-3",
      title: "Patti Digitali: la rete nazionale si espande in tutta Italia",
      type: "nazionale",
      categoryLabel: "Rete Nazionale",
      date: "Autunno 2026",
      summary: "Dalle valli del Trentino a decine di comuni italiani: sempre più comunità scolastiche e territoriali scelgono patti di comunità per accompagnare con serenità le nuove generazioni nel mondo digitale.",
      link: "https://pattidigitali.it/",
      isExternal: true,
      hasLink: true,
      readMoreText: "Visita pattidigitali.it"
    }
  ],

  // ------------------------------------------------------------
  // VIDEO DEGLI INCONTRI
  // I video NON stanno nel sito: si caricano su YouTube come
  // "Non in elenco" e qui si incolla solo l'ID (la parte dopo
  // "v=" nel link, es. https://www.youtube.com/watch?v=ABC123 -> "ABC123").
  // Finché youtubeId è vuoto la card mostra "Video in arrivo".
  // ------------------------------------------------------------
  videos: [
    {
      id: "video-30nov",
      youtubeId: "CNb6vuL1-84",
      title: "Facciamo un patto? La registrazione dell'incontro",
      date: "Lunedì 30 Novembre 2026",
      category: "Incontro online",
      summary: "La registrazione della serata online dedicata ai Patti Digitali: da dove nasce il movimento, come funziona il nostro patto e perché conviene aderire come intera annata già dalla prima primaria.",
      parts: [
        {
          speaker: "Daniele Cuder",
          role: "MEC (Udine) · Board Nazionale Patti Digitali",
          text: "La nascita dei Patti Digitali, il Manifesto dell'educazione digitale e come le sue linee guida vengono recepite all'interno dei singoli patti."
        },
        {
          speaker: "Andrea Gobbi",
          role: "Referente del Patto Argentario · Comenius",
          text: "Come è nato il nostro patto, i 6 pilastri, quello che abbiamo fatto finora e quello che faremo."
        },
        {
          speaker: "Benedetta Bertolini",
          role: "Organizzazione del Patto Argentario",
          text: "Focus sulle classi prime della primaria: perché aderire tutti insieme come annata, per avere il tempo di costruire consapevolezza tra le famiglie che fra qualche anno affronteranno la scelta di posticipare lo smartphone."
        }
      ],
      links: [
        {
          label: "Manifesto dell'educazione digitale (PDF)",
          url: "https://pattidigitali.it/wp-content/uploads/2026/10/manifesto-generale-4.pdf"
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // DICONO DI NOI (Rassegna Stampa)
  // ------------------------------------------------------------
  press: [
    {
      id: "press-18nov",
      source: "l'Adige",
      date: "18 Novembre 2026",
      title: "Dall'impegno delle famiglie al cambiamento delle comunità",
      subtitle: "Il III meeting nazionale dei Patti Digitali a Milano Bicocca",
      summary: "Racconto del meeting nazionale alla Bicocca di Milano con testimonianze dal Trentino. L'obiettivo: creare una forte sinergia tra scuola, famiglie ed enti locali per affrontare insieme il progresso tecnologico.",
      image: "assets/press/Adige_18_11_26.jpeg"
    },
    {
      id: "press-22set",
      source: "l'Adige",
      date: "22 Settembre 2026",
      title: "Domani l'incontro alla scoperta del nuovo patto digitale",
      subtitle: "Picnic e giochi all'aperto al Parco di Martignano",
      summary: "L'invito del gruppo promotore di genitori per una giornata all'aria aperta all'insegna del gioco condiviso e del confronto tra famiglie ed educatori sui temi dell'educazione digitale.",
      image: "assets/press/Adige_22_09_26.jpeg"
    },
    {
      id: "press-09mar",
      source: "l'Adige",
      date: "9 Marzo 2026",
      title: "Sì al telefono, ma usato consapevolmente",
      subtitle: "Approvato e reso pubblico il Patto per la Circoscrizione Argentario",
      summary: "Cronaca della presentazione ufficiale al Teatro di Cognola insieme all'Istituto Comprensivo Comenius: la formazione con la dottoressa Cordella e l'avvio delle adesioni nella comunità.",
      image: "assets/press/adige_09_03_26.jpeg"
    }
  ],

  // ------------------------------------------------------------
  // PATTI DIGITALI ATTIVI IN TRENTINO (RETE PROVINCIALE)
  // 11 Patti Attivi + 1 In Avvio (Marzola)
  // ------------------------------------------------------------
  trentinoPacts: [
    // Elenco allineato alla rete nazionale (pattidigitali.it › Patti avviati › Trentino › Trento),
    // controllato il 18/12/2026: 12 patti + Marzola, in avvio. "url" è la pagina del patto sul sito nazionale.
    {
      id: "patto-argentario",
      name: "Patto Digitale Argentario · Comenius",
      area: "Trento Est (Cognola, Martignano, Montevaccino, San Donà, Villamontagna)",
      status: "Patto Attivo",
      description: "Il nostro patto di comunità: alleanza tra famiglie dell'IC Comenius, Circoscrizione Argentario, cooperative e realtà del territorio.",
      url: "https://pattidigitali.it/argentario-comenius",
      isOurPact: true,
      hasEvent: false
    },
    {
      id: "patto-arco",
      name: "Patto Digitale di Comunità Arco",
      area: "Alto Garda (Comune di Arco)",
      status: "Patto Attivo",
      description: "Adottato dal Comune di Arco con scuole e famiglie per posticipare lo smartphone dopo la seconda media.",
      url: "https://pattidigitali.it/arco/",
      hasEvent: false
    },
    {
      id: "patto-bassavalsugana",
      name: "Patto Benessere Digitale Bassa Valsugana e Tesino",
      area: "Bassa Valsugana (Borgo Valsugana, Scurelle, Castel Ivano, Tesino)",
      status: "Patto Attivo",
      description: "Patto territoriale integrato con la Comunità di Valle e le scuole della Bassa Valsugana.",
      url: "https://pattidigitali.it/bassa-valsugana-tesino/",
      hasEvent: false
    },
    {
      id: "patto-brentonico",
      name: "Patto Digitale di Comunità Brentonico",
      area: "Vallagarina (Altopiano di Brentonico)",
      status: "Patto Attivo",
      description: "Patto di comunità per le famiglie di infanzia, primaria e secondaria di primo grado dell'altopiano.",
      url: "https://pattidigitali.it/brentonico/",
      hasEvent: false
    },
    {
      id: "patto-civezzano",
      name: "Patto Digitale Civezzano, Fornace e Albiano",
      area: "Altopiano di Piné e dintorni (Civezzano, Fornace, Albiano)",
      status: "Patto Attivo",
      description: "Alleanza tra genitori, scuole e adulti educanti: smartphone non prima della fine della seconda media e regole condivise tra famiglie.",
      url: "https://pattidigitali.it/civezzano-fornace-albiano",
      hasEvent: false
    },
    {
      id: "patto-gardolo-meano",
      name: "Patto Digitale Gardolo e Meano",
      area: "Trento Nord (Circoscrizioni di Gardolo e Meano · IC Trento 7)",
      status: "Patto Attivo",
      description: "Comunità educante attiva tra scuola, consulta genitori e realtà associative territoriali.",
      url: "https://pattidigitali.it/patto-digitale-di-gardolo-e-meano",
      hasEvent: false
    },
    {
      id: "patto-pergine",
      name: "Patto Digitale Pergine Valsugana",
      area: "Alta Valsugana (Pergine Valsugana · IC Pergine 1 e comunità)",
      status: "Patto Attivo",
      description: "Alleanza tra genitori, istituti scolastici e associazioni del territorio per il benessere digitale.",
      url: "https://pattidigitali.it/pergine",
      hasEvent: false
    },
    {
      id: "patto-rotaliana",
      name: "Patti Digitali Piana Rotaliana",
      area: "Piana Rotaliana (Lavis, Mezzolombardo, Mezzocorona, Terre d'Adige, San Michele)",
      status: "Patto Attivo",
      description: "Patti territoriali promossi dal Distretto Famiglia con linee guida specifiche 0-6 e 6-14 anni.",
      url: "https://pattidigitali.it/piana-rotaliana",
      hasEvent: false
    },
    {
      id: "patto-rovereto",
      name: "Patti Digitali Rovereto",
      area: "Vallagarina (Rovereto · IC Rovereto Nord e rete cittadina)",
      status: "Patto Attivo",
      description: "Comitato promotore e assemblee partecipate per l'attesa dello smartphone dopo i 14 anni.",
      url: "https://pattidigitali.it/rovereto",
      hasEvent: true
    },
    {
      id: "patto-cembra",
      name: "Patti Digitali Val di Cembra",
      area: "Val di Cembra (Cembra Lisignago, Albiano, Giovo, Segonzano, Sover)",
      status: "Patto Attivo",
      description: "Comunità attiva con il Piano Giovani e la rassegna teatrale 'Aspettando lo smartphone, vado a teatro'.",
      url: "https://pattidigitali.it/val-di-cembra",
      hasEvent: false
    },
    {
      id: "patto-rendena",
      name: "Patto Digitale Val Rendena",
      area: "Giudicarie (Val Rendena)",
      status: "Patto Attivo",
      description: "Due patti distinti, per la fascia 0-10 e per gli 11-14 anni, aperti anche a sanitari, sport e associazioni.",
      url: "https://pattidigitali.it/val-rendena",
      hasEvent: false
    },
    {
      id: "patto-primiero",
      name: "Patto Digitale Valli di Primiero, Vanoi e Mis",
      area: "Primiero (Primiero San Martino di Castrozza, Canal San Bovo, Mezzano, Imer, Sagron Mis)",
      status: "Patto Attivo",
      description: "Patto di comunità per le famiglie di infanzia, primaria e secondaria delle tre valli.",
      url: "https://pattidigitali.it/primiero-vanoi-mis/",
      hasEvent: false
    },
    {
      id: "patto-marzola",
      name: "Patto Digitale Marzola",
      area: "Collina Est & Vigolana (Povo, Villazzano, Vigolo Vattaro)",
      status: "In Avvio", // L'UNICO IN AVVIO! Non ha ancora una pagina su pattidigitali.it
      description: "Percorso in fase di costituzione per unire le comunità educanti dell'area Marzola e Altopiano della Vigolana.",
      isStarting: true,
      hasEvent: false
    }
  ],

  // ------------------------------------------------------------
  // PROSSIMI EVENTI NELLA PROVINCIA DI TRENTO
  // ------------------------------------------------------------
  trentinoEvents: [
    {
      id: "ev-rovereto-22dic",
      title: "Donna, oggi",
      category: "Parità di genere",
      initiative: "Casa delle donne e Centro Pace di Rovereto, con Patti Digitali Rovereto",
      territory: "Rovereto",
      locationBadge: "rovereto",
      date: "Martedì 22 Dicembre 2026",
      dateIso: "2026-12-22",
      time: "Ore 20:00",
      location: "Sala Filarmonica, Corso A. Rosmini 86, Rovereto",
      summary: "Una serata sulla parità di genere, un viaggio attraverso le difficoltà della donna contemporanea: dal coniugare lavoro e famiglia all'istigazione alla misoginia del web. Modera Chiara Sighele (presidente della Casa delle donne). Intervengono Lucia Berardi (autrice di 'Ritratti in fuga'), Alessandra Bianchi (psicologa e psicoterapeuta), Sandra Dorigotti (presidente ALFID, Rete EducAzione per la Parità di Genere) e Karin Modesti (co-fondatrice dei Patti Digitali di Rovereto). Con intermezzi musicali e di danza a cura di giovani musiciste e musicisti del territorio.",
      note: "Ingresso gratuito. Si consiglia di presentarsi 10 minuti prima dell'orario.",
      posterImg: "assets/eventi_patti_trentino/donna_oggi.jpeg",
      actionLabel: "Apri Locandina Ufficiale",
      actionLink: "assets/eventi_patti_trentino/donna_oggi.jpeg",
      isExternalEvent: true
    },
    {
      id: "ev-cembra-28nov",
      title: "IT'S A MATCH! — Spettacolo Teatrale Ragazzi",
      category: "Teatro & Comunità",
      initiative: "Patti Digitali Val di Cembra & Piano Giovani",
      territory: "Val di Cembra",
      locationBadge: "cembra",
      date: "Sabato 28 Novembre 2026",
      dateIso: "2026-11-28",
      time: "Ore 20:30",
      location: "Teatro Comunale di Cembra (Cembra Lisignago)",
      summary: "Spettacolo teatrale della Fondazione TRG all'interno della rassegna 'Aspettando lo smartphone, vado a teatro' della Stagione Teatrale Ragazzi 2026/2027. Regia e drammaturgia di Micol Jalla con Martina Montini e Letizia Russo. Consigliato dai 10 anni (durata 60 min).",
      note: "Ingresso unico € 5 acquistabile presso la cassa del teatro la sera dell'evento o in prevendita con Trentino Spettacoli.",
      posterImg: "assets/eventi_patti_trentino/cembra_teatro_match_28nov.jpeg",
      actionLabel: "Apri Locandina Ufficiale",
      actionLink: "assets/eventi_patti_trentino/cembra_teatro_match_28nov.jpeg",
      isExternalEvent: true
    }
  ]
};
