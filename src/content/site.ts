import type { L } from "./i18n";

export const brands = [
  "Gucci", "Genertel", "Banco BPM", "Vodafone", "TIM", "Sisal", "BMW", "Prénatal",
  "Damiani", "KFC", "Etro", "Fidia", "Bioscalin", "Perfetti Van Melle", "Gruppo Tecnocasa",
  "Fastweb", "La Feltrinelli", "Mareblu", "Ospedale Niguarda",
];

export const ui = {
  meta: {
    title: {
      it: "Mario Vignieri — Tech Lead · Senior Full-Stack & AI Engineer",
      en: "Mario Vignieri — Tech Lead · Senior Full-Stack & AI Engineer",
    },
    description: {
      it: "Tech Lead con oltre 15 anni di esperienza su piattaforme enterprise per banche, assicurazioni, telco, lusso e giochi regolamentati. Soluzioni AI su misura, dal modello alla produzione. Milano.",
      en: "Tech Lead with 15+ years building enterprise platforms for banking, insurance, telco, luxury and regulated gaming. Custom AI solutions, from model to production. Milan, Italy.",
    },
  },
  nav: {
    about: { it: "Chi sono", en: "About" },
    work: { it: "Progetti", en: "Work" },
    services: { it: "Servizi", en: "Services" },
    experience: { it: "Esperienza", en: "Experience" },
    contact: { it: "Contatti", en: "Contact" },
    modeLabel: { it: "Modalità Code", en: "Code mode" },
    modeHint: { it: "Mostra la struttura e il codice della pagina", en: "Show the page's structure and code" },
    menu: { it: "Menu", en: "Menu" },
    navLabel: { it: "Navigazione principale", en: "Main navigation" },
    skip: { it: "Vai al contenuto", en: "Skip to content" },
  },
  hero: {
    role: { it: "Tech Lead · Senior Full-Stack & AI Engineer", en: "Tech Lead · Senior Full-Stack & AI Engineer" },
    headline: [
      { it: "Guido team.", en: "I lead teams." },
      { it: "Scrivo codice.", en: "I write code." },
      { it: "Porto l'AI in produzione.", en: "I ship AI to production." },
    ] as L[],
    intro: {
      it: "Da oltre 15 anni progetto e rilascio piattaforme per banche, assicurazioni, telco, lusso e giochi regolamentati. Oggi unisco la guida tecnica dei team a soluzioni AI su misura, dal modello al rilascio.",
      en: "For more than 15 years I have designed and shipped platforms for banks, insurers, telcos, luxury brands and regulated gaming. Today I combine technical leadership with custom AI solutions, from the model to the release.",
    },
    available: { it: "Milano, Italia", en: "Milan, Italy" },
    ctaContact: { it: "Parliamone", en: "Let's talk" },
    ctaWork: { it: "Guarda i progetti", en: "See the work" },
    scroll: { it: "scorri", en: "scroll" },
    hint: { it: "muovi il cursore: il codice diventa design", en: "move your cursor: code turns into design" },
  },
  clients: {
    label: { it: "Ho lavorato per", en: "I've built for" },
  },
  about: {
    kicker: { it: "Chi sono", en: "About" },
    title: {
      it: "Un Tech Lead che non ha mai smesso di scrivere codice.",
      en: "A Tech Lead who never stopped writing code.",
    },
    body: [
      {
        it: "Sono Mario, Tech Lead e Senior Full-Stack Developer. Scrivo codice da oltre 15 anni ed è ancora la parte del lavoro che mi appassiona di più: prendere un problema complicato e trasformarlo in qualcosa che funziona davvero, in produzione, ogni giorno.",
        en: "I'm Mario, Tech Lead and Senior Full-Stack Developer. I've been writing code for more than 15 years and it's still the part of the job I love most: taking a complicated problem and turning it into something that really works, in production, every day.",
      },
      {
        it: "L'ho fatto in contesti molto diversi: e-commerce e portali telco, sistemi per banche e assicurazioni, piattaforme regolamentate per le lotterie nazionali e, negli ultimi anni, soluzioni di intelligenza artificiale, dalla computer vision agli assistenti basati su LLM. Cambiano le tecnologie, ma il metodo resta lo stesso: capire bene il problema, scegliere l'architettura più semplice che lo risolve, costruirla con cura.",
        en: "I've done it in very different settings: e-commerce and telco portals, systems for banks and insurers, regulated platforms for national lotteries and, in recent years, artificial intelligence solutions, from computer vision to LLM-based assistants. Technologies change, but the method stays the same: understand the problem well, choose the simplest architecture that solves it, build it with care.",
      },
      {
        it: "Negli anni sono passato a guidare team di sviluppo, senza mai allontanarmi dal codice. Penso che le decisioni tecniche migliori nascano lì vicino: per questo curo l'architettura, faccio code review, scrivo le parti più delicate e sblocco il team quando serve.",
        en: "Over the years I moved on to leading development teams, without ever stepping away from the code. I believe the best technical decisions are made close to it: that's why I look after the architecture, review code, write the trickiest parts and unblock the team when needed.",
      },
      {
        it: "Oggi lavoro ogni giorno con i coding agent, configurati su misura per ogni progetto. Per me sono uno strumento, non una scorciatoia: mi fanno risparmiare tempo sulle parti ripetitive, mentre progettazione, review e qualità restano il cuore del mio lavoro.",
        en: "Today I work with coding agents every day, configured specifically for each project. To me they're a tool, not a shortcut: they save me time on the repetitive parts, while design, review and quality remain at the heart of my work.",
      },
    ] as L[],
    stats: [
      { value: "15+", label: { it: "anni di esperienza", en: "years of experience" } },
      { value: "40+", label: { it: "progetti rilasciati", en: "projects shipped" } },
      { value: "8", label: { it: "sviluppatori guidati", en: "developers led" } },
      { value: "7", label: { it: "settori, dal bancario al lusso", en: "industries, banking to luxury" } },
    ] as { value: string; label: L }[],
    terminalHint: {
      it: "Preferisci il terminale? Scrivi help.",
      en: "Prefer the terminal? Type help.",
    },
  },
  work: {
    kicker: { it: "Progetti", en: "Selected work" },
    title: {
      it: "Dal riconoscimento dei brand in TV ai preventivatori assicurativi.",
      en: "From spotting brands on live TV to insurance quote engines.",
    },
    intro: {
      it: "Una selezione di quello che ho progettato e sviluppato, dall'AI in produzione alle piattaforme enterprise.",
      en: "A selection of what I've designed and built, from production AI to enterprise platforms.",
    },
    sideProject: { it: "Progetto personale", en: "Side project" },
    count: { it: "progetti", en: "projects" },
  },
  services: {
    kicker: { it: "Servizi", en: "Services" },
    title: { it: "Come posso aiutarti.", en: "How I can help." },
    intro: {
      it: "Quattro ambiti in cui porto esperienza concreta, dalla prima scelta architetturale al sistema che gira in produzione.",
      en: "Four areas where I bring hands-on experience, from the first architectural decision to the system running in production.",
    },
    items: [
      {
        tag: "lead",
        title: { it: "Tech leadership", en: "Tech leadership" },
        body: {
          it: "Architettura, scelte tecnologiche, code review e crescita del team. Faccio da ponte tra business, clienti e sviluppo, senza perdere il contatto con il codice.",
          en: "Architecture, technology choices, code review and team growth. I bridge business, clients and engineering without losing touch with the code.",
        },
      },
      {
        tag: "ai",
        title: { it: "Soluzioni AI su misura", en: "Custom AI solutions" },
        body: {
          it: "LLM, RAG e ricerca ibrida, computer vision, edge AI. Dal caso d'uso al modello giusto, fino a un sistema monitorato in produzione con costi sotto controllo.",
          en: "LLMs, RAG and hybrid search, computer vision, edge AI. From the use case to the right model, all the way to a monitored production system with costs under control.",
        },
      },
      {
        tag: "build",
        title: { it: "Prodotti full-stack", en: "Full-stack products" },
        body: {
          it: "Web app, PWA, app mobile e API: React, Next.js, Node.js, Laravel, Java Spring, Flutter. Con CI/CD, test e sicurezza (SSO, GDPR) pensati fin dall'inizio. Aiuto anche le aziende a rendere i propri siti accessibili, adeguandoli agli standard WCAG e allo European Accessibility Act.",
          en: "Web apps, PWAs, mobile apps and APIs: React, Next.js, Node.js, Laravel, Java Spring, Flutter. With CI/CD, testing and security (SSO, GDPR) designed in from day one. I also help companies make their websites accessible, bringing them in line with WCAG and the European Accessibility Act.",
        },
      },
      {
        tag: "agents",
        title: { it: "Sviluppo con agenti AI", en: "AI-assisted engineering" },
        body: {
          it: "Aiuto i team ad adottare i coding agent: server MCP, subagent, skill, hook e regole di review, per andare più veloci senza abbassare la qualità.",
          en: "I help teams adopt coding agents: MCP servers, subagents, skills, hooks and review rules, to move faster without lowering the bar.",
        },
      },
    ] as { tag: string; title: L; body: L }[],
  },
  experience: {
    kicker: { it: "Esperienza", en: "Experience" },
    title: { it: "Quindici anni, un filo rosso: il codice che regge in produzione.", en: "Fifteen years, one thread: code that holds up in production." },
  },
  skills: {
    kicker: { it: "Competenze", en: "Skills" },
    title: { it: "Lo stack.", en: "The stack." },
  },
  contact: {
    kicker: { it: "Contatti", en: "Contact" },
    title: { it: "Hai un progetto o un team da far crescere?", en: "Got a project, or a team to grow?" },
    body: {
      it: "Che si tratti di un progetto, di una collaborazione o di un'idea da valutare insieme, scrivimi: rispondo volentieri.",
      en: "Whether it's a project, a collaboration or an idea to look at together, drop me a line: I'm happy to talk.",
    },
    email: { it: "Email", en: "Email" },
    copy: { it: "Copia", en: "Copy" },
    copied: { it: "Copiata", en: "Copied" },
    copiedStatus: { it: "Email copiata negli appunti", en: "Email copied to the clipboard" },
    linkedin: { it: "LinkedIn", en: "LinkedIn" },
  },
  footer: {
    built: {
      it: "Progettato e sviluppato da me, in Next.js. Il sorgente è il mio biglietto da visita.",
      en: "Designed and built by me, in Next.js. The source is my business card.",
    },
  },
};

export type Experience = {
  period: string;
  role: L;
  company: string;
  place: string;
  body: L;
  stack: string[];
};

export const experience: Experience[] = [
  {
    period: "09/2022 — 10/2026",
    role: { it: "Technical Leader", en: "Technical Leader" },
    company: "Dentsu Creative",
    place: "Milano",
    body: {
      it: "Leadership tecnica di un team di 8 sviluppatori full-stack su progetti paralleli per Genertel, Banco BPM, Prénatal, BMW, Gucci, Damiani e KFC, con la responsabilità dell'architettura e un ruolo operativo su codice e code review. Qui ho avviato anche i progetti di computer vision ed edge AI.",
      en: "Tech Lead of a team of 8 full-stack developers on parallel projects for Genertel, Banco BPM, Prénatal, BMW, Gucci, Damiani and KFC, owning the architecture and staying hands-on with code and reviews. This is also where I started the computer vision and edge AI work.",
    },
    stack: ["TypeScript", "Next.js", "Python", "FastAPI", "C#/.NET", "Laravel", "Flutter", "ClickHouse", "Kubernetes", "AWS"],
  },
  {
    period: "01/2021 — 09/2022",
    role: { it: "Tech Lead & Full-Stack Developer", en: "Tech Lead & Full-Stack Developer" },
    company: "Tecnomedia (Gruppo Tecnocasa)",
    place: "Milano",
    body: {
      it: "Ho progettato e sviluppato le piattaforme usate ogni giorno dalla rete di agenzie del gruppo: l'ecosistema e-commerce ADV, il consenso cookie GDPR per tutti i brand e la libreria UI condivisa.",
      en: "Designed and built the platforms the group's agency network uses every day: the ADV e-commerce ecosystem, the GDPR cookie consent used by every brand and the shared UI library.",
    },
    stack: ["Laravel", "Vue.js", "MySQL", "Redis", "Elasticsearch", "Docker", "GitLab CI"],
  },
  {
    period: "04/2019 — 12/2020",
    role: { it: "Full-Stack Developer", en: "Full-Stack Developer" },
    company: "Cegeka, presso Sisal",
    place: "Milano",
    body: {
      it: "Ho riprogettato la piattaforma delle comunicazioni normative verso ADM per i giochi numerici e sviluppato un Enterprise Service Bus in Java per integrare il CRM con il trouble ticketing.",
      en: "Redesigned the regulatory reporting platform to ADM for number games, and built a Java Enterprise Service Bus integrating the CRM with trouble ticketing.",
    },
    stack: ["PHP", "Java", "Spring", "Oracle", "Memcached", "Jenkins"],
  },
  {
    period: "06/2017 — 03/2019",
    role: { it: "Team Leader & Full-Stack Developer", en: "Team Leader & Full-Stack Developer" },
    company: "Aubay",
    place: "Milano",
    body: {
      it: "Ho guidato un team di 6 sviluppatori su progetti per Vodafone, TIM e prodotti interni: il portale SPC per la Pubblica Amministrazione, piattaforme di performance e HR, monitoraggio, e un'app medica per l'Ospedale Niguarda.",
      en: "Led a team of 6 developers on projects for Vodafone, TIM and internal products: the SPC portal for the public sector, performance and HR platforms, monitoring tools and a medical app for Niguarda Hospital.",
    },
    stack: ["Laravel", "Node.js", "Electron", "React Native", "Ext JS", "Oracle"],
  },
  {
    period: "2011 — 2017",
    role: { it: "Developer", en: "Developer" },
    company: "Eterea, presso Fastweb e La Feltrinelli",
    place: "Milano",
    body: {
      it: "Portali fastweb.it e grandiaziende.fastweb.it, un robot RPA che chiude in automatico i ticket del customer care, e l'e-commerce lafeltrinelli.it sincronizzato con oltre 120 negozi.",
      en: "The fastweb.it and grandiaziende.fastweb.it portals, an RPA robot that automatically closes customer-care tickets, and the lafeltrinelli.it e-commerce synced with 120+ stores.",
    },
    stack: ["PHP", "MySQL", "JavaScript", "BI"],
  },
];

export const skills: { group: L; items: string[] }[] = [
  {
    group: { it: "AI / ML", en: "AI / ML" },
    items: ["LLM (Claude, OpenAI, Ollama)", "RAG", "Hybrid search", "YOLO", "DINOv2", "SAM 2", "OpenCV", "TensorRT", "Ray", "MLflow", "Edge AI"],
  },
  {
    group: { it: "Sviluppo con agenti AI", en: "AI-assisted development" },
    items: ["Coding agents", "MCP servers", "Subagents", "Skills", "Hooks", "Custom workflows"],
  },
  {
    group: { it: "Frontend e mobile", en: "Frontend & mobile" },
    items: ["React", "Next.js", "TypeScript", "Vue.js", "Flutter", "React Native", "PWA"],
  },
  {
    group: { it: "Backend e API", en: "Backend & APIs" },
    items: ["Node.js", "Express", "FastAPI", "Laravel", "C# / ASP.NET", "Java Spring", "REST", "GraphQL"],
  },
  {
    group: { it: "Dati", en: "Data" },
    items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "ClickHouse", "Redis", "Elasticsearch"],
  },
  {
    group: { it: "Cloud e DevOps", en: "Cloud & DevOps" },
    items: ["AWS", "Docker", "Kubernetes", "Helm", "GitHub Actions", "GitLab CI", "Jenkins"],
  },
  {
    group: { it: "Sicurezza e qualità", en: "Security & quality" },
    items: ["OAuth2 / SSO", "JWT", "RBAC", "GDPR", "WCAG / EAA", "Jest", "Pest", "Load testing", "Sentry", "Grafana"],
  },
  {
    group: { it: "Leadership", en: "Leadership" },
    items: ["Team leadership", "Agile / Scrum", "Architecture", "Code review", "Client & vendor management"],
  },
];
