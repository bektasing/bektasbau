export type Language = 'de' | 'en' | 'tr';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  details: string[];
  badge: string;
  image: string;
  formCategoryKey: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ingenieurbau' | 'gleitschalung' | 'baustahl' | 'wasserbau';
  categoryLabel: string;
  location: string;
  description: string;
  specs: string;
  image: string;
}

export const COMPANY_INFO = {
  name: 'Bektas Bau GmbH',
  sloganDe: 'Individuelle Lösungen',
  street: 'Berliner Straße 56',
  zipCity: '44143 Dortmund',
  country: 'Deutschland',
  phoneDisplay: '0231 18919870',
  phoneIntl: '+4923118919870',
  whatsappNumber: '4923118919870', // Can be updated in 1 place if mobile number is used
  emailPrimary: 'info@bektasbau.com',
  emailSecondary: 'info@bektasbaugmbh.de',
  hoursDe: 'Mo – Fr: 08:00 – 16:00 Uhr',
  hoursEn: 'Mon – Fri: 08:00 AM – 04:00 PM',
  hoursTr: 'Pzt – Cum: 08:00 – 16:00',
  ceo: 'Yasin Bektaş',
  registerCourt: 'Amtsgericht Dortmund',
  registerNumber: 'HRB 30634',
  coordinates: '51.5142° N, 7.4895° E',
};

export const translations = {
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über uns',
      services: 'Leistungen',
      gallery: 'Galerie & Projekte',
      inquiry: 'Projektanfrage',
      contact: 'Kontakt',
      cta: 'Projekt anfragen',
      topBarRegion: 'Dortmund • NRW • Deutschlandweit • NL & FR',
    },
    hero: {
      badge: 'INDIVIDUELLE LÖSUNGEN • MEISTERQUALIFIKATION IM BETON- & STAHLBETONBAU',
      titleMain: 'Ihr starker Partner im',
      titleHighlight: 'Hoch- & Ingenieurbau',
      titleSub: 'in Dortmund, Nordrhein-Westfalen & Europa',
      description:
        'Seit Jahren realisieren wir anspruchsvolle Bauprojekte im Bereich Hoch-, Beton- und Stahlbetonbau – von komplexen Brückenbauwerken über Wasseraufbereitungsanlagen bis hin zu großen Industrie- und Fabrikanlagen. Wir bieten Ihnen individuelle Lösungen, angepasst auf Ihre Wünsche, eine vertrauensvolle Zusammenarbeit und langjährige Erfahrung.',
      ctaPrimary: 'Jetzt Projekt anfragen',
      ctaSecondary: 'Unsere Leistungen',
      ctaWhatsapp: 'Kontakt per WhatsApp',
      stats: [
        { value: '60+', label: 'Qualifizierte Fachkräfte', sub: 'Eisenflechter, Schalungs- & Betonbauer' },
        { value: 'Meister', label: 'Geprüfte Qualifikation', sub: 'Eisen-, Schalungs- & Betonbau' },
        { value: 'DE · NL · FR', label: 'International im Einsatz', sub: 'NRW, bundesweit & Westeuropa' },
        { value: '100%', label: 'Termintreue & Präzision', sub: 'Verlässliche Großprojekt-Umsetzung' },
      ],
    },
    about: {
      eyebrow: 'ÜBER UNS — BEKTAS BAU GMBH',
      title: 'Technische Präzision und handwerkliche Meisterqualität für Groß- und Infrastrukturprojekte',
      lead: 'Als spezialisiertes Hoch- und Ingenieurbauunternehmen mit Sitz in Dortmund realisieren wir komplexe Bauvorhaben im Beton- und Stahlbetonbau – zuverlässig, präzise und termingerecht.',
      p1: 'Mit einem eingespielten Team aus über 60 qualifizierten Fachkräften übernehmen wir in Dortmund, ganz Nordrhein-Westfalen, deutschlandweit sowie international (unter anderem in den Niederlanden und Frankreich) anspruchsvolle Großprojekte im Industrie- und Infrastrukturbau.',
      p2: 'Unsere besondere Stärke liegt in der professionellen Baustahlverlegung – vom Schneiden, Biegen und Flechten über zertifizierte Muffenverbindungen bis hin zu Verlegearbeiten auf Großbaustellen und in Betonfertigteilwerken – sowie in sämtlichen Beton- und Stahlbetonarbeiten mit Meisterqualifikation.',
      highlights: [
        {
          title: 'Meisterqualifikation im Fokus',
          desc: 'Meistergeführte Ausführung im Eisen-, Schalungs- und Betonbau nach höchsten deutschen und europäischen Normen (DIN EN).',
        },
        {
          title: 'Über 60 eigene Fachkräfte',
          desc: 'Hohe Schlagkraft und Flexibilität bei Großprojekten durch qualifizierte Kolonnen für Bewehrungs-, Schalungs- und Betonarbeiten.',
        },
        {
          title: 'Internationale Projekterfahrung',
          desc: 'Erfolgreiche Umsetzung komplexer Infrastruktur-, Industrie- und Ingenieurbauwerke in Deutschland, den Niederlanden und Frankreich.',
        },
        {
          title: 'Von der Planung bis zur Ausführung',
          desc: 'Effiziente, sichere und lösungsorientierte Arbeitsweise – individuell abgestimmt auf Bauherren, Generalunternehmer und Fertigteilwerke.',
        },
      ],
      certBannerTitle: 'Offiziell eingetragenes Bauunternehmen',
      certBannerSub: 'Amtsgericht Dortmund • HRB 30634 • Geschäftsführer: Yasin Bektaş',
    },
    servicesSection: {
      eyebrow: 'UNSERE KOMPETENZEN & LEISTUNGEN',
      title: 'Maßgeschneiderte Bauleistungen im Hoch-, Industrie- und Ingenieurbau',
      subtitle:
        'Von der präzisen Bewehrungsverlegung bis zum komplexen Ingenieurbauwerk im Gleitschalungsverfahren: Wir decken das gesamte Leistungsspektrum im modernen Beton- und Stahlbetonbau ab.',
      inquireBtn: 'Diese Leistung anfragen',
      items: [
        {
          id: 'baustahl',
          code: '01',
          title: 'Professionelle Baustahlverlegung & Stahlverarbeitung',
          badge: 'Kernkompetenz',
          shortDesc:
            'Fachgerechtes Schneiden, Biegen und Flechten von Betonstahl sowie komplexe Bewehrungsarbeiten auf Großbaustellen und in Betonfertigteilwerken.',
          details: [
            'Schneiden, Biegen und Flechten von Baustahl nach Bewehrungsplan',
            'Zertifizierte Schraub- und Muffenverbindungen',
            'Vormontage schwerer Bewehrungskörbe für Brücken- und Tiefbau',
            'Kontinuierliche Unterstützung in Betonfertigteilwerken & vor Ort',
          ],
          image: '/images/img1.jpg',
          formCategoryKey: 'reinforcing_steel',
        },
        {
          id: 'betonbau',
          code: '02',
          title: 'Beton- & Stahlbetonarbeiten',
          badge: 'Meisterbetrieb',
          shortDesc:
            'Mit Meisterqualifikation im Eisen-, Schalungs- und Betonbau garantieren wir höchste handwerkliche Qualität und statische Sicherheit.',
          details: [
            'System- und Sonderschalungsbau für komplexe Geometrien',
            'Schwerlastfundamente, Bodenplatten, Wände und Decken',
            'Wasserundurchlässige Betonkonstruktionen (WU-Beton)',
            'Qualitätsgesicherte Betonage und Nachbehandlung',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'building_construction',
        },
        {
          id: 'brueckenbau',
          code: '03',
          title: 'Brückenbau & Unterführungen',
          badge: 'Infrastruktur',
          shortDesc:
            'Realisierung anspruchsvoller Ingenieurbauwerke für Straßen-, Schienen- und Wasserwege mit höchster Maßhaltigkeit.',
          details: [
            'Widerlager, Brückenpfeiler und Überbauten in Stahlbeton',
            'Straßen-, Bahn- und Fußgängerunterführungen',
            'Schwere Kranmontagen vorgefertigter Bewehrungselemente',
            'Termingerechte Umsetzung im laufenden Infrastrukturbetrieb',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'bridge_construction',
        },
        {
          id: 'wasserbau',
          code: '04',
          title: 'Wasseraufbereitungs\u00ADanlagen & Hochbehälter',
          badge: 'Wasserbau',
          shortDesc:
            'Spezialbauwerke für die Wasserwirtschaft: Rundbehälter, Kläranlagen, Trinkwasser-Hochbehälter und Rückhaltebecken.',
          details: [
            'Monolithische Rundbehälter und komplexe Ringbewehrungen',
            'Wasseraufbereitungs- und Klärwerksbecken',
            'Hochbehälter und Pumpwerke mit höchsten Dichtheitsanforderungen',
            'Beständige Betonoberflächen für aggressive Medien',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'hydraulic_engineering',
        },
        {
          id: 'turmbau',
          code: '05',
          title: 'Turmbau (Gleitschalung)',
          badge: 'Spezialverfahren',
          shortDesc:
            'Kontinuierlicher 24/7-Betonbau im Gleitschalungsverfahren für Silos, Industrietürme, Schächte und Hochhauskerne.',
          details: [
            'Präziser Gleitschalungsbau für hohe Vertikalbauwerke',
            'Siloanlagen, Kraftwerkstürme und Erschließungskerne',
            'Nahtlose Taktung von Bewehrungseinbau und Betonage im Schichtbetrieb',
            'Höchste Arbeitssicherheit in großen Arbeitshöhen',
          ],
          image: '/images/img3.jpg',
          formCategoryKey: 'civil_engineering',
        },
        {
          id: 'industriebau',
          code: '06',
          title: 'Industrie-, Anlagen- & Fabrikbau',
          badge: 'Großprojekte',
          shortDesc:
            'Tragfähige Stahlbeton- und Fundamentstrukturen für große Produktionsanlagen, Fabriken, Logistikzentren und Kraftwerke.',
          details: [
            'Großflächige Industrie- und Produktionshallen',
            'Schwingungsgedämpfte Maschinen- und Anlagenfundamente',
            'Umbau und Erweiterung im laufenden Industriebetrieb',
            'Projektumsetzung in NRW, deutschlandweit sowie in NL & FR',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'industrial_building',
        },
        {
          id: 'laermschutz',
          code: '07',
          title: 'Lärmschutzwandbau & Verkehrsbauwerke',
          badge: 'Immissionsschutz',
          shortDesc:
            'Errichtung langlebiger Lärmschutzwände, Stützmauern und Trasseneinfassungen entlang von Autobahnen, Bundesstraßen und Schienenwegen.',
          details: [
            'Gründungen, Pfahlkopfbalken und Sockelelemente',
            'Montage von Stahlbeton- und Lärmschutzwandsystemen',
            'Stützwände und Hangsicherungen im Verkehrswegebau',
            'Wirtschaftliche Serienfertigung und Montage',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'noise_protection',
        },
        {
          id: 'wohnbau',
          code: '08',
          title: 'Wohn- & Gewerbebau',
          badge: 'Hochbau',
          shortDesc:
            'Solider Rohbau, Geschosswohnungsbau sowie Büro- und Gewerbeobjekte mit maximaler Wirtschaftlichkeit und Bauqualität.',
          details: [
            'Mehrgeschossiger Wohnungsbau und Quartiersentwicklungen',
            'Gewerbe-, Büro- und Verwaltungsgebäude',
            'Tiefgaragen, Untergeschosse und tragende Stahlbetonkerne',
            'Schlüsselfertige Rohbauleistungen aus einer Hand',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'residential_building',
        },
      ] as ServiceItem[],
    },
    whatsappBanner: {
      title: 'Direkter Draht zu unserem Projektteam',
      subtitle: 'Haben Sie eine dringende Anfrage, Ausschreibung oder Frage zu unseren Kapazitäten? Schreiben Sie uns direkt per WhatsApp.',
      button: 'Nachricht per WhatsApp schreiben',
    },
    gallery: {
      eyebrow: 'GALERIE & REFERENZEN',
      title: 'Einblicke in unsere Baustellen & Großprojekte',
      subtitle:
        'Authentische Aufnahmen unserer laufenden und abgeschlossenen Projekte aus den Bereichen Brückenbau, Gleitschalung, Wasserbau und Baustahlverlegung.',
      filters: {
        all: 'Alle Projekte',
        ingenieurbau: 'Brücken- & Ingenieurbau',
        gleitschalung: 'Turmbau & Gleitschalung',
        wasserbau: 'Wasser- & Anlagenbau',
        baustahl: 'Baustahl & Bewehrung',
      },
      viewLarge: 'Vollbild ansehen',
      items: [
        {
          id: 'gal-1',
          title: 'Turmbau im Gleitschalungsverfahren',
          category: 'gleitschalung',
          categoryLabel: 'Turmbau & Gleitschalung',
          location: 'Industrieprojekt • Deutschland / Westeuropa',
          description:
            'Kontinuierliche Errichtung eines monumentalen Stahlbeton-Silo-/Turmbauwerks im 24-Stunden-Gleitschalungsverfahren inklusive Kraneinsatz und präziser Vertikalbewehrung.',
          specs: 'Gleitschalung • 24/7 Schichtbetrieb • Hochleistungsbeton',
          image: '/images/img3.jpg',
        },
        {
          id: 'gal-2',
          title: 'Rundbehälter- & Großanlagenbau',
          category: 'wasserbau',
          categoryLabel: 'Wasser- & Anlagenbau',
          location: 'Großbaustelle • Industrie- & Wasserbau',
          description:
            'Vogelperspektive auf ein hochkomplexes zylindrisches Stahlbetonbauwerk mit mehrlagiger Ring- und Radialbewehrung sowie maßgefertigter Rundschalung.',
          specs: 'komplexe Ringbewehrung • Rundschalung • >60 Fachkräfte Kapazität',
          image: '/images/img4.jpg',
        },
        {
          id: 'gal-3',
          title: 'Schwerlast-Kranmontage von Bewehrungskörben',
          category: 'ingenieurbau',
          categoryLabel: 'Brücken- & Ingenieurbau',
          location: 'Infrastruktur- & Brückenbauprojekt',
          description:
            'Einheben eines großformatigen, vorgeflochtenen Bewehrungskorbes mittels Mobilkran auf vorbereitete Brücken- und Pfeilerfundamente.',
          specs: 'Brückenbau • Präzisions-Vorfertigung • Schwerlastmontage',
          image: '/images/img2.jpg',
        },
        {
          id: 'gal-4',
          title: 'Fundament- & Sohlenbewehrung im Ingenieurbau',
          category: 'wasserbau',
          categoryLabel: 'Wasser- & Anlagenbau',
          location: 'Nordrhein-Westfalen',
          description:
            'Ausführung einer doppellagigen Fundament- und Baugrubenbewehrung mit umlaufender Schalung für ein Ingenieur- und Wasserbauwerk.',
          specs: 'WU-Betonbau • Fundamentsohle • Schalungs- & Bewehrungsbau',
          image: '/images/hero.jpg',
        },
        {
          id: 'gal-5',
          title: 'Zertifizierte Baustahlverlegung & Biegerei',
          category: 'baustahl',
          categoryLabel: 'Baustahl & Bewehrung',
          location: 'Baustellen & Betonfertigteilwerke',
          description:
            'Schneiden, Biegen, Flechten und Muffenverbindungen von hochfestem Betonstahl B500B nach statischen Ausführungsplänen.',
          specs: 'DIN EN ISO • Schneiden & Biegen • Muffenverbindungen',
          image: '/images/img1.jpg',
        },
      ] as GalleryItem[],
    },
    inquiry: {
      eyebrow: 'STRUKTURIERTE PROJEKTANFRAGE',
      title: 'Projektanfrage – Hochbau & Ingenieurbau',
      subtitle:
        'Nutzen Sie unser interaktives Formular für eine strukturierte Projektanfrage. Wir prüfen Ihr Vorhaben individuell und melden uns schnellstmöglich bei Ihnen.',
      stepLabel: 'Schritt',
      ofLabel: 'von',
      backBtn: 'Zurück',
      nextBtn: 'Weiter',
      submitEmailBtn: 'Anfrage per E-Mail senden',
      submitWhatsappBtn: 'Direkt per WhatsApp senden',
      copySummaryBtn: 'Projektdaten kopieren',
      copiedToast: 'Projektzusammenfassung in die Zwischenablage kopiert!',
      validationService: 'Bitte wählen Sie mindestens eine Bauleistung aus.',
      validationContact: 'Bitte geben Sie Ihren Namen, Ihre E-Mail-Adresse oder Telefonnummer an und bestätigen Sie den Datenschutzhinweis.',
      step1: {
        question: 'Für welche Bauleistung interessieren Sie sich? *',
        hint: 'Mehrfachauswahl möglich',
        options: [
          { key: 'reinforcing_steel', label: 'Baustahlverlegung (Eisenflechtarbeiten)' },
          { key: 'industrial_building', label: 'Industriebau & Fabrikanlagen' },
          { key: 'building_construction', label: 'Hochbau (Beton- & Stahlbetonbau)' },
          { key: 'civil_engineering', label: 'Ingenieurbau & Turmbau (Gleitschalung)' },
          { key: 'bridge_construction', label: 'Brückenbau & Unterführungen' },
          { key: 'hydraulic_engineering', label: 'Wasserbau & Wasseraufbereitungsanlagen' },
          { key: 'noise_protection', label: 'Lärmschutz / Lärmschutzwandbau' },
          { key: 'residential_building', label: 'Wohnungs- & Gewerbebau' },
          { key: 'steel_processing', label: 'Stahlverarbeitung (Schneiden, Biegen, Muffen)' },
          { key: 'accessories', label: 'Zubehör für Bauarbeiten & Fertigteilwerke' },
        ],
      },
      step2: {
        question: 'Wo befindet sich das Projekt & um welche Einsatzart handelt es sich?',
        regionLabel: 'Projektregion',
        regions: [
          'Dortmund & Ruhrgebiet',
          'Nordrhein-Westfalen (NRW)',
          'Deutschlandweit',
          'Niederlande / Frankreich / International',
        ],
        scopeLabel: 'Art der Zusammenarbeit',
        scopes: [
          'Komplettausführung (Schalung, Bewehrung & Betonage)',
          'Reine Baustahlverlegung / Eisenflechter-Kolonne',
          'Einsatz im Betonfertigteilwerk',
          'Nachunternehmer-Leistung für Großprojekt',
        ],
        locationPlaceholder: 'Optional: genaue Stadt / Projektstandort (z. B. Dortmund, Rotterdam...)',
      },
      step3: {
        question: 'Wann soll das Bauvorhaben starten?',
        timelineLabel: 'Geplanter Ausführungsbeginn',
        timelines: [
          'Kurzfristig / Sofort verfügbar',
          'In 1 bis 3 Monaten',
          'In 3 bis 6 Monaten',
          'Langfristige Planung / Ausschreibungsphase',
        ],
        volumeLabel: 'Geschätzter Projektumfang / Tonnage (optional)',
        volumePlaceholder: 'z. B. ca. 150 t Baustahl oder 2.500 m³ Beton / Zeitraum 4 Monate',
      },
      step4: {
        question: 'Welche Planungsunterlagen liegen bereits vor?',
        docsLabel: 'Vorhandene Dokumente (Mehrfachauswahl)',
        docs: [
          'Bewehrungs- und Schalungspläne',
          'Leistungsverzeichnis (LV) / Mengenstaffel',
          'Statische Berechnung / Ausführungsplanung',
          'Noch in der Entwurfs-/Kalkulationsphase',
        ],
        notesLabel: 'Projektbeschreibung / Besondere Anforderungen',
        notesPlaceholder: 'Beschreiben Sie kurz Ihr Bauvorhaben, besondere Anforderungen (z. B. Gleitschalung, WU-Beton, Schichtbetrieb) oder gewünschte Rückrufzeiten...',
      },
      step5: {
        question: 'Ihre Kontaktdaten für unser Angebot',
        companyLabel: 'Unternehmen / Organisation',
        companyPlaceholder: 'Musterbau GmbH (optional)',
        nameLabel: 'Ansprechpartner / Name *',
        namePlaceholder: 'Vor- und Nachname',
        emailLabel: 'E-Mail-Adresse *',
        emailPlaceholder: 'ihre.email@unternehmen.de',
        phoneLabel: 'Telefonnummer / Mobil *',
        phonePlaceholder: '+49 ...',
        privacyConsent:
          'Durch das Absenden stimme ich zu, dass die im Formular eingegebenen personenbezogenen Daten zur Bearbeitung der Anfrage und der personalisierten Beratung verarbeitet werden. Meine Einwilligung kann ich jederzeit mit Wirkung für die Zukunft widerrufen. Es gilt unsere Datenschutzerklärung.',
        summaryTitle: 'Ihre Projekt-Zusammenfassung',
      },
    },
    contact: {
      eyebrow: 'KONTAKT & STANDORT DORTMUND',
      title: 'Nehmen Sie direkt Kontakt mit uns auf',
      subtitle:
        'Ob konkrete Ausschreibung, Kapazitätsanfrage oder persönliche Beratung: Unser Team in Dortmund steht Ihnen Montag bis Freitag von 08:00 bis 16:00 Uhr zur Verfügung.',
      addressTitle: 'Unternehmenssitz',
      phoneTitle: 'Telefon & Zentrale',
      emailTitle: 'E-Mail-Adresse',
      hoursTitle: 'Öffnungszeiten',
      routeBtn: 'Route in Google Maps planen',
      formTitle: 'Schnellkontakt-Formular',
      formSubtitle: 'Senden Sie uns eine direkte Nachricht – wir antworten umgehend.',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Vor- und Nachname',
      emailLabel: 'E-Mail-Adresse *',
      emailPlaceholder: 'name@beispiel.de',
      phoneLabel: 'Telefonnummer',
      phonePlaceholder: 'Für einen schnellen Rückruf (optional)',
      messageLabel: 'Nachricht *',
      messagePlaceholder: 'Wie können wir Ihnen weiterhelfen?',
      privacyText:
        'Durch Klicken des „Abschicken“-Buttons stimme ich zu, dass die im Formular eingegebenen personenbezogenen Daten zur Bearbeitung der Anfrage und der personalisierten Beratung verarbeitet werden. Meine Einwilligungen kann ich jederzeit mit Wirkung für die Zukunft postalisch oder per E-Mail widerrufen. Es gilt unsere Datenschutzerklärung.',
      submitBtn: 'Abschicken',
      submitWhatsappAlt: 'Oder als WhatsApp senden',
      successMessage:
        'Vielen Dank! Ihr E-Mail-Programm wurde mit Ihrer Nachricht an info@bektasbau.com geöffnet. Alternativ können Sie uns jederzeit direkt unter 0231 18919870 erreichen.',
    },
    footer: {
      description:
        'Spezialisiertes Bauunternehmen für Hoch-, Beton- und Stahlbetonbau sowie professionelle Baustahlverlegung mit über 60 Fachkräften in Dortmund, NRW, deutschlandweit und international.',
      quickLinks: 'Navigation',
      servicesTitle: 'Kernkompetenzen',
      legalTitle: 'Rechtliches & Kontakt',
      imprint: 'Impressum',
      privacy: 'Datenschutzerklärung',
      cookies: 'Cookie-Einstellungen',
      rights: 'Alle Rechte vorbehalten.',
    },
    cookieBanner: {
      title: 'Datenschutz & Cookie-Einstellungen',
      text: 'Wir verwenden auf unserer Website technisch notwendige Funktionen, um Ihnen eine optimale Nutzererfahrung (z. B. Spracheinstellungen und interaktive Projektanfrage) zu bieten. Weitere Informationen finden Sie in unserer Datenschutzerklärung.',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      gallery: 'Gallery & Projects',
      inquiry: 'Project Inquiry',
      contact: 'Contact',
      cta: 'Request Quote',
      topBarRegion: 'Dortmund • NRW • Germany-wide • NL & FR',
    },
    hero: {
      badge: 'INDIVIDUAL SOLUTIONS • MASTER QUALIFICATION IN CONCRETE & REBAR ENGINEERING',
      titleMain: 'Your Strong Partner in',
      titleHighlight: 'Building & Civil Engineering',
      titleSub: 'in Dortmund, North Rhine-Westphalia & Europe',
      description:
        'For years we have implemented demanding construction projects in reinforced concrete and structural engineering – from complex bridge structures and water treatment plants to large industrial and factory facilities. Tailored solutions, trusted partnership, and proven expertise.',
      ctaPrimary: 'Request a Project Quote',
      ctaSecondary: 'Explore Services',
      ctaWhatsapp: 'Contact via WhatsApp',
      stats: [
        { value: '60+', label: 'Qualified Specialists', sub: 'Steel fixers, formwork & concrete pros' },
        { value: 'Master', label: 'Certified Qualification', sub: 'Rebar, formwork & concrete construction' },
        { value: 'DE · NL · FR', label: 'International Operations', sub: 'NRW, nationwide & Western Europe' },
        { value: '100%', label: 'On-Time & Precision', sub: 'Reliable large-scale project delivery' },
      ],
    },
    about: {
      eyebrow: 'ABOUT US — BEKTAS BAU GMBH',
      title: 'Technical Precision and Master Craftsmanship for Large-Scale & Infrastructure Projects',
      lead: 'As a specialized structural and civil engineering company based in Dortmund, we deliver complex concrete and reinforced concrete projects – reliably, precisely, and on schedule.',
      p1: 'With a dedicated team of over 60 qualified professionals, we execute demanding industrial and infrastructure construction projects in Dortmund, across North Rhine-Westphalia, throughout Germany, and internationally (including the Netherlands and France).',
      p2: 'Our core strength lies in professional reinforcing steel installation – from cutting, bending, and tying to certified coupler connections and installation on major construction sites and in precast concrete plants – alongside full-scope concrete construction with Master craftsman qualification.',
      highlights: [
        {
          title: 'Master Craftsman Qualification',
          desc: 'Master-certified execution in ironwork, formwork, and concrete construction meeting strict German and European DIN EN standards.',
        },
        {
          title: '60+ In-House Specialists',
          desc: 'High capacity and flexibility for major projects with experienced crews for reinforcement, formwork, and concrete placement.',
        },
        {
          title: 'International Track Record',
          desc: 'Proven execution of complex infrastructure, industrial, and civil engineering structures across Germany, the Netherlands, and France.',
        },
        {
          title: 'From Planning to Execution',
          desc: 'Efficient, safe, and solution-oriented workflows tailored to general contractors, project developers, and precast plants.',
        },
      ],
      certBannerTitle: 'Officially Registered German Construction Company',
      certBannerSub: 'Local Court Dortmund • HRB 30634 • Managing Director: Yasin Bektaş',
    },
    servicesSection: {
      eyebrow: 'OUR CORE COMPETENCIES & SERVICES',
      title: 'Tailored Construction Services in Structural, Industrial & Civil Engineering',
      subtitle:
        'From high-precision rebar installation to complex slipform tower construction: we cover the complete spectrum of modern concrete and structural engineering.',
      inquireBtn: 'Inquire About This Service',
      items: [
        {
          id: 'baustahl',
          code: '01',
          title: 'Reinforcing Steel Installation & Steel Processing',
          badge: 'Core Competency',
          shortDesc:
            'Professional cutting, bending, and tying of reinforcing steel as well as complex rebar installation on major construction sites and in precast concrete plants.',
          details: [
            'Cutting, bending, and tying of rebar according to structural blueprints',
            'Certified mechanical splice & coupler connections',
            'Prefabrication of heavy 3D rebar cages for bridges and foundations',
            'Dedicated crews for on-site projects and precast concrete plants',
          ],
          image: '/images/img1.jpg',
          formCategoryKey: 'reinforcing_steel',
        },
        {
          id: 'betonbau',
          code: '02',
          title: 'Concrete & Reinforced Concrete Works',
          badge: 'Master Certified',
          shortDesc:
            'With master qualification in iron, formwork, and concrete construction, we guarantee superior craftsmanship and structural integrity.',
          details: [
            'System and custom formwork for complex architectural geometries',
            'Heavy-duty foundations, base slabs, structural walls, and ceilings',
            'Water-impermeable concrete structures (WU-Beton)',
            'Quality-assured concrete pouring and curing',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'building_construction',
        },
        {
          id: 'brueckenbau',
          code: '03',
          title: 'Bridge Construction & Underpasses',
          badge: 'Infrastructure',
          shortDesc:
            'Execution of demanding civil engineering structures for road, rail, and waterway networks with uncompromising dimensional accuracy.',
          details: [
            'Reinforced concrete abutments, bridge piers, and superstructures',
            'Road, railway, and pedestrian underpasses',
            'Heavy crane installation of prefabricated reinforcement cages',
            'On-schedule execution within active infrastructure corridors',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'bridge_construction',
        },
        {
          id: 'wasserbau',
          code: '04',
          title: 'Water Treatment Plants & Elevated Tanks',
          badge: 'Hydraulic Engineering',
          shortDesc:
            'Specialized structures for water management: circular tanks, wastewater treatment plants, elevated reservoirs, and retention basins.',
          details: [
            'Monolithic circular tanks and complex radial/ring reinforcement',
            'Water treatment and sewage treatment basins',
            'Elevated water reservoirs and pumping stations with strict watertightness',
            'Durable concrete surfaces engineered for demanding environments',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'hydraulic_engineering',
        },
        {
          id: 'turmbau',
          code: '05',
          title: 'Tower Construction (Slipform Engineering)',
          badge: 'Specialized Method',
          shortDesc:
            'Continuous 24/7 slipform concrete construction for industrial silos, towers, shafts, and high-rise structural cores.',
          details: [
            'Precision slipform construction for tall vertical structures',
            'Industrial silos, power plant towers, and elevator cores',
            'Seamless synchronization of rebar placement and pouring in shifts',
            'Strict occupational safety protocols at extreme heights',
          ],
          image: '/images/img3.jpg',
          formCategoryKey: 'civil_engineering',
        },
        {
          id: 'industriebau',
          code: '06',
          title: 'Industrial, Plant & Factory Construction',
          badge: 'Major Projects',
          shortDesc:
            'High-load reinforced concrete and foundation structures for manufacturing plants, factories, logistics hubs, and energy facilities.',
          details: [
            'Large-scale industrial and production halls',
            'Vibration-isolated machine and plant foundations',
            'Conversions and expansions during ongoing industrial operations',
            'Project delivery across NRW, Germany, the Netherlands & France',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'industrial_building',
        },
        {
          id: 'laermschutz',
          code: '07',
          title: 'Noise Protection Walls & Traffic Infrastructure',
          badge: 'Noise Control',
          shortDesc:
            'Construction of durable noise barriers, retaining walls, and route enclosures along highways, federal roads, and railway lines.',
          details: [
            'Deep foundations, pile cap beams, and plinth elements',
            'Installation of reinforced concrete and acoustic wall systems',
            'Retaining walls and slope stabilization in transport infrastructure',
            'Cost-effective serial prefabrication and rapid installation',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'noise_protection',
        },
        {
          id: 'wohnbau',
          code: '08',
          title: 'Residential & Commercial Building',
          badge: 'Building Construction',
          shortDesc:
            'Solid structural shell construction for multi-story residential complexes, office buildings, and commercial properties.',
          details: [
            'Multi-family residential complexes and urban developments',
            'Commercial, office, and administrative buildings',
            'Underground parking garages, basements, and structural cores',
            'Turnkey structural shell construction from a single source',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'residential_building',
        },
      ] as ServiceItem[],
    },
    whatsappBanner: {
      title: 'Direct Line to Our Engineering Team',
      subtitle: 'Do you have an urgent tender, project inquiry, or question about our crew capacities? Message us directly via WhatsApp.',
      button: 'Write a Message on WhatsApp',
    },
    gallery: {
      eyebrow: 'GALLERY & REFERENCES',
      title: 'Visual Insights Into Our Construction Sites & Projects',
      subtitle:
        'Authentic photographs from our ongoing and completed projects in bridge construction, slipform towers, water treatment plants, and rebar engineering.',
      filters: {
        all: 'All Projects',
        ingenieurbau: 'Bridge & Civil Engineering',
        gleitschalung: 'Tower & Slipform',
        wasserbau: 'Water & Plant Construction',
        baustahl: 'Rebar & Steel Processing',
      },
      viewLarge: 'View Fullscreen',
      items: [
        {
          id: 'gal-1',
          title: 'Night-Shift Tower Construction via Slipform',
          category: 'gleitschalung',
          categoryLabel: 'Tower & Slipform',
          location: 'Industrial Project • Germany / Western Europe',
          description:
            'Continuous 24-hour slipform construction of a massive reinforced concrete silo/tower structure including tower crane operations and vertical reinforcement.',
          specs: 'Slipform • 24/7 Shift Operation • High-Performance Concrete',
          image: '/images/img3.jpg',
        },
        {
          id: 'gal-2',
          title: 'Circular Tank & Large-Scale Plant Engineering',
          category: 'wasserbau',
          categoryLabel: 'Water & Plant Construction',
          location: 'Major Site • Industrial & Hydraulic Engineering',
          description:
            'Aerial night view of a complex cylindrical reinforced concrete structure featuring multi-layer ring reinforcement and custom circular formwork.',
          specs: 'Complex Ring Rebar • Circular Formwork • 60+ Crew Capacity',
          image: '/images/img4.jpg',
        },
        {
          id: 'gal-3',
          title: 'Heavy Crane Hoisting of Prefabricated Rebar Cages',
          category: 'ingenieurbau',
          categoryLabel: 'Bridge & Civil Engineering',
          location: 'Infrastructure & Bridge Project',
          description:
            'Precision crane lifting of a large prefabricated 3D reinforcement cage onto prepared bridge pier and abutment foundations.',
          specs: 'Bridge Engineering • Prefabrication • Heavy Rigging',
          image: '/images/img2.jpg',
        },
        {
          id: 'gal-4',
          title: 'Foundation & Base Slab Reinforcement',
          category: 'wasserbau',
          categoryLabel: 'Water & Plant Construction',
          location: 'North Rhine-Westphalia (NRW)',
          description:
            'Execution of a double-layer foundation slab reinforcement with perimeter timber formwork for a civil and hydraulic engineering structure.',
          specs: 'Waterproof Concrete • Foundation Slab • Formwork & Rebar',
          image: '/images/hero.jpg',
        },
        {
          id: 'gal-5',
          title: 'Certified Reinforcing Steel & Processing',
          category: 'baustahl',
          categoryLabel: 'Rebar & Steel Processing',
          location: 'Construction Sites & Precast Concrete Plants',
          description:
            'Cutting, bending, tying, and mechanical coupling of high-strength B500B reinforcing steel according to structural blueprints.',
          specs: 'DIN EN ISO • Cutting & Bending • Coupler Systems',
          image: '/images/img1.jpg',
        },
      ] as GalleryItem[],
    },
    inquiry: {
      eyebrow: 'STRUCTURED PROJECT INQUIRY',
      title: 'Project Inquiry – Building Construction & Civil Engineering',
      subtitle:
        'Use our interactive configurator for a structured project inquiry. We will review your project individually and get back to you as soon as possible.',
      stepLabel: 'Step',
      ofLabel: 'of',
      backBtn: 'Back',
      nextBtn: 'Next Step',
      submitEmailBtn: 'Send Inquiry via Email',
      submitWhatsappBtn: 'Send Directly via WhatsApp',
      copySummaryBtn: 'Copy Project Summary',
      copiedToast: 'Project summary copied to clipboard!',
      validationService: 'Please select at least one construction service.',
      validationContact: 'Please enter your name, email or phone number, and accept the privacy notice.',
      step1: {
        question: 'Which construction service are you interested in? *',
        hint: 'Multiple selection possible',
        options: [
          { key: 'reinforcing_steel', label: 'Reinforcing steel installation (Baustahlverlegung)' },
          { key: 'industrial_building', label: 'Industrial building & factory plants' },
          { key: 'building_construction', label: 'Building construction (Concrete & reinforced concrete)' },
          { key: 'civil_engineering', label: 'Civil engineering & slipform tower construction' },
          { key: 'bridge_construction', label: 'Bridge construction & underpasses' },
          { key: 'hydraulic_engineering', label: 'Hydraulic engineering & water treatment plants' },
          { key: 'noise_protection', label: 'Noise protection walls' },
          { key: 'residential_building', label: 'Residential & commercial building' },
          { key: 'steel_processing', label: 'Steel processing (cutting, bending, couplers)' },
          { key: 'accessories', label: 'Accessories for construction work & precast plants' },
        ],
      },
      step2: {
        question: 'Where is the project located & what type of deployment is needed?',
        regionLabel: 'Project Region',
        regions: [
          'Dortmund & Ruhr Area',
          'North Rhine-Westphalia (NRW)',
          'Germany-wide',
          'Netherlands / France / International',
        ],
        scopeLabel: 'Type of Collaboration',
        scopes: [
          'Full execution (Formwork, reinforcement & concreting)',
          'Reinforcing steel installation / Rebar crew deployment',
          'Deployment in precast concrete plant',
          'Subcontractor package for major project',
        ],
        locationPlaceholder: 'Optional: specific city / site location (e.g., Dortmund, Rotterdam...)',
      },
      step3: {
        question: 'When is the planned start of construction?',
        timelineLabel: 'Planned Start Date',
        timelines: [
          'Immediately / Short-term',
          'In 1 to 3 months',
          'In 3 to 6 months',
          'Long-term planning / Tendering phase',
        ],
        volumeLabel: 'Estimated Scope / Tonnage (optional)',
        volumePlaceholder: 'e.g., approx. 150 t rebar or 2,500 m³ concrete / duration 4 months',
      },
      step4: {
        question: 'Which planning documents are already available?',
        docsLabel: 'Available Documents (Multiple selection)',
        docs: [
          'Reinforcement & formwork blueprints',
          'Bill of quantities (BoQ) / Tender specifications',
          'Structural calculations / Execution plans',
          'Still in design / estimation phase',
        ],
        notesLabel: 'Project Description / Special Requirements',
        notesPlaceholder: 'Briefly describe your project, special requirements (e.g., slipform, waterproof concrete, shift work), or preferred callback times...',
      },
      step5: {
        question: 'Your Contact Information for Our Proposal',
        companyLabel: 'Company / Organization',
        companyPlaceholder: 'Company Name (optional)',
        nameLabel: 'Contact Person / Name *',
        namePlaceholder: 'First and Last Name',
        emailLabel: 'Email Address *',
        emailPlaceholder: 'your.email@company.com',
        phoneLabel: 'Phone / Mobile Number *',
        phonePlaceholder: '+49 ...',
        privacyConsent:
          'By submitting, I agree that the personal data entered in the form will be processed to handle the inquiry and provide personalized consultation. I can revoke my consent at any time with effect for the future. Our privacy policy applies.',
        summaryTitle: 'Your Project Summary',
      },
    },
    contact: {
      eyebrow: 'CONTACT & HEADQUARTERS IN DORTMUND',
      title: 'Get in Touch With Us Directly',
      subtitle:
        'Whether you have a specific tender, capacity inquiry, or need personal consultation: our team in Dortmund is available Monday through Friday from 08:00 AM to 04:00 PM.',
      addressTitle: 'Headquarters',
      phoneTitle: 'Phone & Switchboard',
      emailTitle: 'Email Address',
      hoursTitle: 'Business Hours',
      routeBtn: 'Plan Route in Google Maps',
      formTitle: 'Quick Contact Form',
      formSubtitle: 'Send us a direct message – we respond promptly.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'name@company.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'For a quick callback (optional)',
      messageLabel: 'Message *',
      messagePlaceholder: 'How can we help with your construction project?',
      privacyText:
        'By clicking the "Submit" button, I agree that the personal data entered in the form will be processed to handle the inquiry and provide personalized consultation. I can revoke my consent at any time by mail or email. Our privacy policy applies.',
      submitBtn: 'Submit Message',
      submitWhatsappAlt: 'Or send via WhatsApp',
      successMessage:
        'Thank you! Your email client has been opened with your message to info@bektasbau.com. You can also reach us directly at +49 231 18919870.',
    },
    footer: {
      description:
        'Specialized construction company for building construction, reinforced concrete, and professional reinforcing steel installation with over 60 specialists in Dortmund, NRW, across Germany, and internationally.',
      quickLinks: 'Navigation',
      servicesTitle: 'Core Services',
      legalTitle: 'Legal & Contact',
      imprint: 'Imprint (Impressum)',
      privacy: 'Privacy Policy (Datenschutz)',
      cookies: 'Cookie Settings',
      rights: 'All rights reserved.',
    },
    cookieBanner: {
      title: 'Privacy & Cookie Settings',
      text: 'We use technically necessary functions on our website to provide you with an optimal user experience (e.g., language preferences and interactive project inquiry). See our Privacy Policy for details.',
      acceptAll: 'Accept All',
      essentialOnly: 'Essential Only',
    },
  },
  tr: {
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımızda',
      services: 'Hizmetlerimiz',
      gallery: 'Galeri & Projeler',
      inquiry: 'Proje Talebi',
      contact: 'İletişim',
      cta: 'Teklif İste',
      topBarRegion: 'Dortmund • NRW • Almanya Geneli • Hollanda & Fransa',
    },
    hero: {
      badge: 'ÖZEL ÇÖZÜMLER • BETON VE DEMİR DONATI İNŞAATINDA USTALIK (MEISTER) KALİTESİ',
      titleMain: 'Üst Yapı ve Mühendislik İnşaatında',
      titleHighlight: 'Güçlü Çözüm Ortağınız',
      titleSub: 'Dortmund, Kuzey Ren-Vestfalya ve Avrupa Genelinde',
      description:
        'Yıllardır köprü inşaatlarından su arıtma tesislerine, büyük endüstriyel tesislerden fabrika binalarına kadar beton ve betonarme alanında yüksek standartlı projelere imza atıyoruz. İhtiyaçlarınıza özel çözümler, güvene dayalı iş birliği ve yılların tecrübesi.',
      ctaPrimary: 'Hemen Proje Teklifi Alın',
      ctaSecondary: 'Hizmetlerimizi İnceleyin',
      ctaWhatsapp: 'WhatsApp ile İletişim',
      stats: [
        { value: '60+', label: 'Uzman Personel Kadrosu', sub: 'Demirci, kalıpçı ve beton uzmanları' },
        { value: 'Meister', label: 'Alman Ustalık Belgesi', sub: 'Demir, kalıp ve betonarme inşaatı' },
        { value: 'DE · NL · FR', label: 'Uluslararası Operasyon', sub: 'NRW, tüm Almanya, Hollanda & Fransa' },
        { value: '%100', label: 'Zamanında Teslim & Kalite', sub: 'Büyük ölçekli projelerde tam güven' },
      ],
    },
    about: {
      eyebrow: 'HAKKIMIZDA — BEKTAS BAU GMBH',
      title: 'Büyük Ölçekli Altyapı ve Endüstriyel Projelerde Teknik Hassasiyet ve Ustalık',
      lead: 'Dortmund merkezli uzman bir üst yapı ve mühendislik inşaat firması olarak, beton ve betonarme alanındaki kapsamlı projeleri güvenilir, hassas ve zamanında hayata geçiriyoruz.',
      p1: '60’tan fazla nitelikli uzmandan oluşan güçlü ekibimizle Dortmund, Kuzey Ren-Vestfalya (NRW), tüm Almanya ve uluslararası pazarda (özellikle Hollanda ve Fransa) endüstriyel ve altyapı projeleri üstleniyoruz.',
      p2: 'En büyük gücümüz; inşaat demiri kesme, bükme, bağlama (Eisenflechten), manşon bağlantıları ve hem şantiyelerde hem de prefabrik beton fabrikalarında profesyonel demir donatı montajı ile Meister (Ustalık) belgeli beton ve kalıp işlerimizdir.',
      highlights: [
        {
          title: 'Meister (Ustalık) Belgeli Kalite',
          desc: 'Demir, kalıp ve beton inşaatında Alman ve Avrupa standartlarına (DIN EN) tam uyumlu, ustalık belgeli uygulama.',
        },
        {
          title: '60+ Kişilik Uzman Kadro',
          desc: 'Büyük şantiyelerde ve acil terminli projelerde yüksek kapasite sağlayan deneyimli demir, kalıp ve beton ekipleri.',
        },
        {
          title: 'Uluslararası Proje Deneyimi',
          desc: 'Almanya genelinin yanı sıra Hollanda ve Fransa’daki büyük ölçekli altyapı ve sanayi projelerinde kanıtlanmış başarı.',
        },
        {
          title: 'Planlamadan Uygulamaya Tam Destek',
          desc: 'Ana yükleniciler, yatırımcılar ve prefabrik beton tesisleri için verimli, güvenli ve çözüm odaklı çalışma disiplini.',
        },
      ],
      certBannerTitle: 'Almanya Resmi Ticaret Siciline Kayıtlı İnşaat Şirketi',
      certBannerSub: 'Amtsgericht Dortmund • HRB 30634 • Genel Müdür: Yasin Bektaş',
    },
    servicesSection: {
      eyebrow: 'UZMANLIK ALANLARIMIZ & HİZMETLERİMİZ',
      title: 'Üst Yapı, Endüstriyel Tesis ve Mühendislik İnşaatında Profesyonel Çözümler',
      subtitle:
        'Hassas inşaat demiri montajından kayar kalıp (Gleitschalung) sistemiyle yükselen kule ve silolara kadar modern betonarme inşaatının tüm aşamalarında yanınızdayız.',
      inquireBtn: 'Bu Hizmet İçin Teklif Al',
      items: [
        {
          id: 'baustahl',
          code: '01',
          title: 'Profesyonel İnşaat Demiri Montajı & Çelik İşleme',
          badge: 'Ana Uzmanlık',
          shortDesc:
            'Büyük şantiyelerde ve prefabrik beton tesislerinde projeye uygun demir kesme, bükme, bağlama (Eisenflechten) ve donatı montajı.',
          details: [
            'Statik projeye uygun inşaat demiri kesme, bükme ve bağlama',
            'Sertifikalı manşon (Muffen) ve mekanik ek bağlantıları',
            'Köprü ve derin temel projeleri için ağır donatı kafeslerinin ön montajı',
            'Şantiyelerde ve prefabrik beton fabrikalarında sürekli ekip desteği',
          ],
          image: '/images/img1.jpg',
          formCategoryKey: 'reinforcing_steel',
        },
        {
          id: 'betonbau',
          code: '02',
          title: 'Beton ve Betonarme İşleri',
          badge: 'Meister Kalitesi',
          shortDesc:
            'Demir, kalıp ve beton inşaatındaki Meister (Ustalık) yetkinliğimizle en yüksek işçilik kalitesini ve statik güvenliği garanti ediyoruz.',
          details: [
            'Karmaşık geometriler için sistem kalıp ve özel kalıp çözümleri',
            'Ağır yük temelleri, radye temeller, perde duvarlar ve döşemeler',
            'Su geçirimsiz betonarme yapılar (WU-Beton)',
            'Kalite kontrollü beton dökümü ve kürleme işlemleri',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'building_construction',
        },
        {
          id: 'brueckenbau',
          code: '03',
          title: 'Köprü İnşaatı & Alt Geçitler',
          badge: 'Altyapı',
          shortDesc:
            'Karayolu, demiryolu ve su yolları için yüksek mühendislik gerektiren köprü, viyadük ve alt geçit projelerinin yapımı.',
          details: [
            'Betonarme kenar ayaklar, orta ayaklar ve köprü tabliyeleri',
            'Karayolu, demiryolu ve yaya alt geçit yapıları',
            'Önceden hazırlanmış dev donatı kafeslerinin ağır vinçle montajı',
            'İşleyen ulaşım hatlarında zamanında ve güvenli teslimat',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'bridge_construction',
        },
        {
          id: 'wasserbau',
          code: '04',
          title: 'Su Arıtma Tesisleri & Yüksek Su Depoları',
          badge: 'Su Yapıları',
          shortDesc:
            'Su yönetimi için özel mühendislik yapıları: dairesel havuzlar, arıtma tesisleri, yüksek su depoları ve yağmur suyu tutma havzaları.',
          details: [
            'Monolitik dairesel tanklar ve çok katmanlı halka donatı sistemleri',
            'İçme suyu ve atık su arıtma tesisi havuzları',
            'Yüksek sızdırmazlık gerektiren su depoları ve pompa istasyonları',
            'Kimyasal ve çevresel etkilere dayanıklı betonarme yüzeyler',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'hydraulic_engineering',
        },
        {
          id: 'turmbau',
          code: '05',
          title: 'Kule İnşaatı (Kayar Kalıp / Gleitschalung)',
          badge: 'Özel Yöntem',
          shortDesc:
            'Silolar, endüstriyel kuleler, şaftlar ve yüksek bina çekirdekleri için 7/24 kesintisiz kayar kalıp betonarme inşaatı.',
          details: [
            'Yüksek dikey yapılar için milimetrik kayar kalıp uygulaması',
            'Sanayi siloları, enerji santrali kuleleri ve asansör çekirdekleri',
            'Vardiyalı sistemde kesintisiz demir donatı ve beton dökümü',
            'Yüksek irtifada maksimum iş güvenliği standartları',
          ],
          image: '/images/img3.jpg',
          formCategoryKey: 'civil_engineering',
        },
        {
          id: 'industriebau',
          code: '06',
          title: 'Endüstriyel Tesis ve Fabrika İnşaatı',
          badge: 'Büyük Projeler',
          shortDesc:
            'Üretim tesisleri, fabrikalar, lojistik merkezleri ve enerji tesisleri için yüksek taşıma kapasiteli betonarme ve temel yapıları.',
          details: [
            'Geniş açıklıklı sanayi ve üretim tesisleri',
            'Titreşim sönümlemeli ağır makine ve türbin temelleri',
            'Üretim devam ederken gerçekleştirilen ek bina ve güçlendirme işleri',
            'NRW, Almanya geneli, Hollanda ve Fransa’da proje uygulaması',
          ],
          image: '/images/hero.jpg',
          formCategoryKey: 'industrial_building',
        },
        {
          id: 'laermschutz',
          code: '07',
          title: 'Gürültü Bariyerleri & Ulaşım Yapıları',
          badge: 'Çevre & Altyapı',
          shortDesc:
            'Otoyol, devlet yolu ve demiryolu hatları boyunca uzun ömürlü gürültü önleme duvarları (Lärmschutzwand) ve istinat yapıları.',
          details: [
            'Derin temeller, kazık başlık kirişleri ve soket elemanları',
            'Betonarme ve akustik gürültü bariyeri panellerinin montajı',
            'Ulaşım hatlarında istinat duvarları ve şev stabilizasyonu',
            'Seri ve ekonomik montaj çözümleri',
          ],
          image: '/images/img2.jpg',
          formCategoryKey: 'noise_protection',
        },
        {
          id: 'wohnbau',
          code: '08',
          title: 'Konut ve Ticari Bina İnşaatı',
          badge: 'Üst Yapı',
          shortDesc:
            'Çok katlı konut projeleri, ofis binaları ve ticari yapılar için yüksek kaliteli ve ekonomik kaba yapı (Rohbau) çözümleri.',
          details: [
            'Çok katlı konut kompleksleri ve kentsel yaşam projeleri',
            'Ticari binalar, ofis ve yönetim merkezleri',
            'Yeraltı otoparkları, bodrum katlar ve taşıyıcı betonarme çekirdekler',
            'Tek elden anahtar teslim kaba inşaat hizmetleri',
          ],
          image: '/images/img4.jpg',
          formCategoryKey: 'residential_building',
        },
      ] as ServiceItem[],
    },
    whatsappBanner: {
      title: 'Proje Ekibimizle Doğrudan İletişime Geçin',
      subtitle: 'Acil bir ihale, proje teklifi veya ekip kapasitemiz hakkında sorunuz mu var? Bize doğrudan WhatsApp üzerinden yazabilirsiniz.',
      button: 'WhatsApp’tan Mesaj Gönder',
    },
    gallery: {
      eyebrow: 'GALERİ & REFERANSLARIMIZ',
      title: 'Şantiyelerimizden ve Büyük Projelerimizden Kareler',
      subtitle:
        'Köprü inşaatı, kayar kalıp kule projeleri, su arıtma tesisleri ve çelik donatı uygulamalarımızdan gerçek şantiye görüntüleri.',
      filters: {
        all: 'Tüm Projeler',
        ingenieurbau: 'Köprü & Mühendislik',
        gleitschalung: 'Kule & Kayar Kalıp',
        wasserbau: 'Su & Tesis Yapıları',
        baustahl: 'Demir Donatı & Çelik',
      },
      viewLarge: 'Tam Ekran Gör',
      items: [
        {
          id: 'gal-1',
          title: 'Kayar Kalıp (Gleitschalung) ile Gece Kule İnşaatı',
          category: 'gleitschalung',
          categoryLabel: 'Kule & Kayar Kalıp',
          location: 'Endüstriyel Proje • Almanya / Batı Avrupa',
          description:
            '24 saat kesintisiz kayar kalıp teknolojisi, kule vinç operasyonu ve dikey donatı işçiliği ile yükselen devasa betonarme silo/kule yapısı.',
          specs: 'Kayar Kalıp • 7/24 Vardiya • Yüksek Dayanımlı Beton',
          image: '/images/img3.jpg',
        },
        {
          id: 'gal-2',
          title: 'Dairesel Arıtma / Su Tankı ve Büyük Tesis İnşaatı',
          category: 'wasserbau',
          categoryLabel: 'Su & Tesis Yapıları',
          location: 'Büyük Şantiye • Endüstriyel & Su Yapıları',
          description:
            'Çok katmanlı dairesel donatı ve özel eğrisel kalıp sistemiyle inşa edilen silindirik betonarme tesisin gece kuşbakışı görünümü.',
          specs: 'Dairesel Donatı • Özel Kalıp • 60+ Uzman Ekip Kapasitesi',
          image: '/images/img4.jpg',
        },
        {
          id: 'gal-3',
          title: 'Ön Üretimli Dev Donatı Kafeslerinin Vinçle Montajı',
          category: 'ingenieurbau',
          categoryLabel: 'Köprü & Mühendislik',
          location: 'Altyapı & Köprü Projesi',
          description:
            'Önceden bağlanmış büyük ölçekli 3 boyutlu donatı kafesinin mobil vinç yardımıyla köprü ayak temellerine hassas montajı.',
          specs: 'Köprü İnşaatı • Ön Montaj • Ağır Vinç Operasyonu',
          image: '/images/img2.jpg',
        },
        {
          id: 'gal-4',
          title: 'Mühendislik Yapılarında Temel ve Radye Donatısı',
          category: 'wasserbau',
          categoryLabel: 'Su & Tesis Yapıları',
          location: 'Kuzey Ren-Vestfalya (NRW)',
          description:
            'Su ve altyapı projesi için çevresel kalıp sistemiyle birlikte çift katmanlı ağır temel donatısının hazırlanması.',
          specs: 'WU-Beton • Radye Temel • Kalıp & Donatı İşçiliği',
          image: '/images/hero.jpg',
        },
        {
          id: 'gal-5',
          title: 'Sertifikalı İnşaat Demiri İşleme ve Montajı',
          category: 'baustahl',
          categoryLabel: 'Demir Donatı & Çelik',
          location: 'Şantiyeler & Prefabrik Beton Tesisleri',
          description:
            'Statik uygulama projelerine uygun B500B nervürlü inşaat çeliğinin kesilmesi, bükülmesi, bağlanması ve manşonlu eklenmesi.',
          specs: 'DIN EN ISO • Kesme & Bükme • Manşon Sistemleri',
          image: '/images/img1.jpg',
        },
      ] as GalleryItem[],
    },
    inquiry: {
      eyebrow: 'YAPILANDIRILMIŞ PROJE TALEBİ',
      title: 'Proje Talebi – Üst Yapı & Mühendislik İnşaatı',
      subtitle:
        'Yapılandırılmış bir proje talebi oluşturmak için interaktif formumuzu kullanın. Projenizi özel olarak inceleyip en kısa sürede size dönüş yapacağız.',
      stepLabel: 'Adım',
      ofLabel: '/',
      backBtn: 'Geri',
      nextBtn: 'İleri',
      submitEmailBtn: 'Talebi E-Posta ile Gönder',
      submitWhatsappBtn: 'Doğrudan WhatsApp ile Gönder',
      copySummaryBtn: 'Proje Özetini Kopyala',
      copiedToast: 'Proje özeti panoya kopyalandı!',
      validationService: 'Lütfen en az bir inşaat hizmeti seçiniz.',
      validationContact: 'Lütfen adınızı, e-posta veya telefon numaranızı girin ve veri koruma onayını işaretleyin.',
      step1: {
        question: 'Hangi inşaat hizmetiyle ilgileniyorsunuz? *',
        hint: 'Birden fazla seçim yapabilirsiniz',
        options: [
          { key: 'reinforcing_steel', label: 'İnşaat demiri montajı (Baustahlverlegung)' },
          { key: 'industrial_building', label: 'Endüstriyel bina ve fabrika inşaatı' },
          { key: 'building_construction', label: 'Üst yapı (Beton ve betonarme inşaatı)' },
          { key: 'civil_engineering', label: 'Mühendislik yapıları & Kayar kalıp kule inşaatı' },
          { key: 'bridge_construction', label: 'Köprü inşaatı ve alt geçitler' },
          { key: 'hydraulic_engineering', label: 'Su yapıları & Su arıtma tesisleri' },
          { key: 'noise_protection', label: 'Gürültü önleme duvarları (Lärmschutz)' },
          { key: 'residential_building', label: 'Konut ve ticari bina inşaatı' },
          { key: 'steel_processing', label: 'Çelik işleme (Kesme, bükme, manşon)' },
          { key: 'accessories', label: 'İnşaat aksesuarları & Prefabrik tesis desteği' },
        ],
      },
      step2: {
        question: 'Proje nerede yer alıyor ve nasıl bir çalışma modeli planlanıyor?',
        regionLabel: 'Proje Bölgesi',
        regions: [
          'Dortmund ve Ruhr Bölgesi',
          'Kuzey Ren-Vestfalya (NRW)',
          'Almanya Geneli',
          'Hollanda / Fransa / Uluslararası',
        ],
        scopeLabel: 'İş Birliği Modeli',
        scopes: [
          'Komple uygulama (Kalıp, demir donatı ve beton dökümü)',
          'Sadece inşaat demiri montajı / Demirci ekibi (Kolonne)',
          'Prefabrik beton fabrikasında ekip desteği',
          'Büyük projeler için taşeron / alt yüklenici paketi',
        ],
        locationPlaceholder: 'İsteğe bağlı: Şehir veya şantiye konumu (örn. Dortmund, Rotterdam...)',
      },
      step3: {
        question: 'Projenin planlanan başlangıç tarihi nedir?',
        timelineLabel: 'Planlanan Başlangıç',
        timelines: [
          'Acil / Hemen başlayabilir',
          '1 ile 3 ay içinde',
          '3 ile 6 ay içinde',
          'Uzun vadeli planlama / İhale aşamasında',
        ],
        volumeLabel: 'Tahmini Proje Hacmi / Tonaj (isteğe bağlı)',
        volumePlaceholder: 'örn. yaklaşık 150 ton demir veya 2.500 m³ beton / 4 ay süre',
      },
      step4: {
        question: 'Hangi proje dokümanları mevcut?',
        docsLabel: 'Mevcut Belgeler (Çoklu seçim)',
        docs: [
          'Donatı ve kalıp uygulama projeleri',
          'Keşif özeti / Metraj cetveli (LV)',
          'Statik hesaplar ve uygulama planları',
          'Henüz ön tasarım / maliyet hesabı aşamasında',
        ],
        notesLabel: 'Proje Açıklaması / Özel Gereksinimler',
        notesPlaceholder: 'Projenizi, özel gereksinimlerinizi (örn. kayar kalıp, WU-Beton, vardiyalı çalışma) kısaca açıklayın...',
      },
      step5: {
        question: 'Teklifimiz İçin İletişim Bilgileriniz',
        companyLabel: 'Firma / Kurum Adı',
        companyPlaceholder: 'Firma Adı (isteğe bağlı)',
        nameLabel: 'Yetkili Kişi / Ad Soyad *',
        namePlaceholder: 'Adınız ve Soyadınız',
        emailLabel: 'E-Posta Adresi *',
        emailPlaceholder: 'eposta@firmaniz.de',
        phoneLabel: 'Telefon / Cep Numarası *',
        phonePlaceholder: '+49 ...',
        privacyConsent:
          'Bu formu göndererek, girdiğim kişisel verilerin talebimin işlenmesi ve danışmanlık sağlanması amacıyla işlenmesini kabul ediyorum. Onayımı istediğim zaman iptal edebilirim. Gizlilik politikamız geçerlidir.',
        summaryTitle: 'Proje Talebi Özeti',
      },
    },
    contact: {
      eyebrow: 'İLETİŞİM & DORTMUND MERKEZ OFİS',
      title: 'Bizimle Doğrudan İletişime Geçin',
      subtitle:
        'İhale talepleriniz, ekip kapasitesi sorularınız veya proje danışmanlığı için Dortmund merkez ofisimiz Pazartesi - Cuma 08:00 - 16:00 saatleri arasında hizmetinizdedir.',
      addressTitle: 'Merkez Adres',
      phoneTitle: 'Telefon & Santral',
      emailTitle: 'E-Posta Adresi',
      hoursTitle: 'Çalışma Saatleri',
      routeBtn: 'Google Haritalar’da Yol Tarifi Al',
      formTitle: 'Hızlı İletişim Formu',
      formSubtitle: 'Bize doğrudan mesaj gönderin – en kısa sürede dönüş yapalım.',
      nameLabel: 'Ad Soyad',
      namePlaceholder: 'Adınız ve Soyadınız',
      emailLabel: 'E-Posta Adresi *',
      emailPlaceholder: 'isim@ornek.de',
      phoneLabel: 'Telefon Numarası',
      phonePlaceholder: 'Hızlı geri dönüş için (isteğe bağlı)',
      messageLabel: 'Mesajınız *',
      messagePlaceholder: 'İnşaat projenizde size nasıl yardımcı olabiliriz?',
      privacyText:
        '„Gönder“ butonuna tıklayarak, formda girdiğim kişisel verilerin talebin işlenmesi ve kişisel danışmanlık amacıyla işlenmesini kabul ediyorum. Onayımı istediğim zaman posta veya e-posta yoluyla geri çekebilirim. Gizlilik politikamız geçerlidir.',
      submitBtn: 'Gönder',
      submitWhatsappAlt: 'Veya WhatsApp ile Gönder',
      successMessage:
        'Teşekkür ederiz! Mesajınız info@bektasbau.com adresine gönderilmek üzere e-posta uygulamanızda hazırlandı. Ayrıca bize doğrudan 0231 18919870 numarasından ulaşabilirsiniz.',
    },
    footer: {
      description:
        'Dortmund, NRW, tüm Almanya ve uluslararası alanda 60’tan fazla uzman personeliyle üst yapı, betonarme ve profesyonel inşaat demiri montajı hizmeti sunan uzman inşaat şirketi.',
      quickLinks: 'Hızlı Menü',
      servicesTitle: 'Hizmetlerimiz',
      legalTitle: 'Yasal & İletişim',
      imprint: 'Künye (Impressum)',
      privacy: 'Veri Koruma (Datenschutz)',
      cookies: 'Çerez Ayarları',
      rights: 'Tüm hakları saklıdır.',
    },
    cookieBanner: {
      title: 'Gizlilik ve Çerez Ayarları',
      text: 'Web sitemizde size en iyi kullanıcı deneyimini (dil tercihi ve interaktif proje formu gibi) sunmak için teknik olarak gerekli işlevleri kullanıyoruz. Detaylar için Veri Koruma Politikamızı inceleyebilirsiniz.',
      acceptAll: 'Tümünü Kabul Et',
      essentialOnly: 'Sadece Gerekli Olanlar',
    },
  },
};
