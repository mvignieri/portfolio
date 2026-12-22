import type { L } from "./i18n";

export type Category = "ai" | "enterprise" | "product" | "web";

export type Project = {
  id: string;
  title: L;
  client: string;
  period?: string;
  categories: Category[];
  featured?: boolean;
  personal?: boolean;
  summary: L;
  highlights: L[];
  stack: string[];
  url?: string;
};

export const categoryLabels: Record<Category | "all", L> = {
  all: { it: "Tutti", en: "All" },
  ai: { it: "AI & Data", en: "AI & Data" },
  enterprise: { it: "Enterprise", en: "Enterprise" },
  product: { it: "App & prodotti", en: "Apps & products" },
  web: { it: "Siti & piattaforme", en: "Sites & platforms" },
};

export const projects: Project[] = [
  {
    id: "sponsor-vision",
    title: {
      it: "Analisi delle sponsorizzazioni sportive",
      en: "Sports sponsorship analytics",
    },
    client: "Dentsu Creative",
    categories: ["ai"],
    featured: true,
    summary: {
      it: "Piattaforma di computer vision che riconosce i marchi degli sponsor nelle trasmissioni sportive e ne calcola il valore pubblicitario (esposizione, GRP, AVE), incrociandolo con gli ascolti Auditel.",
      en: "A computer vision platform that spots sponsor brands in sports broadcasts and computes their advertising value (exposure, GRP, AVE), cross-referenced with Auditel TV ratings.",
    },
    highlights: [
      {
        it: "Pipeline video con YOLO e riconoscimento open-set dei brand con DINOv2 + FAISS",
        en: "Video pipeline with YOLO and open-set brand recognition with DINOv2 + FAISS",
      },
      {
        it: "Analisi delle occlusioni con SAM 2 e analytics su ClickHouse",
        en: "Occlusion analysis with SAM 2 and analytics on ClickHouse",
      },
      {
        it: "Elaborazione GPU su AWS con TensorRT, Ray e Kubernetes; ciclo di vita dei modelli con MLflow",
        en: "GPU processing on AWS with TensorRT, Ray and Kubernetes; model lifecycle with MLflow",
      },
    ],
    stack: ["YOLO", "DINOv2", "FAISS", "SAM 2", "TensorRT", "Ray", "Kubernetes", "ClickHouse", "MLflow", "AWS"],
  },
  {
    id: "retail-edge",
    title: { it: "Analisi delle vetrine retail", en: "Retail window analytics" },
    client: "Dentsu Creative",
    categories: ["ai"],
    featured: true,
    summary: {
      it: "Edge AI che misura l'attenzione dei passanti verso le vetrine, senza salvare nessuna immagine: privacy-by-design per fare A/B test degli allestimenti.",
      en: "Edge AI that measures how passers-by engage with shop windows without storing a single image: privacy by design, built for A/B testing window displays.",
    },
    highlights: [
      {
        it: "Tracking delle persone e stima di testa e sguardo ottimizzati con TensorRT",
        en: "People tracking plus head and gaze estimation optimised with TensorRT",
      },
      {
        it: "Eventi via MQTT su ClickHouse, dashboard in Grafana",
        en: "Events over MQTT into ClickHouse, dashboards in Grafana",
      },
    ],
    stack: ["Edge AI", "TensorRT", "OpenCV", "MQTT", "ClickHouse", "Grafana"],
  },
  {
    id: "kraven",
    title: { it: "Kraven, stylist AI conversazionale", en: "Kraven, a conversational AI stylist" },
    client: "Dentsu Creative",
    categories: ["ai", "product"],
    featured: true,
    summary: {
      it: "Assistente che consiglia outfit completi in chat, ricordando preferenze e contesto dell'utente e tenendo conto del meteo reale della sua città.",
      en: "An assistant that suggests complete outfits in chat, remembering the user's preferences and context and checking the real weather in their city.",
    },
    highlights: [
      {
        it: "Motore ibrido di regole e RAG con ricerca ibrida (FAISS + Elasticsearch)",
        en: "Hybrid rules + RAG engine with hybrid search (FAISS + Elasticsearch)",
      },
      {
        it: "Livello LLM multi-provider (Claude, GPT, Ollama) con controllo di token e costi",
        en: "Multi-provider LLM layer (Claude, GPT, Ollama) with token and cost tracking",
      },
      {
        it: "Agente che capisce l'intento e risolve i riferimenti (\"cambia le scarpe\")",
        en: "Agent that detects intent and resolves references (\"swap the shoes\")",
      },
    ],
    stack: ["Python", "FastAPI", "RAG", "FAISS", "Elasticsearch", "Claude", "OpenAI", "Ollama"],
  },
  {
    id: "genertel",
    title: { it: "Preventivatori Genertel", en: "Genertel insurance quote engines" },
    client: "Genertel",
    categories: ["enterprise", "product"],
    featured: true,
    summary: {
      it: "I preventivatori online per casa, persona, animali, mutuo e vita: dall'interfaccia al motore di calcolo delle tariffe, fino alla pipeline di rilascio.",
      en: "Online quote engines for home, personal, pet, mortgage and life insurance: from the UI to the pricing engine, all the way to the release pipeline.",
    },
    highlights: [
      {
        it: "SPA in React/Redux e backoffice con cui il marketing configura le landing",
        en: "React/Redux SPAs plus a back office where marketing configures each landing page",
      },
      {
        it: "Motore di calcolo in C# / ASP.NET Web API su SQL Server: tariffe, rischio, lead scoring, anonimizzazione GDPR",
        en: "C# / ASP.NET Web API pricing engine on SQL Server: rates, risk factors, lead scoring, GDPR anonymisation",
      },
      {
        it: "CI/CD con GitHub Actions e AWS CodeBuild, test automatici e audit di sicurezza dei pacchetti",
        en: "CI/CD with GitHub Actions and AWS CodeBuild, automated tests and package security audits",
      },
    ],
    stack: ["React", "Redux", "C#", "ASP.NET", "SQL Server", "GitHub Actions", "AWS"],
  },
  {
    id: "prenatal",
    title: { it: "Prénatal BabyTribe", en: "Prénatal BabyTribe" },
    client: "Prénatal",
    categories: ["product"],
    featured: true,
    summary: {
      it: "Ecosistema digitale per futuri genitori: un'app per iOS e Android che accompagna dalla gravidanza ai primi mesi, con lista nascita e carta fedeltà.",
      en: "A digital ecosystem for parents-to-be: an iOS and Android app that follows them from pregnancy to the first months, with a gift registry and loyalty card.",
    },
    highlights: [
      {
        it: "App Flutter con architettura a livelli, modello 3D del feto e lista nascita con pagamenti Adyen",
        en: "Flutter app with a layered architecture, a 3D fetus model and a gift registry with Adyen payments",
      },
      {
        it: "Single sign-on OAuth2 condiviso con l'e-commerce, incluso Sign in with Apple",
        en: "OAuth2 single sign-on shared with the e-commerce site, Sign in with Apple included",
      },
      {
        it: "API Laravel con Redis e pannello admin in Inertia.js",
        en: "Laravel API with Redis and an Inertia.js admin panel",
      },
    ],
    stack: ["Flutter", "Dart", "Laravel", "OAuth2", "Redis", "Adyen", "Firebase"],
  },
  {
    id: "repnorm",
    title: { it: "Comunicazioni normative verso ADM", en: "Regulatory reporting to ADM" },
    client: "Sisal",
    categories: ["enterprise"],
    featured: true,
    summary: {
      it: "Ho riprogettato la piattaforma che invia all'Agenzia delle Dogane e dei Monopoli le comunicazioni obbligatorie per SuperEnalotto, Eurojackpot e gli altri giochi numerici.",
      en: "I redesigned the platform that sends Italy's Customs and Monopolies Agency (ADM) the mandatory reports for SuperEnalotto, Eurojackpot and the other number games.",
    },
    highlights: [
      {
        it: "Dati da MDM, servizi REST dell'ESB e code STOMP; messaggi XML su più versioni del protocollo",
        en: "Data from MDM, ESB REST services and STOMP queues; XML messages across protocol versions",
      },
      {
        it: "Recupero dei messaggi in errore e monitoraggio in tempo reale con alert",
        en: "Failed-message recovery and real-time monitoring with alerts",
      },
    ],
    stack: ["PHP", "Oracle", "ESB", "STOMP", "XML", "Memcached", "Java", "Spring"],
  },
  {
    id: "banco-bpm",
    title: { it: "Banco BPM", en: "Banco BPM" },
    client: "Banco BPM",
    categories: ["enterprise", "web"],
    summary: {
      it: "Il frontend del sito commerciale headless della banca, con store locator delle filiali e moduli collegati ai servizi bancari.",
      en: "The front end of the bank's headless commercial website, with a branch locator and forms wired to banking services.",
    },
    highlights: [
      {
        it: "Next.js con rendering lato server su Node.js/Express e contenuti via GraphQL",
        en: "Next.js with server-side rendering on Node.js/Express, content over GraphQL",
      },
      {
        it: "Cache su Memcached, logging strutturato e test di carico con Artillery",
        en: "Memcached caching, structured logging and load testing with Artillery",
      },
    ],
    stack: ["Next.js", "React", "Node.js", "GraphQL", "SOAP", "Memcached", "AWS"],
  },
  {
    id: "gucci-service-tool",
    title: { it: "Gucci Service Tool", en: "Gucci Service Tool" },
    client: "Gucci",
    categories: ["enterprise"],
    summary: {
      it: "Il gestionale con cui i team del brand ordinano e gestiscono gli asset media per paesi e punti vendita, con un flusso di approvazione a più stati.",
      en: "The internal tool the brand's teams use to order and manage media assets for each country and store, with a multi-step approval flow.",
    },
    highlights: [
      {
        it: "Ruoli e permessi granulari, notifiche a ogni passaggio, tabelle lato server",
        en: "Fine-grained roles and permissions, notifications at every step, server-side tables",
      },
      {
        it: "Evoluzione fino a Laravel 12, Docker e rilascio con GitLab CI su AWS EC2",
        en: "Evolved up to Laravel 12, Docker and GitLab CI deployments to AWS EC2",
      },
    ],
    stack: ["Laravel", "PHP 8", "MySQL", "Docker", "GitLab CI", "AWS EC2"],
  },
  {
    id: "headless-sites",
    title: { it: "Siti headless e multi-paese", en: "Headless, multi-country sites" },
    client: "Damiani · KFC · Bioscalin · Etro · Fidia · Gucci",
    categories: ["web"],
    summary: {
      it: "Siti per brand del lusso, del food e del pharma: catalogo, store locator, magazine e strumenti interattivi, in più lingue e più paesi.",
      en: "Sites for luxury, food and pharma brands: catalogues, store locators, magazines and interactive tools, in many languages and countries.",
    },
    highlights: [
      {
        it: "Next.js con rendering lato server, GraphQL e cache su Redis, container su AWS ECS",
        en: "Next.js with server-side rendering, GraphQL and Redis caching, containers on AWS ECS",
      },
      {
        it: "Il portale Gucci Equilibrium in oltre 10 lingue",
        en: "The Gucci Equilibrium portal in more than 10 languages",
      },
      {
        it: "Mareblu in Ruby on Rails su Kubernetes con Helm",
        en: "Mareblu in Ruby on Rails on Kubernetes with Helm",
      },
    ],
    stack: ["Next.js", "WordPress", "GraphQL", "Contentful", "Redis", "AWS ECS", "Rails"],
  },
  {
    id: "bmw-pvm",
    title: { it: "BMW Excellence Club e PWA eventi", en: "BMW Excellence Club and event PWA" },
    client: "BMW · Perfetti Van Melle",
    categories: ["product"],
    summary: {
      it: "La piattaforma su invito per i clienti BMW e una PWA offline-first con cui le hostess raccolgono i contatti agli eventi di Vigorsol, Frisk e Goleador.",
      en: "An invitation-only platform for BMW customers, and an offline-first PWA that event staff use to collect leads for Vigorsol, Frisk and Goleador.",
    },
    highlights: [
      {
        it: "API Laravel con JWT, registro degli accessi ai dati secondo il GDPR, pannelli per admin e concessionari",
        en: "Laravel API with JWT, GDPR data-access logging, panels for admins and dealers",
      },
      {
        it: "PWA in React con sincronizzazione in background verso il CRM",
        en: "React PWA with background sync to the CRM",
      },
    ],
    stack: ["Laravel", "Vue", "React", "PWA", "Workbox", "AWS S3"],
  },
  {
    id: "adv",
    title: { it: "Ecosistema e-commerce ADV", en: "ADV e-commerce ecosystem" },
    client: "Gruppo Tecnocasa",
    categories: ["enterprise", "product"],
    summary: {
      it: "La piattaforma con cui le agenzie della rete acquistano servizi pubblicitari e firmano i contratti per le riviste del gruppo.",
      en: "The platform the network's agencies use to buy advertising services and sign contracts for the group's magazines.",
    },
    highlights: [
      {
        it: "API REST centrale in Laravel: catalogo, ordini, borsellino elettronico, contratti",
        en: "Central Laravel REST API: catalogue, orders, e-wallet, contracts",
      },
      {
        it: "Tre SPA in Vue per shop, firma elettronica dei contratti e backoffice",
        en: "Three Vue SPAs for the shop, e-signing contracts and the back office",
      },
      {
        it: "SSO OAuth2/JWT, gateway WSO2, banner cookie GDPR adottato da tutti i brand",
        en: "OAuth2/JWT SSO, WSO2 gateway, a GDPR cookie banner used by every brand",
      },
    ],
    stack: ["Laravel", "Vue", "MySQL", "Redis", "Elasticsearch", "GitLab CI"],
  },
  {
    id: "analytics",
    title: { it: "Piattaforme interne di analytics", en: "Internal analytics platforms" },
    client: "Dentsu Creative",
    categories: ["ai", "enterprise"],
    summary: {
      it: "Analisi delle campagne di influencer marketing e reportistica delle ore lavorate, con dashboard veloci anche su grandi volumi di dati.",
      en: "Influencer campaign analytics and timesheet reporting, with dashboards that stay fast on large datasets.",
    },
    highlights: [
      {
        it: "API Laravel JSON:API con pre-aggregazioni in coda",
        en: "Laravel JSON:API APIs with queued pre-aggregations",
      },
      {
        it: "JWT e RBAC, SPA in Vue con grafici ECharts, test con Jest e Pest",
        en: "JWT and RBAC, Vue SPA with ECharts, tests with Jest and Pest",
      },
    ],
    stack: ["Laravel", "Vue", "MySQL", "ECharts", "Pest", "Jest"],
  },
  {
    id: "spc",
    title: { it: "Portale contratti SPC Vodafone – PA", en: "Vodafone SPC contracts portal" },
    client: "Vodafone",
    categories: ["enterprise"],
    summary: {
      it: "La gestione dei contratti di connettività tra Vodafone e la Pubblica Amministrazione nella convenzione Consip.",
      en: "Managing connectivity contracts between Vodafone and Italy's public administration under the Consip framework.",
    },
    highlights: [
      {
        it: "Piani dei fabbisogni con flusso di approvazione, monitoraggio degli SLA e calcolo delle penali",
        en: "Requirement plans with approval flow, SLA monitoring and penalty calculation",
      },
      {
        it: "API Laravel su Oracle, autenticazione a due fattori e profili per ruolo",
        en: "Laravel API on Oracle, two-factor authentication and role-based profiles",
      },
    ],
    stack: ["Laravel", "Oracle", "2FA", "REST"],
  },
  {
    id: "telco-platforms",
    title: { it: "Piattaforme performance, HR e operations", en: "Performance, HR and operations platforms" },
    client: "Vodafone · TIM",
    categories: ["enterprise"],
    summary: {
      it: "KPI e incentivi del customer care, gamification, personale della rete di negozi, logistica dei corsi della TIM Academy e la console di monitoraggio dei servizi Vodafone.",
      en: "Customer-care KPIs and incentives, gamification, retail staff management, TIM Academy course logistics and a monitoring console for Vodafone services.",
    },
    highlights: [
      {
        it: "Micro-framework MVC in PHP scritto da zero per la console di monitoraggio",
        en: "An MVC micro-framework written from scratch in PHP for the monitoring console",
      },
      {
        it: "Tool desktop in Electron per riconciliare le numerazioni telefoniche con i dati del Ministero",
        en: "Electron desktop tool reconciling phone number ranges with Ministry data",
      },
    ],
    stack: ["Laravel", "PHP", "Oracle", "Ext JS", "LDAP", "Electron", "D3.js"],
  },
  {
    id: "niguarda",
    title: { it: "App per dispositivo medico", en: "Medical device app" },
    client: "Ospedale Niguarda",
    categories: ["product"],
    summary: {
      it: "App React Native che controlla via Bluetooth un dispositivo per il monitoraggio della vista dopo gli interventi chirurgici.",
      en: "A React Native app that drives, over Bluetooth, a device that monitors patients' sight after surgery.",
    },
    highlights: [],
    stack: ["React Native", "Bluetooth LE"],
  },
  {
    id: "fastweb-rpa",
    title: { it: "Robot RPA per il customer care", en: "RPA robot for customer care" },
    client: "Fastweb",
    period: "2015",
    categories: ["ai", "enterprise"],
    summary: {
      it: "Un robot software che chiude in automatico i ticket di assistenza attraversando i sistemi aziendali, prima che \"RPA\" diventasse una parola di moda.",
      en: "A software robot that closes support tickets automatically by working through the company's systems, before \"RPA\" was a buzzword.",
    },
    highlights: [
      {
        it: "Macchina a stati su BMC Remedy, SSH verso i server di posta e smistamento dei ticket mobile",
        en: "State machine over BMC Remedy, SSH to mail servers and routing of mobile tickets",
      },
    ],
    stack: ["PHP", "MySQL", "iMacros", "SSH"],
  },
  {
    id: "feltrinelli",
    title: { it: "E-commerce lafeltrinelli.it", en: "lafeltrinelli.it e-commerce" },
    client: "La Feltrinelli",
    period: "2011–2014",
    categories: ["web"],
    summary: {
      it: "E-commerce con backoffice completo e sincronizzazione con oltre 120 negozi, più database, server e BI.",
      en: "E-commerce with a full back office and sync with more than 120 stores, plus databases, servers and BI.",
    },
    highlights: [],
    stack: ["E-commerce", "BI", "SQL"],
  },
  {
    id: "homemanager",
    title: { it: "HomeManager", en: "HomeManager" },
    client: "Side project",
    categories: ["ai", "product"],
    personal: true,
    summary: {
      it: "PWA per gestire la casa insieme: board Kanban, ruoli, aggiornamenti in tempo reale e un assistente ricette basato su Claude.",
      en: "A PWA for running a home together: Kanban board, roles, real-time updates and a recipe assistant powered by Claude.",
    },
    highlights: [
      {
        it: "Web Push multi-dispositivo, Google Calendar, statistiche con job pianificati",
        en: "Multi-device Web Push, Google Calendar, stats built by scheduled jobs",
      },
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Drizzle", "Claude API", "Vercel"],
  },
  {
    id: "maidmate",
    title: { it: "MaidMate", en: "MaidMate" },
    client: "Side project",
    categories: ["product"],
    personal: true,
    summary: {
      it: "PWA per coordinare proprietari di casa e collaboratori domestici, con attività ricorrenti generate da job pianificati, check-in e report PDF.",
      en: "A PWA that coordinates homeowners and housekeepers, with recurring tasks generated by scheduled jobs, check-ins and PDF reports.",
    },
    highlights: [],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Vercel"],
  },
];
