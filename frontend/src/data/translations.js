const translations = {
  en: {
    nav: {
      skills: "Skills",
      experience: "Experience",
      certifications: "Certifications",
      contact: "Contact",
      getInTouch: "Get in Touch",
    },
    hero: {
      badge: "Available for opportunities",
      title: "FullStack .NET Developer & Application Security Engineer",
      summary:
        "Full-Stack .NET Developer with 10+ years of experience designing and delivering scalable enterprise applications across the financial, airline, and software sectors. Expert in C#, .NET 10, Angular 21, RESTful APIs, IAM (OpenID Connect / OAuth 2.0), and Azure DevOps CI/CD. Focused on performance, resilience (Active/Active), and security integrated into the software development lifecycle (AppSec, SAST, OWASP ASVS, TDFR), with experience leading technical refinements, unblocking cross-team dependencies, and accelerating delivery through AI-assisted engineering (GitHub Copilot, Claude Code, Spec-Driven Development).",
      yearsExp: "Years Experience",
      projects: "Projects Delivered",
      viewExp: "View Experience",
      contactMe: "Contact Me",
    },
    skills: {
      label: "Skills",
      title: "Technical Expertise",
      subtitle: "Technologies and tools I work with daily",
    },
    experience: {
      label: "Experience",
      title: "Professional Journey",
      subtitle: "A timeline of my career in software development",
      current: "Current",
      showDetails: "Show details",
      hideDetails: "Hide details",
      techStack: "Tech Stack",
      client: "Client",
    },
    credentials: {
      label: "Certifications",
      title: "Certifications, Education & Languages",
      subtitle: "Professional credentials, academic background, and language proficiency",
      certifications: "Certifications",
      education: "Education",
      languages: "Languages",
    },
    certificationItems: [
      { title: "Introduction to Artificial Intelligence", issuer: "Microsoft Certified" },
      { title: "Azure Fundamentals", issuer: "Microsoft Certified" },
      { title: "RESTful API & GraphQL with ASP.NET Core", issuer: "Pluralsight Specialization" },
      { title: "Backend & Frontend Degree (Node.js / React.js)", issuer: "Platzi Specialization" },
    ],
    educationItems: [
      { degree: "Web Application Development (CFGS)" },
    ],
    contact: {
      label: "Contact",
      title: "Let's Connect",
      subtitle: "Feel free to reach out for collaborations or opportunities",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Name",
      message: "Message",
      namePlaceholder: "Your name",
      messagePlaceholder: "Your message...",
      send: "Send Message",
      sending: "Sending...",
      sent: "Message sent!",
      sentSub: "Thanks for reaching out. I'll get back to you soon.",
      error: "Failed to send message. Please try again or email directly.",
      validationName: "Please enter a name between 2 and 80 characters.",
      validationMessage: "Please enter a message between 10 and 2000 characters.",
    },
    footer: {
      rights: "All rights reserved.",
    },
    months: {
      January: "January", February: "February", March: "March",
      April: "April", May: "May", June: "June",
      July: "July", August: "August", September: "September",
      October: "October", November: "November", December: "December",
    },
    present: "Present",
    duration: { yr: "year", yrs: "years", mon: "month", mons: "months" },
    skillCategories: {
      "Languages & Frameworks": "Languages & Frameworks",
      "Backend & APIs": "Backend & APIs",
      "Authentication & Security": "Authentication & Security",
      "Databases": "Databases",
      "Cloud & DevOps": "Cloud & DevOps",
      "Testing & Performance": "Testing & Performance",
      "Tools & Methodologies": "Tools & Methodologies",
      "Additional": "Additional",
      "AI & Development": "AI & Development",
    },
    locations: { "Remote": "Remote" },
    languageNames: {
      Catalan: "Catalan",
      English: "English",
      Hindi: "Hindi",
      Spanish: "Spanish",
      Konkani: "Konkani",
    },
    proficiencyLevels: {
      "Native or Bilingual": "Native or Bilingual",
      "Full Professional": "Full Professional",
      "Professional Working": "Professional Working",
    },
    roles: {
      0: {
        project: "Wolters Kluwer OneID (AAA Service) - Centralized IAM and Single Sign-On (SSO) authentication platform for Wolters Kluwer Europe. Manages permissions, licenses, and external OIDC Client ID / Scope token issuance for platform APIs via a centralized Entity Graph (SQL Server & Azure AD B2C), supporting MFA, non-federated identities, partner SSO federations, and Scandinavian BankID integrations.",
        achievements: [
          { category: "IAM Architecture & High Availability (OneID)", description: "Evolved the centralized authentication and authorization platform (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) supporting MFA, Scandinavian BankID, and SSO federations, and led the migration to an Active/Active infrastructure behind a single common endpoint to strengthen operational continuity and disaster recovery." },
          { category: "Modernization, Performance & Integrations", description: "Migrated legacy services to .NET 6/.NET 10 and Angular 21, optimized RESTful APIs (Hypermedia, OData, Redis, Entity Framework, Dapper), and implemented asynchronous synchronization using Azure Event Hubs, message queues, and Salesforce, reducing latency and improving data access." },
          { category: "Identity & International Federations", description: "Extended OAuth 2.0, OpenID Connect, and Identity Server 3 workflows to support non-federated accounts, partner SSO federations, regional electronic IDs (Scandinavian BankID), and OIDC client onboarding for external applications, enabling secure access across multiple corporate products." },
          { category: "Quality, AI-Assisted Engineering & Delivery", description: "Drove engineering practices using GitHub Copilot, Claude Code, and Spec-Driven Development (SDD), Pull Request reviews, technical refinements with Product and Architecture, dependency unblocking, and CI/CD release management in Azure DevOps (DEV, INT, RC, PROD) and JIRA." },
        ],
      },
      1: {
        project: "Served as Security Champion alongside the AppSec CoE team, ensuring application security health and regulatory compliance.",
        achievements: [
          { category: "AppSec & Regulatory Compliance", description: "Acting as Security Champion alongside AppSec CoE, enforced OWASP ASVS controls, remediated critical and high vulnerabilities using Checkmarx and Black Duck, resolved penetration testing findings (GBS), and contributed to TDFR assessments and threat modeling (Microsoft Threat Modeling Tool), strengthening security posture prior to production." },
          { category: "Application, Session & AI Security Reviews", description: "Reviewed and validated security controls aligned with OWASP and ASVS covering session management, secrets management, API key rotation, output validation, data leakage / PII protection, rate limiting, audit logging, and human-in-the-loop approval for agent actions, enforcing consistent pre-production security checks." },
          { category: "DevSecOps & Continuous Quality", description: "Integrated automated security controls into the SDLC and Azure DevOps pipelines in collaboration with development teams to detect and remediate vulnerabilities early." },
        ],
      },
      2: {
        project: "Web application for internal email management.",
        achievements: [
          { category: "Internal Email Management", description: "Built ASP.NET Core Web APIs (with Swagger documentation) integrated with ERP systems and SQL Server 2019, alongside a responsive Vue.js 2 / TypeScript / Vuetify SPA frontend, automating internal email workflows." },
        ],
      },
      3: {
        project: "Web platform for clinical record management.",
        achievements: [
          { category: "Full-Stack Architecture & SPA", description: "Built the clinical record management platform end-to-end using ReactJS (ES7), Redux, Material-UI, and React Router on the frontend and Node.js / Express.js on the backend, implementing RESTful APIs, authentication middleware, and optimized production build pipelines with Webpack and Babel." },
          { category: "Cloud Services & Data", description: "Integrated Firebase (Cloud Firestore, Authentication, Storage, and Cloud Functions with database triggers) and implemented data import/export capabilities on Google Cloud Storage." },
        ],
      },
      4: {
        project: "Patient meal management application (menus, rooms, and companions) and hospital integration services.",
        achievements: [
          { category: "Dietary Management & Hospital Integration", description: "Implemented new features, hospital system integrations, and bug fixes tracked in JIRA using C#, ASP.NET Web API, AngularJS, and Oracle PL/SQL, ensuring operational continuity for patient meal services and validating software quality." },
        ],
      },
      5: {
        project: "Vehicle inspection software suite for ITV stations, comprising Administrative Module and Technical Inspection Modules.",
        achievements: [
          { category: "ITV Modules & Deployments", description: "Developed administrative and technical inspection modules (WPF, MVVM, PostgreSQL) and executed on-site and remote deployments across ITV inspection stations (Madrid, Barcelona, and Georgia), ensuring uninterrupted daily operations." },
          { category: "Coordination & Quality", description: "Coordinated deliveries with the external frontend consultancy and validated features, scripts, and code changes in Mantis to maintain system stability." },
        ],
      },
      6: {
        project: "Development of C# libraries to automate tasks and validate network configurations (routers and switches) across bank branches.",
        achievements: [
          { category: "Network Validation & .NET Migration", description: "Developed automated validation libraries using SNMPv3 encryption for routers and switches and migrated legacy Visual Basic to C# .NET, reducing manual configuration errors across the banking network." },
          { category: "Production Release & Testing", description: "Managed production deployments and post-release functional verification to ensure stable rollouts." },
        ],
      },
      7: {
        project: "Member of the AM Backend team, responsible for maintenance, evolution, and critical support of backend services for Vueling systems.",
        achievements: [
          { category: "Critical Incident Resolution (24x7)", description: "Diagnosed and resolved production incidents across ASP.NET MVC (MVC3) and C# applications during 24x7 on-call support via JIRA and Helpdesk, ensuring backend service continuity for airline operations." },
          { category: "Migration & Modernization", description: "Migrated the Visa Vueling application from Visual Basic to C#, reducing legacy code dependencies and improving maintainability." },
          { category: "Performance & Code Quality", description: "Optimized SQL Server queries, refactored existing features, and implemented automatic dependency injection, improving application performance and code structure." },
          { category: "Data Maintenance Automation", description: "Built an automated database maintenance service scheduled and monitored periodically via Orchestrator, reducing manual tasks and operational risks." },
          { category: "Standardization & Deployments", description: "Standardized database schemas across environments and managed controlled production releases." },
        ],
      },
    },
  },
  es: {
    nav: {
      skills: "Habilidades",
      experience: "Experiencia",
      certifications: "Certificaciones",
      contact: "Contacto",
      getInTouch: "Contactar",
    },
    hero: {
      badge: "Disponible para oportunidades",
      title: "FullStack .NET Developer & Application Security Engineer",
      summary:
        "Desarrollador Full-Stack .NET con m\u00e1s de 10 a\u00f1os de experiencia dise\u00f1ando y entregando aplicaciones empresariales escalables en los sectores financiero, a\u00e9reo y de software. Experto en C#, .NET 10, Angular 21, APIs RESTful, IAM (OpenID Connect / OAuth 2.0) y Azure DevOps CI/CD. Enfocado en rendimiento, resiliencia (Activo/Activo) y seguridad integrada en el ciclo de vida (AppSec, SAST, OWASP ASVS, TDFR), con experiencia liderando refinamientos t\u00e9cnicos, desbloqueando dependencias entre equipos y acelerando entregas mediante ingenier\u00eda asistida por IA (GitHub Copilot, Claude Code, Spec-Driven Development).",
      yearsExp: "A\u00f1os de Experiencia",
      projects: "Proyectos Entregados",
      viewExp: "Ver Experiencia",
      contactMe: "Contactar",
    },
    skills: {
      label: "Habilidades",
      title: "Experiencia T\u00e9cnica",
      subtitle: "Tecnolog\u00edas y herramientas con las que trabajo a diario",
    },
    experience: {
      label: "Experiencia",
      title: "Trayectoria Profesional",
      subtitle: "Una l\u00ednea temporal de mi carrera en desarrollo de software",
      current: "Actual",
      showDetails: "Mostrar detalles",
      hideDetails: "Ocultar detalles",
      techStack: "Stack T\u00e9cnico",
      client: "Cliente",
    },
    credentials: {
      label: "Certificaciones",
      title: "Certificaciones, Educaci\u00f3n e Idiomas",
      subtitle: "Credenciales profesionales, formaci\u00f3n acad\u00e9mica y competencia ling\u00fc\u00edstica",
      certifications: "Certificaciones",
      education: "Educaci\u00f3n",
      languages: "Idiomas",
    },
    certificationItems: [
      { title: "Introducci\u00f3n a la Inteligencia Artificial", issuer: "Certificaci\u00f3n de Microsoft" },
      { title: "Fundamentos de Azure", issuer: "Certificaci\u00f3n de Microsoft" },
      { title: "API RESTful y GraphQL con ASP.NET Core", issuer: "Especializaci\u00f3n de Pluralsight" },
      { title: "Titulaci\u00f3n de Backend y Frontend (Node.js / React.js)", issuer: "Especializaci\u00f3n de Platzi" },
    ],
    educationItems: [
      { degree: "Desarrollo de Aplicaciones Web (CFGS)" },
    ],
    contact: {
      label: "Contacto",
      title: "Conectemos",
      subtitle: "No dudes en contactarme para colaboraciones u oportunidades",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Nombre",
      message: "Mensaje",
      namePlaceholder: "Tu nombre",
      messagePlaceholder: "Tu mensaje...",
      send: "Enviar Mensaje",
      sending: "Enviando...",
      sent: "\u00a1Mensaje enviado!",
      sentSub: "Gracias por contactar. Te responder\u00e9 pronto.",
      error: "Error al enviar. Int\u00e9ntalo de nuevo o escr\u00edbeme directamente.",
      validationName: "Introduce un nombre de entre 2 y 80 caracteres.",
      validationMessage: "Escribe un mensaje de entre 10 y 2000 caracteres.",
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
    months: {
      January: "Enero", February: "Febrero", March: "Marzo",
      April: "Abril", May: "Mayo", June: "Junio",
      July: "Julio", August: "Agosto", September: "Septiembre",
      October: "Octubre", November: "Noviembre", December: "Diciembre",
    },
    present: "Presente",
    duration: { yr: "a\u00f1o", yrs: "a\u00f1os", mon: "mes", mons: "meses" },
    skillCategories: {
      "Languages & Frameworks": "Lenguajes & Frameworks",
      "Backend & APIs": "Backend & APIs",
      "Authentication & Security": "Autenticaci\u00f3n & Seguridad",
      "Databases": "Bases de datos",
      "Cloud & DevOps": "Cloud & DevOps",
      "Testing & Performance": "Pruebas & Rendimiento",
      "Tools & Methodologies": "Herramientas & Metodolog\u00edas",
      "Additional": "Adicional",
      "AI & Development": "IA & Desarrollo",
    },
    locations: { "Remote": "En remoto" },
    languageNames: {
      Catalan: "Catalán",
      English: "Inglés",
      Hindi: "Hindi",
      Spanish: "Español",
      Konkani: "Konkani",
    },
    proficiencyLevels: {
      "Native or Bilingual": "Nativo o bilingüe",
      "Full Professional": "Competencia profesional completa",
      "Professional Working": "Competencia profesional",
    },
    roles: {
      0: {
        project: "Wolters Kluwer OneID (Servicio AAA) - Plataforma centralizada de IAM y autenticaci\u00f3n Single Sign-On (SSO) para Wolters Kluwer Europa. Gestiona permisos, licencias y emisi\u00f3n de tokens Client ID / Scope OIDC para las APIs de la plataforma mediante un Grafo de Entidades centralizado (SQL Server y Azure AD B2C), con soporte MFA, identidades no federadas, federaciones SSO de socios e integraciones con BankID escandinavo.",
        achievements: [
          { category: "Arquitectura IAM y alta disponibilidad (OneID)", description: "Evolucion\u00e9 la plataforma centralizada de autenticaci\u00f3n y autorizaci\u00f3n (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) con soporte MFA, BankID escandinavo y federaciones SSO, y lider\u00e9 la migraci\u00f3n a infraestructura Activo/Activo tras un \u00fanico endpoint com\u00fan para reforzar la continuidad operativa y la recuperaci\u00f3n ante desastres." },
          { category: "Modernizaci\u00f3n, rendimiento e integraciones", description: "Migr\u00e9 servicios a .NET 6/.NET 10 y Angular 21, optimic\u00e9 APIs RESTful (Hypermedia, OData, Redis, Entity Framework, Dapper) e implement\u00e9 sincronizaci\u00f3n as\u00edncrona con Azure Event Hubs, colas y Salesforce, reduciendo latencia y mejorando el acceso a datos." },
          { category: "Identidad y Federaciones Internacionales", description: "Ampli\u00e9 los flujos de OAuth 2.0, OpenID Connect e Identity Server 3 integrando cuentas no federadas, federaciones SSO de socios, identidades electr\u00f3nicas regionales (BankID escandinavo) y onboarding OIDC para aplicaciones externas, habilitando el acceso seguro a m\u00faltiples productos corporativos." },
          { category: "Calidad, IA y entregas", description: "Impuls\u00e9 pr\u00e1cticas con GitHub Copilot, Claude Code y Spec-Driven Development (SDD), revisiones de Pull Requests, refinamientos con Producto y Arquitectura, desbloqueo de dependencias y gesti\u00f3n de releases CI/CD en Azure DevOps (DEV, RC, STG, PROD) y JIRA." },
        ],
      },
      1: {
        project: "Trabaj\u00e9 como Security Champion junto al equipo AppSec CoE, asegurando la seguridad de las aplicaciones y el cumplimiento normativo.",
        achievements: [
          { category: "AppSec y cumplimiento normativo", description: "Como Security Champion junto a AppSec CoE, apliqu\u00e9 controles OWASP ASVS, remedi\u00e9 vulnerabilidades cr\u00edticas y altas con Checkmarx y Black Duck, resolv\u00ed hallazgos de pentesting (GBS) y particip\u00e9 en evaluaciones TDFR y modelado de amenazas (Microsoft Threat Modeling Tool), fortaleciendo la seguridad antes de producci\u00f3n." },
          { category: "Revisi\u00f3n de seguridad en aplicaciones, sesi\u00f3n y flujos con IA", description: "Revis\u00e9 y valid\u00e9 controles de seguridad alineados con OWASP y ASVS -incluyendo gesti\u00f3n de sesiones, gesti\u00f3n de secretos, rotaci\u00f3n de claves API, validaci\u00f3n de salidas, protecci\u00f3n frente a fuga de datos / PII, rate limiting, registro de auditor\u00eda y aprobaci\u00f3n humana para acciones de agentes, aplicando verificaciones consistentes previas a producci\u00f3n." },
          { category: "DevSecOps y calidad continua", description: "Integr\u00e9 controles automatizados de seguridad en el SDLC y pipelines de Azure DevOps junto a los equipos de desarrollo para detectar y corregir vulnerabilidades de forma temprana." },
        ],
      },
      2: {
        project: "Aplicaci\u00f3n web para la gesti\u00f3n interna de correos electr\u00f3nicos.",
        achievements: [
          { category: "Gesti\u00f3n interna de correos (ReCam L\u00e1ser)", description: "Implement\u00e9 APIs en ASP.NET Core (con Swagger) integradas con ERP y SQL Server 2019, junto a un frontend SPA en Vue.js 2 / TypeScript / Vuetify, automatizando la gesti\u00f3n interna de correos." },
        ],
      },
      3: {
        project: "Plataforma web de gesti\u00f3n de historias cl\u00ednicas.",
        achievements: [
          { category: "Arquitectura full-stack y SPA", description: "Constru\u00ed la plataforma de historias cl\u00ednicas de extremo a extremo con ReactJS (ES7), Redux, Material-UI y React Router en el frontend y Node.js / Express.js en el backend, con APIs RESTful, autenticaci\u00f3n y pipelines optimizados con Webpack y Babel." },
          { category: "Servicios cloud y datos", description: "Integr\u00e9 Firebase (Cloud Firestore, Authentication, Storage y Cloud Functions con triggers) y habilit\u00e9 la importaci\u00f3n y exportaci\u00f3n de datos sobre Google Cloud Storage." },
        ],
      },
      4: {
        project: "Aplicaci\u00f3n de gesti\u00f3n de alimentaci\u00f3n para pacientes (men\u00fas, habitaciones y acompa\u00f1antes) e integraci\u00f3n con sistemas hospitalarios.",
        achievements: [
          { category: "Gesti\u00f3n diet\u00e9tica e integraci\u00f3n hospitalaria", description: "Implement\u00e9 funcionalidades, integraciones hospitalarias y resoluci\u00f3n de incidencias en JIRA sobre C#, ASP.NET Web API, AngularJS y Oracle PL/SQL, asegurando la continuidad operativa de la alimentaci\u00f3n de pacientes y validando su calidad." },
        ],
      },
      5: {
        project: "Desarrollo de software para estaciones de inspecci\u00f3n t\u00e9cnica de veh\u00edculos (ITV), dividido en: M\u00f3dulo administrativo (Gesti\u00f3n de solicitudes, usuarios, tarifas, maquinaria, descuentos e informes) y M\u00f3dulos de inspecci\u00f3n t\u00e9cnica (Registro de inspecciones de veh\u00edculos, mediciones, defectos y documentaci\u00f3n asociada).",
        achievements: [
          { category: "M\u00f3dulos ITV y despliegues", description: "Desarroll\u00e9 m\u00f3dulos administrativos y de inspecci\u00f3n t\u00e9cnica (WPF, MVVM, PostgreSQL) y gestion\u00e9 despliegues presenciales y remotos en estaciones ITV (Madrid, Barcelona y Georgia), asegurando la continuidad operativa diaria de las l\u00edneas." },
          { category: "Coordinaci\u00f3n y calidad", description: "Coordin\u00e9 entregas con la consultora externa de frontend y valid\u00e9 funcionalidades, scripts y cambios en Mantis para mantener la estabilidad del sistema." },
        ],
      },
      6: {
        project: "Desarrollo de librer\u00edas en C# para automatizar tareas y validar configuraciones de red (routers y switches) en oficinas bancarias.",
        achievements: [
          { category: "Validaci\u00f3n de red y migraci\u00f3n a .NET", description: "Desarroll\u00e9 librer\u00edas automatizadas con cifrado SNMPv3 para validar routers y switches y migr\u00e9 herramientas heredadas de Visual Basic a C#.NET, reduciendo errores manuales de configuraci\u00f3n en red bancaria." },
          { category: "Puesta en producci\u00f3n y pruebas", description: "Asum\u00ed el despliegue en producci\u00f3n y la posterior validaci\u00f3n funcional para garantizar despliegues estables." },
        ],
      },
      7: {
        project: "Integrante del equipo AM - Backend, responsable del mantenimiento, evoluci\u00f3n y soporte cr\u00edtico de servicios backend para los sistemas de Vueling.",
        achievements: [
          { category: "Resoluci\u00f3n de incidencias cr\u00edticas (24x7)", description: "Diagnostiqu\u00e9 y resolv\u00ed incidencias en producci\u00f3n sobre aplicaciones ASP.NET MVC (MVC3) y C# en guardia/soporte 24x7 mediante JIRA y Helpdesk, garantizando la continuidad de los servicios backend en operaciones a\u00e9reas." },
          { category: "Migraci\u00f3n y modernizaci\u00f3n", description: "Migr\u00e9 la aplicaci\u00f3n Visa Vueling desde Visual Basic a C#, reduciendo la dependencia de c\u00f3digo heredado y mejorando su mantenibilidad." },
          { category: "Rendimiento y calidad de c\u00f3digo", description: "Optimic\u00e9 consultas en SQL Server, refactoric\u00e9 funcionalidades existentes e implement\u00e9 inyecci\u00f3n de dependencias autom\u00e1tica, mejorando el rendimiento y la estructura del c\u00f3digo." },
          { category: "Automatizaci\u00f3n de mantenimiento de datos", description: "Desarroll\u00e9 un servicio automatizado de mantenimiento de base de datos programado y monitorizado peri\u00f3dicamente desde Orchestrator, reduciendo tareas manuales y riesgos operativos." },
          { category: "Estandarizaci\u00f3n y despliegues", description: "Estandaric\u00e9 esquemas de bases de datos entre distintos entornos y gestion\u00e9 despliegues en producci\u00f3n de forma controlada." },
        ],
      },
    },
  },
  ca: {
    nav: {
      skills: "Habilitats",
      experience: "Experiència",
      certifications: "Certificacions",
      contact: "Contacte",
      getInTouch: "Contactar",
    },
    hero: {
      badge: "Disponible per a noves oportunitats",
      title: "FullStack .NET Developer & Application Security Engineer",
      summary:
        "Desenvolupador Full-Stack .NET amb més de 10 anys d'experiència creant i desplegant aplicacions empresarials escalables per als sectors financer, aeri i del programari. Expert en C#, .NET 10, Angular 21, APIs RESTful, IAM (OpenID Connect / OAuth 2.0) i Azure DevOps CI/CD. Enfocat en el rendiment, la resiliència (Actiu/Actiu) i la seguretat integrada al cicle de vida del programari (AppSec, SAST, OWASP ASVS, TDFR), amb experiència liderant refinaments tècnics, desencallant dependències entre equips i accelerant el lliurament mitjançant enginyeria assistida per IA (GitHub Copilot, Claude Code, Spec-Driven Development).",
      yearsExp: "Anys d'experiència",
      projects: "Projectes finalitzats",
      viewExp: "Veure l'experiència",
      contactMe: "Contactar",
    },
    skills: {
      label: "Habilitats",
      title: "Experiència tècnica",
      subtitle: "Tecnologies i eines que utilitzo diàriament",
    },
    experience: {
      label: "Experiència",
      title: "Trajectòria professional",
      subtitle: "Un recorregut per la meva trajectòria en el desenvolupament de programari",
      current: "Actual",
      showDetails: "Veure detalls",
      hideDetails: "Amagar detalls",
      techStack: "Stack tècnic",
      client: "Client",
    },
    credentials: {
      label: "Certificacions",
      title: "Certificacions, educació i idiomes",
      subtitle: "Credencials professionals, formació acadèmica i nivell d'idiomes",
      certifications: "Certificacions",
      education: "Formació",
      languages: "Idiomes",
    },
    certificationItems: [
      { title: "Introducció a la Intel·ligència Artificial", issuer: "Certificació de Microsoft" },
      { title: "Fonaments d'Azure", issuer: "Certificació de Microsoft" },
      { title: "API RESTful i GraphQL amb ASP.NET Core", issuer: "Especialització de Pluralsight" },
      { title: "Titulació de Backend i Frontend (Node.js / React.js)", issuer: "Especialització de Platzi" },
    ],
    educationItems: [
      { degree: "Desenvolupament d'Aplicacions Web (CFGS)" },
    ],
    contact: {
      label: "Contacte",
      title: "Connectem",
      subtitle: "No dubtis a posar-te en contacte amb mi per a col·laboracions o oportunitats",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Nom",
      message: "Missatge",
      namePlaceholder: "El teu nom",
      messagePlaceholder: "El teu missatge...",
      send: "Envia el missatge",
      sending: "Enviant...",
      sent: "Missatge enviat!",
      sentSub: "Gràcies per posar-te en contacte. Et respondré aviat.",
      error: "No s'ha pogut enviar el missatge. Torna-ho a provar o escriu-me directament.",
      validationName: "Introdueix un nom d'entre 2 i 80 caràcters.",
      validationMessage: "Escriu un missatge d'entre 10 i 2000 caràcters.",
    },
    footer: {
      rights: "Tots els drets reservats.",
    },
    months: {
      January: "Gener", February: "Febrer", March: "Març",
      April: "Abril", May: "Maig", June: "Juny",
      July: "Juliol", August: "Agost", September: "Setembre",
      October: "Octubre", November: "Novembre", December: "Desembre",
    },
    present: "Actual",
    duration: { yr: "any", yrs: "anys", mon: "mes", mons: "mesos" },
    skillCategories: {
      "Languages & Frameworks": "Llenguatges i frameworks",
      "Backend & APIs": "Backend i APIs",
      "Authentication & Security": "Autenticació i seguretat",
      "Databases": "Bases de dades",
      "Cloud & DevOps": "Cloud i DevOps",
      "Testing & Performance": "Proves i rendiment",
      "Tools & Methodologies": "Eines i metodologies",
      "Additional": "Altres",
      "AI & Development": "IA i desenvolupament",
    },
    locations: { "Remote": "En remot" },
    languageNames: {
      Catalan: "Català",
      English: "Anglès",
      Hindi: "Hindi",
      Spanish: "Espanyol",
      Konkani: "Konkani",
    },
    proficiencyLevels: {
      "Native or Bilingual": "Nadiu o bilingüe",
      "Full Professional": "Competència professional plena",
      "Professional Working": "Competència professional",
    },
    roles: {
      0: {
        project: "Wolters Kluwer OneID (servei AAA): plataforma centralitzada d'IAM i autenticació Single Sign-On (SSO) per a Wolters Kluwer Europa. Gestiona permisos, llicències i l'emissió de tokens Client ID / Scope OIDC per a les APIs de la plataforma mitjançant un graf d'entitats centralitzat (SQL Server i Azure AD B2C), amb suport per a MFA, identitats no federades, federacions SSO de socis i integracions amb el BankID escandinau.",
        achievements: [
          { category: "Arquitectura IAM i alta disponibilitat (OneID)", description: "Vaig fer evolucionar la plataforma centralitzada d'autenticació i autorització (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) amb suport per a MFA, BankID escandinau i federacions SSO, i vaig liderar la migració a una infraestructura Actiu/Actiu darrere d'un únic endpoint comú per reforçar la continuïtat operativa i la recuperació davant de desastres." },
          { category: "Modernització, rendiment i integracions", description: "Vaig migrar serveis a .NET 6/.NET 10 i Angular 21, vaig optimitzar APIs RESTful (Hypermedia, OData, Redis, Entity Framework, Dapper) i vaig implementar la sincronització asíncrona amb Azure Event Hubs, cues i Salesforce, reduint la latència i millorant l'accés a les dades." },
          { category: "Identitat i federacions internacionals", description: "Vaig ampliar els fluxos d'OAuth 2.0, OpenID Connect i Identity Server 3 per integrar-hi comptes no federats, federacions SSO de socis, identitats electròniques regionals (BankID escandinau) i l'alta de clients OIDC per a aplicacions externes, facilitant l'accés segur a múltiples productes corporatius." },
          { category: "Qualitat, enginyeria assistida per IA i lliurament", description: "Vaig impulsar l'ús de GitHub Copilot, Claude Code i Spec-Driven Development (SDD), així com les revisions de Pull Requests, els refinaments amb Producte i Arquitectura, la resolució de dependències bloquejades i la gestió de releases CI/CD a Azure DevOps (DEV, RC, STG, PROD) i JIRA." },
        ],
      },
      1: {
        project: "Vaig exercir com a Security Champion al costat de l'equip AppSec CoE, vetllant per la seguretat de les aplicacions i el compliment normatiu.",
        achievements: [
          { category: "AppSec i compliment normatiu", description: "En el meu rol de Security Champion, al costat de l'AppSec CoE, vaig aplicar els controls OWASP ASVS, vaig corregir vulnerabilitats crítiques i greus amb Checkmarx i Black Duck, vaig resoldre les troballes de pentesting (GBS) i vaig participar en avaluacions TDFR i en el modelatge d'amenaces (Microsoft Threat Modeling Tool), reforçant la seguretat abans de la posada en producció." },
          { category: "Revisions de seguretat d'aplicacions, sessions i fluxos amb IA", description: "Vaig revisar i validar controls de seguretat alineats amb OWASP i ASVS, com ara la gestió de sessions i de secrets, la rotació de claus d'API, la validació de sortides, la protecció contra fuites de dades i PII, el rate limiting, el registre d'auditoria i l'aprovació humana per a les accions dels agents, aplicant verificacions coherents abans de la posada en producció." },
          { category: "DevSecOps i qualitat contínua", description: "Vaig integrar controls de seguretat automatitzats al SDLC i als pipelines d'Azure DevOps, en col·laboració amb els equips de desenvolupament, per detectar i corregir vulnerabilitats al més aviat possible." },
        ],
      },
      2: {
        project: "Aplicació web per a la gestió interna de correus electrònics.",
        achievements: [
          { category: "Gestió interna de correus (ReCam Láser)", description: "Vaig desenvolupar APIs en ASP.NET Core (amb Swagger) integrades amb l'ERP i SQL Server 2019, juntament amb un frontend SPA en Vue.js 2 / TypeScript / Vuetify, automatitzant així la gestió interna del correu." },
        ],
      },
      3: {
        project: "Plataforma web de gestió d'històries clíniques.",
        achievements: [
          { category: "Arquitectura full-stack i SPA", description: "Vaig crear íntegrament la plataforma d'històries clíniques amb ReactJS (ES7), Redux, Material-UI i React Router al frontend, i Node.js / Express.js al backend, amb APIs RESTful, autenticació i pipelines de compilació optimitzats amb Webpack i Babel." },
          { category: "Serveis cloud i dades", description: "Vaig integrar Firebase (Cloud Firestore, Authentication, Storage i Cloud Functions amb triggers) i vaig implementar la importació i exportació de dades a Google Cloud Storage." },
        ],
      },
      4: {
        project: "Aplicació de gestió de l'alimentació per a pacients (menús, habitacions i acompanyants) i integració amb sistemes hospitalaris.",
        achievements: [
          { category: "Gestió dietètica i integració hospitalària", description: "Vaig desenvolupar noves funcionalitats, vaig integrar sistemes hospitalaris i vaig resoldre incidències registrades a JIRA amb C#, ASP.NET Web API, AngularJS i Oracle PL/SQL, garantint la continuïtat operativa del servei d'alimentació als pacients i validant-ne la qualitat." },
        ],
      },
      5: {
        project: "Desenvolupament de programari per a estacions d'inspecció tècnica de vehicles (ITV), estructurat en un mòdul administratiu (gestió de sol·licituds, usuaris, tarifes, maquinària, descomptes i informes) i els mòduls d'inspecció tècnica (registre d'inspeccions de vehicles, mesuraments, defectes i documentació associada).",
        achievements: [
          { category: "Mòduls ITV i desplegaments", description: "Vaig desenvolupar mòduls administratius i d'inspecció tècnica (WPF, MVVM, PostgreSQL) i vaig gestionar desplegaments in situ i remots a estacions ITV (Madrid, Barcelona i Geòrgia), assegurant la continuïtat operativa diària de les línies." },
          { category: "Coordinació i qualitat", description: "Vaig coordinar els lliuraments amb la consultora externa de frontend i vaig validar funcionalitats, scripts i canvis a Mantis per mantenir l'estabilitat del sistema." },
        ],
      },
      6: {
        project: "Desenvolupament de llibreries en C# per automatitzar tasques i validar configuracions de xarxa (routers i switches) a oficines bancàries.",
        achievements: [
          { category: "Validació de xarxa i migració a .NET", description: "Vaig desenvolupar llibreries de validació automàtica amb xifratge SNMPv3 per a routers i switches, i vaig migrar eines heretades de Visual Basic a C# .NET, reduint els errors manuals de configuració a la xarxa bancària." },
          { category: "Posada en producció i proves", description: "Vaig gestionar els desplegaments en producció i la validació funcional posterior per garantir posades en producció estables." },
        ],
      },
      7: {
        project: "Membre de l'equip AM - Backend, responsable del manteniment, l'evolució i el suport crític dels serveis backend per als sistemes de Vueling.",
        achievements: [
          { category: "Resolució d'incidències crítiques (24x7)", description: "Vaig diagnosticar i resoldre incidències en producció d'aplicacions ASP.NET MVC (MVC3) i C# durant la guàrdia i el suport 24x7, mitjançant JIRA i Helpdesk, garantint la continuïtat dels serveis backend de les operacions aèries." },
          { category: "Migració i modernització", description: "Vaig migrar l'aplicació Visa Vueling de Visual Basic a C#, reduint la dependència de codi heretat i millorant-ne la mantenibilitat." },
          { category: "Rendiment i qualitat de codi", description: "Vaig optimitzar consultes de SQL Server, vaig refactoritzar funcionalitats existents i vaig implementar la injecció de dependències automàtica, millorant el rendiment i l'estructura del codi." },
          { category: "Automatització del manteniment de dades", description: "Vaig desenvolupar un servei automatitzat de manteniment de bases de dades, programat i monitoritzat periòdicament des de l'Orchestrator, reduint les tasques manuals i els riscos operatius." },
          { category: "Normalització i desplegaments", description: "Vaig unificar els esquemes de les bases de dades entre els diferents entorns i vaig gestionar els desplegaments en producció de manera controlada." },
        ],
      },
    },
  },
};

export default translations;
