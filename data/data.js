/* ============================================================
   PORTFOLIO DATA FILE
   ------------------------------------------------------------
   This is the ONLY file you should need to touch for a normal
   monthly update. Add a project, a lab, a CTF write-up, or move
   a certification from "planned" to "in_progress" to "completed"
   right here. The page re-renders automatically from this file.

   STATUS VALUES (use exactly these strings):
     "completed"    -> green badge
     "in_progress"  -> amber badge
     "planned"      -> grey badge
     "rebuilding"   -> blue badge
   ============================================================ */

const SITE = {
  name: "Khaoula Ettijani",
  role: {
    en: "AI & Cybersecurity Engineering Student",
    fr: "Étudiante Ingénieure en IA & Cybersécurité"
  },
  tagline: {
    en: "Cybersecurity Foundations · IAM, GRC & Security Audit · SOC & Security Engineering · Secure AI Projects · Seeking a PFE Internship",
    fr: "Fondations Cybersécurité · IAM, GRC & Audit · SOC & Ingénierie Sécurité · Projets IA Sécurisée · À la recherche d'un stage PFE"
  },
  valueProp: {
    en: "I'm a 4th-year AI & Cybersecurity Engineering student building solid, evidenced foundations across defensive security, IAM/GRC/audit and security-oriented AI projects — documented as I learn, not oversold.",
    fr: "Étudiante en 4e année d'ingénierie IA & Cybersécurité, je construis des bases solides et prouvées en sécurité défensive, IAM/GRC/audit et projets IA orientés sécurité — documentées au fil de mon apprentissage, sans survente."
  },
  pfeObjective: {
    en: "Looking for a 2026 PFE internship in Cybersecurity — IAM, GRC/Audit, SOC or Security Engineering.",
    fr: "À la recherche d'un stage PFE 2026 en Cybersécurité — IAM, GRC/Audit, SOC ou Ingénierie Sécurité."
  },
  location: "Beni Mellal, Morocco",
  email: "[YOUR EMAIL]",
  github: "https://github.com/khaoulaettijani-iacs",
  linkedin: "https://www.linkedin.com/in/khaoula-ettijani-ai-cyber",
  cv_en: "[LINK TO ENGLISH CV PDF]",
  cv_fr: "[LIEN VERS LE CV FRANÇAIS]",

  about: {
    en: [
      "I'm a 4th-year AI & Cybersecurity Engineering student at ENSA Beni Mellal, currently building my technical foundations across offensive and defensive security.",
      "My orientation for the junior roles I'm preparing for is IAM, GRC/Audit and Security Administration — with SOC and security engineering as close neighbouring domains. AI and software engineering remain part of my profile as support skills, not the main direction: I use them to build security-relevant tooling (detection models, log-report generation) rather than as a separate career track.",
      "I learn primarily through projects, labs and documented evidence. Where I don't yet have hands-on experience with a tool or standard, I say so rather than inflate it — my CV and this site both follow a strict rule: a skill line only goes up when there's a concrete artifact behind it."
    ],
    fr: [
      "Je suis étudiante en 4e année d'ingénierie IA & Cybersécurité à l'ENSA Beni Mellal, en train de construire mes fondations techniques en sécurité offensive et défensive.",
      "Mon orientation pour les postes juniors que je prépare est l'IAM, la GRC/Audit et l'administration de la sécurité — avec le SOC et l'ingénierie sécurité comme domaines proches. L'IA et le génie logiciel restent présents dans mon profil comme compétences support, pas comme axe principal : je les utilise pour construire des outils liés à la sécurité (modèles de détection, génération de rapports) plutôt que comme parcours séparé.",
      "J'apprends principalement par les projets, les labs et des preuves documentées. Quand je n'ai pas encore d'expérience pratique sur un outil ou une norme, je le dis clairement plutôt que de l'exagérer — mon CV et ce site suivent tous les deux une règle stricte : une ligne de compétence ne progresse que s'il y a un artefact concret derrière."
    ]
  },

  currentFocus: [
    { en: "Google Cybersecurity Professional Certificate", fr: "Google Cybersecurity Professional Certificate", status: "in_progress" },
    { en: "Cybersecurity fundamentals (networking, Linux/Windows basics)", fr: "Fondamentaux cybersécurité (réseaux, bases Linux/Windows)", status: "in_progress" },
    { en: "IAM / GRC / audit foundations", fr: "Fondations IAM / GRC / audit", status: "in_progress" },
    { en: "SOC & log analysis practice via SENTRA", fr: "Pratique SOC & analyse de logs via SENTRA", status: "in_progress" },
    { en: "Python for security tooling", fr: "Python pour l'outillage sécurité", status: "in_progress" },
    { en: "PFE internship preparation (CV, portfolio, applications)", fr: "Préparation du stage PFE (CV, portfolio, candidatures)", status: "in_progress" }
  ],

  skills: [
    {
      category: { en: "Cybersecurity Foundations", fr: "Fondations Cybersécurité" },
      items: [
        { name: "Networking (TCP/IP, DNS, routing basics)", level: "academic_practice" },
        { name: "Linux administration basics", level: "project_practice" },
        { name: "Windows administration basics", level: "learning" },
        { name: "Security fundamentals (CIA triad, threat modeling)", level: "academic_practice" }
      ]
    },
    {
      category: { en: "IAM / GRC / Audit", fr: "IAM / GRC / Audit" },
      items: [
        { name: "IAM concepts (OAuth 2.0, SSO, SAML)", level: "academic_practice" },
        { name: "Keycloak (lab setup)", level: "academic_practice" },
        { name: "Risk register / control mapping basics", level: "learning" },
        { name: "ISO 27001 orientation (planned certification)", level: "learning" }
      ]
    },
    {
      category: { en: "SOC / Defensive Security", fr: "SOC / Sécurité Défensive" },
      items: [
        { name: "Suricata IDS (rules, alerts)", level: "project_practice" },
        { name: "ELK Stack (Elasticsearch, Logstash, Kibana)", level: "project_practice" },
        { name: "Log correlation & SIEM dashboards", level: "project_practice" },
        { name: "Incident response basics", level: "learning" }
      ]
    },
    {
      category: { en: "Offensive Security Foundations", fr: "Fondations Sécurité Offensive" },
      items: [
        { name: "CTF problem-solving (crypto, web, forensics)", level: "project_practice" },
        { name: "PicoCTF challenges", level: "project_practice" },
        { name: "Web app security basics", level: "learning" }
      ]
    },
    {
      category: { en: "Security Administration", fr: "Administration de la Sécurité" },
      items: [
        { name: "Firewall configuration (lab)", level: "academic_practice" },
        { name: "VM-based network simulation", level: "project_practice" },
        { name: "Access control basics", level: "academic_practice" }
      ]
    },
    {
      category: { en: "AI / ML", fr: "IA / ML" },
      items: [
        { name: "LLM fine-tuning (PEFT, QLoRA)", level: "project_practice" },
        { name: "Random Forest / Isolation Forest for detection", level: "project_practice" },
        { name: "NLG for automated reporting", level: "project_practice" },
        { name: "RAG pipelines", level: "project_practice" }
      ]
    },
    {
      category: { en: "Software Engineering", fr: "Génie Logiciel" },
      items: [
        { name: "Python", level: "comfortable" },
        { name: "Flask", level: "project_practice" },
        { name: "MERN stack", level: "project_practice" },
        { name: "Solidity / smart contracts", level: "academic_practice" }
      ]
    },
    {
      category: { en: "DevOps", fr: "DevOps" },
      items: [
        { name: "Git / GitHub workflows", level: "comfortable" },
        { name: "Docker basics", level: "learning" },
        { name: "CI basics", level: "learning" }
      ]
    },
    {
      category: { en: "Tools", fr: "Outils" },
      items: [
        { name: "Kibana", level: "project_practice" },
        { name: "VirtualBox / VM labs", level: "project_practice" },
        { name: "VS Code", level: "comfortable" }
      ]
    }
  ],

  projects: [
    {
      id: "sentra",
      flagship: true,
      title: "SENTRA — AI-Augmented SOC Platform",
      status: "in_progress",
      category: "soc",
      description: {
        en: "My PFE deliverable: a SOC platform simulating an enterprise network across VMs, combining a Suricata-based IDS, ML-based anomaly detection (Random Forest, Isolation Forest), an ELK Stack SIEM for log correlation and dashboards, and NLG-generated incident reports.",
        fr: "Mon livrable PFE : une plateforme SOC simulant un réseau d'entreprise sur des VMs, combinant un IDS basé sur Suricata, une détection d'anomalies par ML (Random Forest, Isolation Forest), un SIEM ELK Stack pour la corrélation de logs et les tableaux de bord, et des rapports d'incident générés par NLG."
      },
      cyberAngle: { en: "IDS rules, log correlation, SIEM dashboards, incident triage.", fr: "Règles IDS, corrélation de logs, tableaux de bord SIEM, triage d'incidents." },
      aiAngle: { en: "ML-based detection models and automated natural-language incident reporting.", fr: "Modèles de détection par ML et rapports d'incident en langage naturel automatisés." },
      iamAngle: { en: "Access and alert-ownership logic planned for a later build phase.", fr: "Logique d'accès et de propriété des alertes prévue pour une phase ultérieure." },
      tools: ["Suricata", "ELK Stack", "Python", "scikit-learn", "VirtualBox"],
      links: { github: "#", caseStudy: "#", demo: null },
      note: {
        en: "Content will be published once cleared with my PFE supervisor.",
        fr: "Le contenu sera publié après validation de mon encadrant de PFE."
      }
    },
    {
      id: "darija-llm",
      title: "Moroccan Darija LLM Fine-Tuning",
      status: "completed",
      category: "ai-security",
      description: {
        en: "Fine-tuned LLaMA-2 7B for Moroccan Darija using PEFT and QLoRA during an AI engineering internship. A privacy/security-by-design rebuild pass (data handling, RGPD-oriented review) is planned.",
        fr: "Fine-tuning de LLaMA-2 7B pour le darija marocain avec PEFT et QLoRA lors d'un stage d'ingénierie IA. Une refonte orientée confidentialité et sécurité by design (traitement des données, revue RGPD) est prévue."
      },
      cyberAngle: { en: "Planned privacy/RGPD-oriented review of the data pipeline.", fr: "Revue prévue orientée confidentialité/RGPD du pipeline de données." },
      aiAngle: { en: "PEFT and QLoRA fine-tuning of a 7B parameter LLM.", fr: "Fine-tuning PEFT et QLoRA d'un LLM à 7 milliards de paramètres." },
      iamAngle: null,
      tools: ["LLaMA-2", "PEFT", "QLoRA", "Python"],
      links: { github: "#", caseStudy: "#", demo: null }
    },
    {
      id: "brivi-rag",
      title: "Brivi — RAG Chatbot",
      status: "rebuilding",
      category: "ai-security",
      description: {
        en: "A retrieval-augmented generation chatbot, currently being revisited with a privacy-by-design and security review pass.",
        fr: "Un chatbot RAG, actuellement repris avec une passe de revue orientée privacy-by-design et sécurité."
      },
      cyberAngle: { en: "Privacy-by-design review of the retrieval pipeline.", fr: "Revue privacy-by-design du pipeline de récupération." },
      aiAngle: { en: "RAG architecture over a document corpus.", fr: "Architecture RAG sur un corpus documentaire." },
      iamAngle: null,
      tools: ["Python", "Vector DB", "LLM API"],
      links: { github: "#", caseStudy: null, demo: null }
    },
    {
      id: "vera",
      title: "Vera — Hybrid Cloud-Edge Chatbot",
      status: "rebuilding",
      category: "ai-security",
      description: {
        en: "A chatbot with a hybrid cloud-edge architecture, currently undergoing a security review pass on the split between edge and cloud components.",
        fr: "Un chatbot à architecture hybride cloud-edge, actuellement en cours de revue de sécurité sur la répartition entre composants edge et cloud."
      },
      cyberAngle: { en: "Security review of the cloud-edge boundary.", fr: "Revue de sécurité de la frontière cloud-edge." },
      aiAngle: { en: "Hybrid inference split between edge and cloud.", fr: "Inférence hybride répartie entre edge et cloud." },
      iamAngle: null,
      tools: ["Python", "Edge runtime", "Cloud API"],
      links: { github: "#", caseStudy: null, demo: null }
    },
    {
      id: "keycloak-iam-lab",
      title: "Keycloak IAM Lab",
      status: "planned",
      category: "iam-grc",
      description: {
        en: "A planned lab covering OAuth 2.0, SSO, MFA, role-based access control and audit logging in Keycloak.",
        fr: "Un lab prévu couvrant OAuth 2.0, SSO, MFA, contrôle d'accès basé sur les rôles et journalisation d'audit dans Keycloak."
      },
      cyberAngle: { en: "Access control configuration and audit log review.", fr: "Configuration du contrôle d'accès et revue des journaux d'audit." },
      aiAngle: null,
      iamAngle: { en: "Core IAM lab: OAuth 2.0, SSO, SAML, MFA, RBAC.", fr: "Lab IAM central : OAuth 2.0, SSO, SAML, MFA, RBAC." },
      tools: ["Keycloak", "Docker"],
      links: { github: null, caseStudy: null, demo: null }
    },
    {
      id: "grc-toolkit",
      title: "GRC / IAM Audit Toolkit",
      status: "planned",
      category: "iam-grc",
      description: {
        en: "A planned toolkit with a risk register template, ISO 27001-style control mapping, and access-review checklists.",
        fr: "Un outil prévu avec un modèle de registre des risques, un mappage de contrôles inspiré ISO 27001, et des listes de vérification pour la revue des accès."
      },
      cyberAngle: null,
      aiAngle: null,
      iamAngle: { en: "Risk register, control mapping, access review templates.", fr: "Registre des risques, mappage de contrôles, modèles de revue d'accès." },
      tools: ["ISO 27001 references", "Spreadsheet templates"],
      links: { github: null, caseStudy: null, demo: null }
    },
    {
      id: "linux-forensics",
      title: "Linux Security Administration & Forensics Pipeline",
      status: "planned",
      category: "soc",
      description: {
        en: "A planned pipeline covering Linux hardening basics and a simple forensics workflow on lab-generated artifacts.",
        fr: "Un pipeline prévu couvrant les bases du durcissement Linux et un workflow simple de forensic sur des artefacts générés en lab."
      },
      cyberAngle: { en: "Linux hardening and basic forensic artifact analysis.", fr: "Durcissement Linux et analyse basique d'artefacts forensiques." },
      aiAngle: null,
      iamAngle: null,
      tools: ["Linux", "sysmon-equivalent tooling"],
      links: { github: null, caseStudy: null, demo: null }
    },
    {
      id: "secure-flask",
      title: "Secure Flask App Rebuild",
      status: "planned",
      category: "secure-software",
      description: {
        en: "An academic Flask project planned for a rebuild pass focused on common web vulnerabilities (input validation, auth, session handling).",
        fr: "Un projet académique Flask dont une refonte est prévue, centrée sur les vulnérabilités web courantes (validation des entrées, authentification, gestion de session)."
      },
      cyberAngle: { en: "Input validation, authentication and session-handling review.", fr: "Revue de la validation des entrées, de l'authentification et de la gestion de session." },
      aiAngle: null,
      iamAngle: null,
      tools: ["Flask", "Python"],
      links: { github: "#", caseStudy: null, demo: null }
    },
    {
      id: "mern-journal",
      title: "Secure MERN School Journal",
      status: "planned",
      category: "secure-software",
      description: {
        en: "An academic MERN project, planned for a security-focused rebuild (auth flow, input handling, access control between roles).",
        fr: "Un projet académique MERN, dont une refonte axée sécurité est prévue (flux d'authentification, gestion des entrées, contrôle d'accès entre rôles)."
      },
      cyberAngle: { en: "Auth flow and role-based access control review.", fr: "Revue du flux d'authentification et du contrôle d'accès par rôle." },
      aiAngle: null,
      iamAngle: null,
      tools: ["MongoDB", "Express", "React", "Node.js"],
      links: { github: "#", caseStudy: null, demo: null }
    },
    {
      id: "eth-crowdfunding",
      title: "Ethereum Crowdfunding Platform",
      status: "completed",
      category: "secure-software",
      description: {
        en: "An academic smart-contract crowdfunding platform with a basic security review pass on the contract logic.",
        fr: "Une plateforme académique de financement participatif par smart contract, avec une passe basique de revue de sécurité sur la logique du contrat."
      },
      cyberAngle: { en: "Basic smart contract security review.", fr: "Revue de sécurité basique du smart contract." },
      aiAngle: null,
      iamAngle: null,
      tools: ["Solidity", "Ethereum", "Web3.js"],
      links: { github: "#", caseStudy: null, demo: null }
    }
  ],

  labs: [
    { title: "Subnetting & basic routing lab", skillArea: "Networking", level: "Medium", tools: ["Packet Tracer"], reportLink: "#", githubLink: null, date: "[DATE]" },
    { title: "Linux user & permission hardening", skillArea: "Linux / Security Administration", level: "Medium", tools: ["Ubuntu", "bash"], reportLink: "#", githubLink: "#", date: "[DATE]" },
    { title: "Suricata rule writing for a simulated intrusion", skillArea: "SOC / IDS", level: "Hard", tools: ["Suricata", "VirtualBox"], reportLink: "#", githubLink: "#", date: "[DATE]" },
    { title: "ELK Stack log ingestion and dashboarding", skillArea: "SOC / SIEM", level: "Hard", tools: ["Elasticsearch", "Logstash", "Kibana"], reportLink: "#", githubLink: "#", date: "[DATE]" },
    { title: "Keycloak SSO setup walkthrough", skillArea: "IAM", level: "Medium", tools: ["Keycloak", "Docker"], reportLink: "#", githubLink: null, date: "[DATE]" },
    { title: "OWASP Top 10 walkthrough on a test app", skillArea: "Web Security", level: "Medium", tools: ["Burp Suite (in progress)"], reportLink: "#", githubLink: null, date: "[DATE]" }
  ],

  ctf: [
    { challenge: "First OnSite CTF — 3rd place", category: "Mixed", platform: "Onsite competition", difficulty: "Team", concept: { en: "Time-boxed team problem-solving across web, crypto and forensics categories.", fr: "Résolution de problèmes en équipe et en temps limité, catégories web, crypto et forensic." }, writeupLink: "#" },
    { challenge: "MACC 2026 — strong ranking", category: "Mixed", platform: "MACC", difficulty: "Team", concept: { en: "Competitive CTF exposure across multiple security domains.", fr: "Exposition compétitive CTF sur plusieurs domaines de sécurité." }, writeupLink: "#" },
    { challenge: "PicoCTF — General Skills track", category: "General Skills", platform: "PicoCTF", difficulty: "Easy", concept: { en: "Command-line and basic scripting fundamentals.", fr: "Fondamentaux de ligne de commande et scripting basique." }, writeupLink: "#" },
    { challenge: "PicoCTF — Forensics intro", category: "Forensics", platform: "PicoCTF", difficulty: "Easy", concept: { en: "File metadata and basic artifact analysis.", fr: "Métadonnées de fichiers et analyse basique d'artefacts." }, writeupLink: "#" }
  ],

  certifications: {
    completed: [],
    in_progress: [
      { name: "Google Cybersecurity Professional Certificate", provider: "Google / Coursera", eta: "[ETA]" }
    ],
    planned: [
      { name: "GRC Mastery", provider: "GRC Mastery", eta: "Year 1" },
      { name: "ISO 27001 Lead Auditor", provider: "GRC Mastery", eta: "Year 1" },
      { name: "SAL1", provider: "TryHackMe", eta: "Year 1" },
      { name: "CompTIA Security+", provider: "CompTIA", eta: "Year 1" },
      { name: "Anthropic AI courses", provider: "Anthropic", eta: "Year 1" }
    ]
  },

  roadmap: [
    { year: "Year 1", en: "Cybersecurity foundations, IAM/GRC/audit orientation, portfolio projects.", fr: "Fondations cybersécurité, orientation IAM/GRC/audit, projets de portfolio." },
    { year: "Year 2", en: "Blue team, SOC, incident response, forensics.", fr: "Blue team, SOC, réponse à incident, forensic." },
    { year: "Year 3", en: "Cloud security, security engineering, DevSecOps, architecture.", fr: "Sécurité cloud, ingénierie sécurité, DevSecOps, architecture." },
    { year: "Year 4", en: "Offensive security, penetration testing.", fr: "Sécurité offensive, tests d'intrusion." },
    { year: "Year 5", en: "AI security, research, consulting direction.", fr: "Sécurité de l'IA, recherche, orientation conseil." }
  ],

  experience: [
    {
      role: { en: "PFE Intern — AI-Augmented SOC Platform (SENTRA)", fr: "Stagiaire PFE — Plateforme SOC augmentée par l'IA (SENTRA)" },
      org: "[HOST ORGANIZATION]",
      period: "[PERIOD] — In progress",
      status: "in_progress",
      bullets: {
        en: [
          "Building a SOC platform across simulated VM infrastructure: Suricata IDS, ML-based anomaly detection, ELK Stack SIEM.",
          "Working on NLG-based automated incident reporting.",
          "Documenting the build in weekly increments as part of the PFE deliverable."
        ],
        fr: [
          "Construction d'une plateforme SOC sur une infrastructure VM simulée : IDS Suricata, détection d'anomalies par ML, SIEM ELK Stack.",
          "Travail sur la génération automatique de rapports d'incident par NLG.",
          "Documentation de la construction par incréments hebdomadaires dans le cadre du livrable PFE."
        ]
      }
    },
    {
      role: { en: "AI Engineering Intern", fr: "Stagiaire Ingénierie IA" },
      org: "Training Edge Consulting",
      period: "[PERIOD] — Completed",
      status: "completed",
      bullets: {
        en: [
          "Fine-tuned LLaMA-2 7B for Moroccan Darija using PEFT and QLoRA.",
          "Worked within compute constraints typical of a parameter-efficient fine-tuning setup."
        ],
        fr: [
          "Fine-tuning de LLaMA-2 7B pour le darija marocain avec PEFT et QLoRA.",
          "Travail sous des contraintes de calcul typiques d'un fine-tuning efficace en paramètres."
        ]
      }
    }
  ],

  blogPlaceholders: [
    { en: "Lab report: first Suricata rule set", fr: "Rapport de lab : premier jeu de règles Suricata", status: "planned" },
    { en: "CTF write-up: PicoCTF forensics intro", fr: "Write-up CTF : introduction forensic PicoCTF", status: "planned" },
    { en: "GRC reflection: what a control actually needs to show", fr: "Réflexion GRC : ce qu'un contrôle doit réellement démontrer", status: "planned" }
  ]
};

/* Skill level -> display label, in both languages */
const SKILL_LEVEL_LABELS = {
  learning: { en: "Learning", fr: "Apprentissage" },
  academic_practice: { en: "Academic practice", fr: "Pratique académique" },
  project_practice: { en: "Project practice", fr: "Pratique projet" },
  comfortable: { en: "Comfortable", fr: "À l'aise" }
};

const STATUS_LABELS = {
  completed: { en: "Completed", fr: "Terminé" },
  in_progress: { en: "In Progress", fr: "En cours" },
  planned: { en: "Planned", fr: "Planifié" },
  rebuilding: { en: "Rebuilding", fr: "Refonte" }
};
