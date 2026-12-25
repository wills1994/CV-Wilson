/**
 * CV content module.
 *
 * Owns the canonical CV record (facts + English source text) and per-locale
 * overrides for Spanish and Catalan. Presentation reads localized entries
 * through the collection accessors, which never pair entries by array index.
 */

export const profileData = {
  "name": "Wilson Pinto Dsouza",
  "title": "FullStack .NET Developer & Application Security Engineer",
  "location": "Barcelona, Spain",
  "email": "wilsonpinto1994@gmail.com",
  "phone": "+34 663678022",
  "linkedin": "https://www.linkedin.com/in/wilson-pinto-dsouza-7b238567/",
  "github": "https://github.com/wills1994",
  "photo": "https://customer-assets.emergentagent.com/job_81356be9-8028-4f2a-abdf-d8b13cf9e080/artifacts/yr7n758g_Gemini_Generated_Image_3tgt343tgt343tgt.png",
  "summary": "Full-Stack .NET Developer with 10+ years of experience designing and delivering scalable enterprise applications across the financial, airline, and software sectors. Expert in C#, .NET 10, Angular 21, RESTful APIs, IAM (OpenID Connect / OAuth 2.0), and Azure DevOps CI/CD. Focused on performance, resilience (Active/Active), and security integrated into the software development lifecycle (AppSec, SAST, OWASP ASVS, TDFR), with experience leading technical refinements, unblocking cross-team dependencies, and accelerating delivery through AI-assisted engineering (GitHub Copilot, Claude Code, Spec-Driven Development).",
  "yearsExperience": 10,
  "projectsDelivered": 25,
  "certifications": [
    {
      "id": "microsoft-ai-introduction",
      "title": "Introduction to Artificial Intelligence",
      "issuer": "Microsoft Certified",
      "year": "2024",
      "icon": "Brain",
      "link": "https://www.linkedin.com/learning/certificates/98785a54d95de038280d2849e3d31ccf2a4ba95892404f3fe24c60c07d421693"
    },
    {
      "id": "microsoft-azure-fundamentals",
      "title": "Azure Fundamentals",
      "issuer": "Microsoft Certified",
      "year": "2022",
      "icon": "Cloud",
      "link": "https://www.credly.com/badges/1b7a1034-0c13-4954-85c3-e29c89a3b7db"
    },
    {
      "id": "pluralsight-rest-graphql-aspnet",
      "title": "RESTful API & GraphQL with ASP.NET Core",
      "issuer": "Pluralsight Specialization",
      "year": "2021",
      "icon": "Code2",
      "link": "https://github.com/wills1994/building-graphql-apis-aspdotnet-core"
    },
    {
      "id": "platzi-backend-frontend",
      "title": "Backend & Frontend Degree (Node.js / React.js)",
      "issuer": "Platzi Specialization",
      "year": "2020",
      "icon": "Code2",
      "link": "https://github.com/wills1994/reactjs-videocontent"
    }
  ],
  "skills": {
    "Languages & Frameworks": [
      "C#",
      ".NET 10",
      ".NET Core 6",
      "ASP.NET Core",
      "JavaScript",
      "TypeScript",
      "Angular 21",
      "ReactJS",
      "VueJS",
      "NodeJS"
    ],
    "Backend & APIs": [
      "ASP.NET Web API",
      "WCF",
      "Entity Framework",
      "Dapper",
      "OData",
      "Hypermedia (HAL)",
      "RESTful Services",
      "SOAP",
      "Redis Caching"
    ],
    "Authentication & Security": [
      "OAuth 2.0",
      "OpenID Connect",
      "Identity Server 3",
      "Azure AD B2C",
      "JWT",
      "OWASP ASVS",
      "Checkmarx",
      "Black Duck",
      "Penetration Testing",
      "Threat Modeling"
    ],
    "Databases": [
      "Microsoft SQL Server",
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "Database Engine Tuning Advisor"
    ],
    "Cloud & DevOps": [
      "Azure DevOps (CI/CD)",
      "Azure Functions",
      "Azure Service Bus",
      "Azure Event Hubs",
      "Firebase",
      "Google Cloud Platform",
      "JFrog",
      "Docker",
      "CDN"
    ],
    "Testing & Performance": [
      "Unit Testing",
      "Selenium",
      "JMeter",
      "Blazemeter",
      "TDD",
      "BrowserStack"
    ],
    "Tools & Methodologies": [
      "JIRA",
      "Git",
      "TFS",
      "Scrum Agile",
      "SOLID Principles",
      "MVC",
      "MVVM",
      "Microservices"
    ],
    "AI & Development": [
      "Spec-Driven AI Development",
      "Context Engineering & Prompting",
      "Claude Code",
      "GitHub Copilot"
    ]
  },
  "experience": [
    {
      "id": "wolters-kluwer-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "Wolters Kluwer / Business Insights",
      "location": "Remote",
      "period": {
        "start": {
          "month": "February",
          "year": 2021
        },
        "end": {
          "month": "August",
          "year": 2026
        }
      },
      "project": "Wolters Kluwer OneID (AAA Service) - Centralized IAM and Single Sign-On (SSO) authentication platform for Wolters Kluwer Europe. Manages permissions, licenses, and external OIDC Client ID / Scope token issuance for platform APIs via a centralized Entity Graph (SQL Server & Azure AD B2C), supporting MFA, non-federated identities, partner SSO federations, and Scandinavian BankID integrations.",
      "achievements": [
        {
          "category": "IAM Architecture & High Availability (OneID)",
          "description": "Evolved the centralized authentication and authorization platform (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) supporting MFA, Scandinavian BankID, and SSO federations, and led the migration to an Active/Active infrastructure behind a single common endpoint to strengthen operational continuity and disaster recovery."
        },
        {
          "category": "Modernization, Performance & Integrations",
          "description": "Migrated legacy services to .NET 6/.NET 10 and Angular 21, optimized RESTful APIs (Hypermedia, OData, Redis, Entity Framework, Dapper), and implemented asynchronous synchronization using Azure Event Hubs, message queues, and Salesforce, reducing latency and improving data access."
        },
        {
          "category": "Identity & International Federations",
          "description": "Extended OAuth 2.0, OpenID Connect, and Identity Server 3 workflows to support non-federated accounts, partner SSO federations, regional electronic IDs (Scandinavian BankID), and OIDC client onboarding for external applications, enabling secure access across multiple corporate products."
        },
        {
          "category": "Quality, AI-Assisted Engineering & Delivery",
          "description": "Drove engineering practices using GitHub Copilot, Claude Code, and Spec-Driven Development (SDD), Pull Request reviews, technical refinements with Product and Architecture, dependency unblocking, and CI/CD release management in Azure DevOps (DEV, INT, RC, PROD) and JIRA."
        }
      ],
      "techStack": [
        "C#",
        ".NET Core 6",
        ".NET 10",
        "ASP.NET Web API",
        "Angular 21",
        "TypeScript",
        "Entity Framework",
        "Dapper",
        "Redis",
        "Azure DevOps",
        "SQL Server",
        "Identity Server 3",
        "OAuth 2.0",
        "Azure AD B2C",
        "Azure Event Hubs",
        "JMeter",
        "Selenium",
        "GitHub Copilot",
        "Claude Code"
      ]
    },
    {
      "id": "wolters-kluwer-appsec-engineer",
      "role": "Application Security Engineer",
      "company": "Wolters Kluwer / Business Insights",
      "location": "Remote",
      "period": {
        "start": {
          "month": "February",
          "year": 2024
        },
        "end": {
          "month": "August",
          "year": 2026
        }
      },
      "project": "Served as Security Champion alongside the AppSec CoE team, ensuring application security health and regulatory compliance.",
      "achievements": [
        {
          "category": "AppSec & Regulatory Compliance",
          "description": "Acting as Security Champion alongside AppSec CoE, enforced OWASP ASVS controls, remediated critical and high vulnerabilities using Checkmarx and Black Duck, resolved penetration testing findings (GBS), and contributed to TDFR assessments and threat modeling (Microsoft Threat Modeling Tool), strengthening security posture prior to production."
        },
        {
          "category": "Application, Session & AI Security Reviews",
          "description": "Reviewed and validated security controls aligned with OWASP and ASVS covering session management, secrets management, API key rotation, output validation, data leakage / PII protection, rate limiting, audit logging, and human-in-the-loop approval for agent actions, enforcing consistent pre-production security checks."
        },
        {
          "category": "DevSecOps & Continuous Quality",
          "description": "Integrated automated security controls into the SDLC and Azure DevOps pipelines in collaboration with development teams to detect and remediate vulnerabilities early."
        }
      ],
      "techStack": [
        "Checkmarx",
        "Black Duck",
        "Microsoft Threat Modeling Tool",
        "OWASP ASVS",
        "Azure DevOps"
      ]
    },
    {
      "id": "at-infoserveis-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "AT InfoServeis",
      "client": "ReCam L\u00e1ser",
      "location": "Granollers, Spain",
      "period": {
        "start": {
          "month": "October",
          "year": 2020
        },
        "end": {
          "month": "November",
          "year": 2020
        }
      },
      "project": "Web application for internal email management.",
      "achievements": [
        {
          "category": "Internal Email Management",
          "description": "Built ASP.NET Core Web APIs (with Swagger documentation) integrated with ERP systems and SQL Server 2019, alongside a responsive Vue.js 2 / TypeScript / Vuetify SPA frontend, automating internal email workflows."
        }
      ],
      "techStack": [
        "C#",
        "ASP.NET Core",
        "Swagger",
        "Vue.js 2.0",
        "TypeScript",
        "Vuetify",
        "SQL Server 2019"
      ]
    },
    {
      "id": "freelancer-nutrimat-fullstack-web",
      "role": "FullStack Web Developer",
      "company": "Freelancer",
      "client": "Nutrimat - Ortomolecular Nutrition",
      "location": "Caldes de Montbui, Spain",
      "period": {
        "start": {
          "month": "June",
          "year": 2020
        },
        "end": {
          "month": "September",
          "year": 2020
        }
      },
      "project": "Web platform for clinical record management.",
      "achievements": [
        {
          "category": "Full-Stack Architecture & SPA",
          "description": "Built the clinical record management platform end-to-end using ReactJS (ES7), Redux, Material-UI, and React Router on the frontend and Node.js / Express.js on the backend, implementing RESTful APIs, authentication middleware, and optimized production build pipelines with Webpack and Babel."
        },
        {
          "category": "Cloud Services & Data",
          "description": "Integrated Firebase (Cloud Firestore, Authentication, Storage, and Cloud Functions with database triggers) and implemented data import/export capabilities on Google Cloud Storage."
        }
      ],
      "techStack": [
        "ReactJS",
        "Redux",
        "Material-UI",
        "Node.js",
        "Express.js",
        "Firebase",
        "Google Cloud Platform"
      ]
    },
    {
      "id": "serunion-indra-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "Serunion S.A. / Indra",
      "location": "Barcelona, Spain",
      "period": {
        "start": {
          "month": "January",
          "year": 2019
        },
        "end": {
          "month": "October",
          "year": 2019
        }
      },
      "project": "Patient meal management application (menus, rooms, and companions) and hospital integration services.",
      "achievements": [
        {
          "category": "Dietary Management & Hospital Integration",
          "description": "Implemented new features, hospital system integrations, and bug fixes tracked in JIRA using C#, ASP.NET Web API, AngularJS, and Oracle PL/SQL, ensuring operational continuity for patient meal services and validating software quality."
        }
      ],
      "techStack": [
        "C#",
        "ASP.NET Web API",
        "WCF",
        "Dapper",
        "AngularJS",
        "Oracle",
        "PL/SQL",
        "JIRA"
      ]
    },
    {
      "id": "applus-itv-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "Applus Automotive / Grupo ICA",
      "location": "Bellaterra, Spain",
      "period": {
        "start": {
          "month": "October",
          "year": 2017
        },
        "end": {
          "month": "August",
          "year": 2018
        }
      },
      "project": "Vehicle inspection software suite for ITV stations, comprising Administrative Module and Technical Inspection Modules.",
      "achievements": [
        {
          "category": "ITV Modules & Deployments",
          "description": "Developed administrative and technical inspection modules (WPF, MVVM, PostgreSQL) and executed on-site and remote deployments across ITV inspection stations (Madrid, Barcelona, and Georgia), ensuring uninterrupted daily operations."
        },
        {
          "category": "Coordination & Quality",
          "description": "Coordinated deliveries with the external frontend consultancy and validated features, scripts, and code changes in Mantis to maintain system stability."
        }
      ],
      "techStack": [
        "C#",
        "WPF",
        "XAML",
        "MVVM",
        "LINQ",
        "PostgreSQL",
        "Mantis"
      ]
    },
    {
      "id": "caixa-bank-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "Caixa Bank / ITNOW / SII Concatel",
      "location": "Barcelona, Spain",
      "period": {
        "start": {
          "month": "March",
          "year": 2017
        },
        "end": {
          "month": "September",
          "year": 2017
        }
      },
      "project": "Development of C# libraries to automate tasks and validate network configurations (routers and switches) across bank branches.",
      "achievements": [
        {
          "category": "Network Validation & .NET Migration",
          "description": "Developed automated validation libraries using SNMPv3 encryption for routers and switches and migrated legacy Visual Basic to C# .NET, reducing manual configuration errors across the banking network."
        },
        {
          "category": "Production Release & Testing",
          "description": "Managed production deployments and post-release functional verification to ensure stable rollouts."
        }
      ],
      "techStack": [
        "C#",
        ".NET",
        "ADO.NET",
        "LINQ",
        "SQL Server",
        "SNMPv3"
      ]
    },
    {
      "id": "vueling-fullstack-dotnet",
      "role": "FullStack .NET Developer",
      "company": "Vueling Airlines / SII Concatel",
      "location": "El Prat de Llobregat, Spain",
      "period": {
        "start": {
          "month": "April",
          "year": 2015
        },
        "end": {
          "month": "January",
          "year": 2017
        }
      },
      "project": "Member of the AM Backend team, responsible for maintenance, evolution, and critical support of backend services for Vueling systems.",
      "achievements": [
        {
          "category": "Critical Incident Resolution (24x7)",
          "description": "Diagnosed and resolved production incidents across ASP.NET MVC (MVC3) and C# applications during 24x7 on-call support via JIRA and Helpdesk, ensuring backend service continuity for airline operations."
        },
        {
          "category": "Migration & Modernization",
          "description": "Migrated the Visa Vueling application from Visual Basic to C#, reducing legacy code dependencies and improving maintainability."
        },
        {
          "category": "Performance & Code Quality",
          "description": "Optimized SQL Server queries, refactored existing features, and implemented automatic dependency injection, improving application performance and code structure."
        },
        {
          "category": "Data Maintenance Automation",
          "description": "Built an automated database maintenance service scheduled and monitored periodically via Orchestrator, reducing manual tasks and operational risks."
        },
        {
          "category": "Standardization & Deployments",
          "description": "Standardized database schemas across environments and managed controlled production releases."
        }
      ],
      "techStack": [
        "C#",
        "ASP.NET MVC3",
        "WCF",
        "SOAP",
        "MSMQ",
        "SQL Server",
        "Orchestrator",
        "SharePoint",
        "JIRA"
      ]
    }
  ],
  "education": [
    {
      "id": "cfgs-web-application-development",
      "degree": "Web Application Development (CFGS)",
      "institution": "IES Carles Vallbona",
      "period": "2012-2014"
    }
  ],
  "languages": [
    {
      "name": "Catalan",
      "level": "Full Professional"
    },
    {
      "name": "English",
      "level": "Professional Working"
    },
    {
      "name": "Hindi",
      "level": "Native or Bilingual"
    },
    {
      "name": "Spanish",
      "level": "Full Professional"
    },
    {
      "name": "Konkani",
      "level": "Native or Bilingual"
    }
  ]
};

const DEFAULT_LOCALE = "en";

const localeOverrides = {
  "es": {
    "certifications": {
      "microsoft-ai-introduction": {
        "title": "Introducci\u00f3n a la Inteligencia Artificial",
        "issuer": "Certificaci\u00f3n de Microsoft"
      },
      "microsoft-azure-fundamentals": {
        "title": "Fundamentos de Azure",
        "issuer": "Certificaci\u00f3n de Microsoft"
      },
      "pluralsight-rest-graphql-aspnet": {
        "title": "API RESTful y GraphQL con ASP.NET Core",
        "issuer": "Especializaci\u00f3n de Pluralsight"
      },
      "platzi-backend-frontend": {
        "title": "Titulaci\u00f3n de Backend y Frontend (Node.js / React.js)",
        "issuer": "Especializaci\u00f3n de Platzi"
      }
    },
    "education": {
      "cfgs-web-application-development": {
        "degree": "Desarrollo de Aplicaciones Web (CFGS)"
      }
    },
    "experience": {
      "wolters-kluwer-fullstack-dotnet": {
        "project": "Wolters Kluwer OneID (Servicio AAA) - Plataforma centralizada de IAM y autenticaci\u00f3n Single Sign-On (SSO) para Wolters Kluwer Europa. Gestiona permisos, licencias y emisi\u00f3n de tokens Client ID / Scope OIDC para las APIs de la plataforma mediante un Grafo de Entidades centralizado (SQL Server y Azure AD B2C), con soporte MFA, identidades no federadas, federaciones SSO de socios e integraciones con BankID escandinavo.",
        "achievements": [
          {
            "category": "Arquitectura IAM y alta disponibilidad (OneID)",
            "description": "Evolucion\u00e9 la plataforma centralizada de autenticaci\u00f3n y autorizaci\u00f3n (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) con soporte MFA, BankID escandinavo y federaciones SSO, y lider\u00e9 la migraci\u00f3n a infraestructura Activo/Activo tras un \u00fanico endpoint com\u00fan para reforzar la continuidad operativa y la recuperaci\u00f3n ante desastres."
          },
          {
            "category": "Modernizaci\u00f3n, rendimiento e integraciones",
            "description": "Migr\u00e9 servicios a .NET 6/.NET 10 y Angular 21, optimic\u00e9 APIs RESTful (Hypermedia, OData, Redis, Entity Framework, Dapper) e implement\u00e9 sincronizaci\u00f3n as\u00edncrona con Azure Event Hubs, colas y Salesforce, reduciendo latencia y mejorando el acceso a datos."
          },
          {
            "category": "Identidad y Federaciones Internacionales",
            "description": "Ampli\u00e9 los flujos de OAuth 2.0, OpenID Connect e Identity Server 3 integrando cuentas no federadas, federaciones SSO de socios, identidades electr\u00f3nicas regionales (BankID escandinavo) y onboarding OIDC para aplicaciones externas, habilitando el acceso seguro a m\u00faltiples productos corporativos."
          },
          {
            "category": "Calidad, IA y entregas",
            "description": "Impuls\u00e9 pr\u00e1cticas con GitHub Copilot, Claude Code y Spec-Driven Development (SDD), revisiones de Pull Requests, refinamientos con Producto y Arquitectura, desbloqueo de dependencias y gesti\u00f3n de releases CI/CD en Azure DevOps (DEV, RC, STG, PROD) y JIRA."
          }
        ]
      },
      "wolters-kluwer-appsec-engineer": {
        "project": "Trabaj\u00e9 como Security Champion junto al equipo AppSec CoE, asegurando la seguridad de las aplicaciones y el cumplimiento normativo.",
        "achievements": [
          {
            "category": "AppSec y cumplimiento normativo",
            "description": "Como Security Champion junto a AppSec CoE, apliqu\u00e9 controles OWASP ASVS, remedi\u00e9 vulnerabilidades cr\u00edticas y altas con Checkmarx y Black Duck, resolv\u00ed hallazgos de pentesting (GBS) y particip\u00e9 en evaluaciones TDFR y modelado de amenazas (Microsoft Threat Modeling Tool), fortaleciendo la seguridad antes de producci\u00f3n."
          },
          {
            "category": "Revisi\u00f3n de seguridad en aplicaciones, sesi\u00f3n y flujos con IA",
            "description": "Revis\u00e9 y valid\u00e9 controles de seguridad alineados con OWASP y ASVS -incluyendo gesti\u00f3n de sesiones, gesti\u00f3n de secretos, rotaci\u00f3n de claves API, validaci\u00f3n de salidas, protecci\u00f3n frente a fuga de datos / PII, rate limiting, registro de auditor\u00eda y aprobaci\u00f3n humana para acciones de agentes, aplicando verificaciones consistentes previas a producci\u00f3n."
          },
          {
            "category": "DevSecOps y calidad continua",
            "description": "Integr\u00e9 controles automatizados de seguridad en el SDLC y pipelines de Azure DevOps junto a los equipos de desarrollo para detectar y corregir vulnerabilidades de forma temprana."
          }
        ]
      },
      "at-infoserveis-fullstack-dotnet": {
        "project": "Aplicaci\u00f3n web para la gesti\u00f3n interna de correos electr\u00f3nicos.",
        "achievements": [
          {
            "category": "Gesti\u00f3n interna de correos (ReCam L\u00e1ser)",
            "description": "Implement\u00e9 APIs en ASP.NET Core (con Swagger) integradas con ERP y SQL Server 2019, junto a un frontend SPA en Vue.js 2 / TypeScript / Vuetify, automatizando la gesti\u00f3n interna de correos."
          }
        ]
      },
      "freelancer-nutrimat-fullstack-web": {
        "project": "Plataforma web de gesti\u00f3n de historias cl\u00ednicas.",
        "achievements": [
          {
            "category": "Arquitectura full-stack y SPA",
            "description": "Constru\u00ed la plataforma de historias cl\u00ednicas de extremo a extremo con ReactJS (ES7), Redux, Material-UI y React Router en el frontend y Node.js / Express.js en el backend, con APIs RESTful, autenticaci\u00f3n y pipelines optimizados con Webpack y Babel."
          },
          {
            "category": "Servicios cloud y datos",
            "description": "Integr\u00e9 Firebase (Cloud Firestore, Authentication, Storage y Cloud Functions con triggers) y habilit\u00e9 la importaci\u00f3n y exportaci\u00f3n de datos sobre Google Cloud Storage."
          }
        ]
      },
      "serunion-indra-fullstack-dotnet": {
        "project": "Aplicaci\u00f3n de gesti\u00f3n de alimentaci\u00f3n para pacientes (men\u00fas, habitaciones y acompa\u00f1antes) e integraci\u00f3n con sistemas hospitalarios.",
        "achievements": [
          {
            "category": "Gesti\u00f3n diet\u00e9tica e integraci\u00f3n hospitalaria",
            "description": "Implement\u00e9 funcionalidades, integraciones hospitalarias y resoluci\u00f3n de incidencias en JIRA sobre C#, ASP.NET Web API, AngularJS y Oracle PL/SQL, asegurando la continuidad operativa de la alimentaci\u00f3n de pacientes y validando su calidad."
          }
        ]
      },
      "applus-itv-fullstack-dotnet": {
        "project": "Desarrollo de software para estaciones de inspecci\u00f3n t\u00e9cnica de veh\u00edculos (ITV), dividido en: M\u00f3dulo administrativo (Gesti\u00f3n de solicitudes, usuarios, tarifas, maquinaria, descuentos e informes) y M\u00f3dulos de inspecci\u00f3n t\u00e9cnica (Registro de inspecciones de veh\u00edculos, mediciones, defectos y documentaci\u00f3n asociada).",
        "achievements": [
          {
            "category": "M\u00f3dulos ITV y despliegues",
            "description": "Desarroll\u00e9 m\u00f3dulos administrativos y de inspecci\u00f3n t\u00e9cnica (WPF, MVVM, PostgreSQL) y gestion\u00e9 despliegues presenciales y remotos en estaciones ITV (Madrid, Barcelona y Georgia), asegurando la continuidad operativa diaria de las l\u00edneas."
          },
          {
            "category": "Coordinaci\u00f3n y calidad",
            "description": "Coordin\u00e9 entregas con la consultora externa de frontend y valid\u00e9 funcionalidades, scripts y cambios en Mantis para mantener la estabilidad del sistema."
          }
        ]
      },
      "caixa-bank-fullstack-dotnet": {
        "project": "Desarrollo de librer\u00edas en C# para automatizar tareas y validar configuraciones de red (routers y switches) en oficinas bancarias.",
        "achievements": [
          {
            "category": "Validaci\u00f3n de red y migraci\u00f3n a .NET",
            "description": "Desarroll\u00e9 librer\u00edas automatizadas con cifrado SNMPv3 para validar routers y switches y migr\u00e9 herramientas heredadas de Visual Basic a C#.NET, reduciendo errores manuales de configuraci\u00f3n en red bancaria."
          },
          {
            "category": "Puesta en producci\u00f3n y pruebas",
            "description": "Asum\u00ed el despliegue en producci\u00f3n y la posterior validaci\u00f3n funcional para garantizar despliegues estables."
          }
        ]
      },
      "vueling-fullstack-dotnet": {
        "project": "Integrante del equipo AM - Backend, responsable del mantenimiento, evoluci\u00f3n y soporte cr\u00edtico de servicios backend para los sistemas de Vueling.",
        "achievements": [
          {
            "category": "Resoluci\u00f3n de incidencias cr\u00edticas (24x7)",
            "description": "Diagnostiqu\u00e9 y resolv\u00ed incidencias en producci\u00f3n sobre aplicaciones ASP.NET MVC (MVC3) y C# en guardia/soporte 24x7 mediante JIRA y Helpdesk, garantizando la continuidad de los servicios backend en operaciones a\u00e9reas."
          },
          {
            "category": "Migraci\u00f3n y modernizaci\u00f3n",
            "description": "Migr\u00e9 la aplicaci\u00f3n Visa Vueling desde Visual Basic a C#, reduciendo la dependencia de c\u00f3digo heredado y mejorando su mantenibilidad."
          },
          {
            "category": "Rendimiento y calidad de c\u00f3digo",
            "description": "Optimic\u00e9 consultas en SQL Server, refactoric\u00e9 funcionalidades existentes e implement\u00e9 inyecci\u00f3n de dependencias autom\u00e1tica, mejorando el rendimiento y la estructura del c\u00f3digo."
          },
          {
            "category": "Automatizaci\u00f3n de mantenimiento de datos",
            "description": "Desarroll\u00e9 un servicio automatizado de mantenimiento de base de datos programado y monitorizado peri\u00f3dicamente desde Orchestrator, reduciendo tareas manuales y riesgos operativos."
          },
          {
            "category": "Estandarizaci\u00f3n y despliegues",
            "description": "Estandaric\u00e9 esquemas de bases de datos entre distintos entornos y gestion\u00e9 despliegues en producci\u00f3n de forma controlada."
          }
        ]
      }
    }
  },
  "ca": {
    "certifications": {
      "microsoft-ai-introduction": {
        "title": "Introducci\u00f3 a la Intel\u00b7lig\u00e8ncia Artificial",
        "issuer": "Certificaci\u00f3 de Microsoft"
      },
      "microsoft-azure-fundamentals": {
        "title": "Fonaments d'Azure",
        "issuer": "Certificaci\u00f3 de Microsoft"
      },
      "pluralsight-rest-graphql-aspnet": {
        "title": "API RESTful i GraphQL amb ASP.NET Core",
        "issuer": "Especialitzaci\u00f3 de Pluralsight"
      },
      "platzi-backend-frontend": {
        "title": "Titulaci\u00f3 de Backend i Frontend (Node.js / React.js)",
        "issuer": "Especialitzaci\u00f3 de Platzi"
      }
    },
    "education": {
      "cfgs-web-application-development": {
        "degree": "Desenvolupament d'Aplicacions Web (CFGS)"
      }
    },
    "experience": {
      "wolters-kluwer-fullstack-dotnet": {
        "project": "Wolters Kluwer OneID (servei AAA): plataforma centralitzada d'IAM i autenticaci\u00f3 Single Sign-On (SSO) per a Wolters Kluwer Europa. Gestiona permisos, llic\u00e8ncies i l'emissi\u00f3 de tokens Client ID / Scope OIDC per a les APIs de la plataforma mitjan\u00e7ant un graf d'entitats centralitzat (SQL Server i Azure AD B2C), amb suport per a MFA, identitats no federades, federacions SSO de socis i integracions amb el BankID escandinau.",
        "achievements": [
          {
            "category": "Arquitectura IAM i alta disponibilitat (OneID)",
            "description": "Vaig fer evolucionar la plataforma centralitzada d'autenticaci\u00f3 i autoritzaci\u00f3 (OAuth 2.0, OpenID Connect, Identity Server 3, Azure AD B2C, SQL Server) amb suport per a MFA, BankID escandinau i federacions SSO, i vaig liderar la migraci\u00f3 a una infraestructura Actiu/Actiu darrere d'un \u00fanic endpoint com\u00fa per refor\u00e7ar la continu\u00eftat operativa i la recuperaci\u00f3 davant de desastres."
          },
          {
            "category": "Modernitzaci\u00f3, rendiment i integracions",
            "description": "Vaig migrar serveis a .NET 6/.NET 10 i Angular 21, vaig optimitzar APIs RESTful (Hypermedia, OData, Redis, Entity Framework, Dapper) i vaig implementar la sincronitzaci\u00f3 as\u00edncrona amb Azure Event Hubs, cues i Salesforce, reduint la lat\u00e8ncia i millorant l'acc\u00e9s a les dades."
          },
          {
            "category": "Identitat i federacions internacionals",
            "description": "Vaig ampliar els fluxos d'OAuth 2.0, OpenID Connect i Identity Server 3 per integrar-hi comptes no federats, federacions SSO de socis, identitats electr\u00f2niques regionals (BankID escandinau) i l'alta de clients OIDC per a aplicacions externes, facilitant l'acc\u00e9s segur a m\u00faltiples productes corporatius."
          },
          {
            "category": "Qualitat, enginyeria assistida per IA i lliurament",
            "description": "Vaig impulsar l'\u00fas de GitHub Copilot, Claude Code i Spec-Driven Development (SDD), aix\u00ed com les revisions de Pull Requests, els refinaments amb Producte i Arquitectura, la resoluci\u00f3 de depend\u00e8ncies bloquejades i la gesti\u00f3 de releases CI/CD a Azure DevOps (DEV, RC, STG, PROD) i JIRA."
          }
        ]
      },
      "wolters-kluwer-appsec-engineer": {
        "project": "Vaig exercir com a Security Champion al costat de l'equip AppSec CoE, vetllant per la seguretat de les aplicacions i el compliment normatiu.",
        "achievements": [
          {
            "category": "AppSec i compliment normatiu",
            "description": "En el meu rol de Security Champion, al costat de l'AppSec CoE, vaig aplicar els controls OWASP ASVS, vaig corregir vulnerabilitats cr\u00edtiques i greus amb Checkmarx i Black Duck, vaig resoldre les troballes de pentesting (GBS) i vaig participar en avaluacions TDFR i en el modelatge d'amenaces (Microsoft Threat Modeling Tool), refor\u00e7ant la seguretat abans de la posada en producci\u00f3."
          },
          {
            "category": "Revisions de seguretat d'aplicacions, sessions i fluxos amb IA",
            "description": "Vaig revisar i validar controls de seguretat alineats amb OWASP i ASVS, com ara la gesti\u00f3 de sessions i de secrets, la rotaci\u00f3 de claus d'API, la validaci\u00f3 de sortides, la protecci\u00f3 contra fuites de dades i PII, el rate limiting, el registre d'auditoria i l'aprovaci\u00f3 humana per a les accions dels agents, aplicant verificacions coherents abans de la posada en producci\u00f3."
          },
          {
            "category": "DevSecOps i qualitat cont\u00ednua",
            "description": "Vaig integrar controls de seguretat automatitzats al SDLC i als pipelines d'Azure DevOps, en col\u00b7laboraci\u00f3 amb els equips de desenvolupament, per detectar i corregir vulnerabilitats al m\u00e9s aviat possible."
          }
        ]
      },
      "at-infoserveis-fullstack-dotnet": {
        "project": "Aplicaci\u00f3 web per a la gesti\u00f3 interna de correus electr\u00f2nics.",
        "achievements": [
          {
            "category": "Gesti\u00f3 interna de correus (ReCam L\u00e1ser)",
            "description": "Vaig desenvolupar APIs en ASP.NET Core (amb Swagger) integrades amb l'ERP i SQL Server 2019, juntament amb un frontend SPA en Vue.js 2 / TypeScript / Vuetify, automatitzant aix\u00ed la gesti\u00f3 interna del correu."
          }
        ]
      },
      "freelancer-nutrimat-fullstack-web": {
        "project": "Plataforma web de gesti\u00f3 d'hist\u00f2ries cl\u00edniques.",
        "achievements": [
          {
            "category": "Arquitectura full-stack i SPA",
            "description": "Vaig crear \u00edntegrament la plataforma d'hist\u00f2ries cl\u00edniques amb ReactJS (ES7), Redux, Material-UI i React Router al frontend, i Node.js / Express.js al backend, amb APIs RESTful, autenticaci\u00f3 i pipelines de compilaci\u00f3 optimitzats amb Webpack i Babel."
          },
          {
            "category": "Serveis cloud i dades",
            "description": "Vaig integrar Firebase (Cloud Firestore, Authentication, Storage i Cloud Functions amb triggers) i vaig implementar la importaci\u00f3 i exportaci\u00f3 de dades a Google Cloud Storage."
          }
        ]
      },
      "serunion-indra-fullstack-dotnet": {
        "project": "Aplicaci\u00f3 de gesti\u00f3 de l'alimentaci\u00f3 per a pacients (men\u00fas, habitacions i acompanyants) i integraci\u00f3 amb sistemes hospitalaris.",
        "achievements": [
          {
            "category": "Gesti\u00f3 diet\u00e8tica i integraci\u00f3 hospital\u00e0ria",
            "description": "Vaig desenvolupar noves funcionalitats, vaig integrar sistemes hospitalaris i vaig resoldre incid\u00e8ncies registrades a JIRA amb C#, ASP.NET Web API, AngularJS i Oracle PL/SQL, garantint la continu\u00eftat operativa del servei d'alimentaci\u00f3 als pacients i validant-ne la qualitat."
          }
        ]
      },
      "applus-itv-fullstack-dotnet": {
        "project": "Desenvolupament de programari per a estacions d'inspecci\u00f3 t\u00e8cnica de vehicles (ITV), estructurat en un m\u00f2dul administratiu (gesti\u00f3 de sol\u00b7licituds, usuaris, tarifes, maquin\u00e0ria, descomptes i informes) i els m\u00f2duls d'inspecci\u00f3 t\u00e8cnica (registre d'inspeccions de vehicles, mesuraments, defectes i documentaci\u00f3 associada).",
        "achievements": [
          {
            "category": "M\u00f2duls ITV i desplegaments",
            "description": "Vaig desenvolupar m\u00f2duls administratius i d'inspecci\u00f3 t\u00e8cnica (WPF, MVVM, PostgreSQL) i vaig gestionar desplegaments in situ i remots a estacions ITV (Madrid, Barcelona i Ge\u00f2rgia), assegurant la continu\u00eftat operativa di\u00e0ria de les l\u00ednies."
          },
          {
            "category": "Coordinaci\u00f3 i qualitat",
            "description": "Vaig coordinar els lliuraments amb la consultora externa de frontend i vaig validar funcionalitats, scripts i canvis a Mantis per mantenir l'estabilitat del sistema."
          }
        ]
      },
      "caixa-bank-fullstack-dotnet": {
        "project": "Desenvolupament de llibreries en C# per automatitzar tasques i validar configuracions de xarxa (routers i switches) a oficines banc\u00e0ries.",
        "achievements": [
          {
            "category": "Validaci\u00f3 de xarxa i migraci\u00f3 a .NET",
            "description": "Vaig desenvolupar llibreries de validaci\u00f3 autom\u00e0tica amb xifratge SNMPv3 per a routers i switches, i vaig migrar eines heretades de Visual Basic a C# .NET, reduint els errors manuals de configuraci\u00f3 a la xarxa banc\u00e0ria."
          },
          {
            "category": "Posada en producci\u00f3 i proves",
            "description": "Vaig gestionar els desplegaments en producci\u00f3 i la validaci\u00f3 funcional posterior per garantir posades en producci\u00f3 estables."
          }
        ]
      },
      "vueling-fullstack-dotnet": {
        "project": "Membre de l'equip AM - Backend, responsable del manteniment, l'evoluci\u00f3 i el suport cr\u00edtic dels serveis backend per als sistemes de Vueling.",
        "achievements": [
          {
            "category": "Resoluci\u00f3 d'incid\u00e8ncies cr\u00edtiques (24x7)",
            "description": "Vaig diagnosticar i resoldre incid\u00e8ncies en producci\u00f3 d'aplicacions ASP.NET MVC (MVC3) i C# durant la gu\u00e0rdia i el suport 24x7, mitjan\u00e7ant JIRA i Helpdesk, garantint la continu\u00eftat dels serveis backend de les operacions a\u00e8ries."
          },
          {
            "category": "Migraci\u00f3 i modernitzaci\u00f3",
            "description": "Vaig migrar l'aplicaci\u00f3 Visa Vueling de Visual Basic a C#, reduint la depend\u00e8ncia de codi heretat i millorant-ne la mantenibilitat."
          },
          {
            "category": "Rendiment i qualitat de codi",
            "description": "Vaig optimitzar consultes de SQL Server, vaig refactoritzar funcionalitats existents i vaig implementar la injecci\u00f3 de depend\u00e8ncies autom\u00e0tica, millorant el rendiment i l'estructura del codi."
          },
          {
            "category": "Automatitzaci\u00f3 del manteniment de dades",
            "description": "Vaig desenvolupar un servei automatitzat de manteniment de bases de dades, programat i monitoritzat peri\u00f2dicament des de l'Orchestrator, reduint les tasques manuals i els riscos operatius."
          },
          {
            "category": "Normalitzaci\u00f3 i desplegaments",
            "description": "Vaig unificar els esquemes de les bases de dades entre els diferents entorns i vaig gestionar els desplegaments en producci\u00f3 de manera controlada."
          }
        ]
      }
    }
  }
};

const overridesFor = (locale) =>
  Object.prototype.hasOwnProperty.call(localeOverrides, locale)
    ? localeOverrides[locale]
    : {};

export const certifications = (locale = DEFAULT_LOCALE) => {
  const overrides = overridesFor(locale).certifications || {};
  return profileData.certifications.map((cert) => {
    const override = overrides[cert.id] || {};
    return {
      ...cert,
      title: override.title || cert.title,
      issuer: override.issuer || cert.issuer,
    };
  });
};

export const education = (locale = DEFAULT_LOCALE) => {
  const overrides = overridesFor(locale).education || {};
  return profileData.education.map((entry) => {
    const override = overrides[entry.id] || {};
    return {
      ...entry,
      degree: override.degree || entry.degree,
    };
  });
};

export const experience = (locale = DEFAULT_LOCALE) => {
  const overrides = overridesFor(locale).experience || {};
  return profileData.experience.map((entry) => {
    const override = overrides[entry.id] || {};
    return {
      ...entry,
      project: override.project || entry.project,
      achievements: Array.isArray(override.achievements)
        ? override.achievements
        : entry.achievements,
      current: entry.period.end === "present",
    };
  });
};
