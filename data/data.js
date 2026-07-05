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
    en: "I'm a 4th-year AI & Cybersecurity Engineering student building solid foundations across defensive security, IAM/GRC/audit and security-oriented AI projects.",
    fr: "Étudiante en 4e année d'ingénierie IA & Cybersécurité, je construis des bases solides en sécurité défensive, IAM/GRC/audit et projets IA orientés sécurité."
  },
  pfeObjective: {
    en: "Looking for a 2027 PFE internship in Cybersecurity — IAM, GRC/Audit, SOC or Security Engineering.",
    fr: "À la recherche d'un stage PFE 2027 en Cybersécurité — IAM, GRC/Audit, SOC ou Ingénierie Sécurité."
  },
  location: "Beni Mellal, Morocco",
  email: "khaoulaettijani19@gmail.com",
  github: "https://github.com/khaoulaettijani-iacs",
  linkedin: "https://www.linkedin.com/in/khaoula-ettijani-ai-cyber",
  cv_en: "cv-en.pdf",
  cv_fr: "cv-fr.pdf",

  about: {
    en: [
      "I'm a 4th-year AI & Cybersecurity Engineering student at ENSA Beni Mellal, currently building my technical foundations across offensive and defensive security.My orientation is IAM, GRC/Audit and Security Administration roles with SOC and security engineering as close domains. AI remain part of my profile as a support skills to build security-relevant tooling (detection models, log-report generation)."
    ],
    fr: [
      "Je suis étudiante en 4e année d'ingénierie IA & Cybersécurité à l'ENSA Beni Mellal, en train de construire mes fondations techniques en sécurité offensive et défensive. Mon orientation est pour les rôles IAM, GRC/Audit et l'administration de la sécurité avec le SOC et l'ingénierie sécurité comme domaines proches. L'IA reste présent dans mon profil comme une compétence que je l'utilise pour construire des outils liés à la sécurité (modèles de détection, génération de rapports).",
    ]
  },

  currentFocus: [
    { en: "Google Cybersecurity Professional Certificate", fr: "Google Cybersecurity Professional Certificate", status: "in_progress" },
    { en: "IAM / GRC / audit foundations", fr: "Fondations IAM / GRC / audit", status: "in_progress" },
    { en: "SOC & log analysis practice", fr: "Pratique SOC & analyse de logs", status: "in_progress" },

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
        { name: "Keycloak", level: "academic_practice" },
      ]
    },
    {
      category: { en: "SOC / Defensive Security", fr: "SOC / Sécurité Défensive" },
      items: [
        { name: "Log analysis", level: "project_practice" },
        { name: "Incident response basics", level: "learning" }
      ]
    },
    {
      category: { en: "Offensive Security Foundations", fr: "Fondations Sécurité Offensive" },
      items: [
        { name: "CTF problem-solving (crypto, web, forensics)", level: "project_practice" },
        { name: "Pentesting basics", level: "learning" }
      ]
    },
    {
      category: { en: "AI / ML", fr: "IA / ML" },
      items: [
        { name: "LLM fine-tuning / RAG basics", level: "project_practice" },
        { name: "Supervised / Unsupervised Learning", level: "project_practice" },
        { name: "ANN / CNN", level: "project_practice" },
      ]
    },
    {
      category: { en: "Software Engineering", fr: "Génie Logiciel" },
      items: [
        { name: "Python", level: "comfortable" },
        { name: "Flask", level: "project_practice" },
        { name: "Solidity / smart contracts", level: "academic_practice" }
      ]
    },
    {
      category: { en: "DevOps", fr: "DevOps" },
      items: [
        { name: "Git / GitHub workflows", level: "comfortable" },
        { name: "Docker", level: "learning" },
        { name: "CI/CD basics", level: "learning" }
      ]
    },
    {
      category: { en: "Tools", fr: "Outils" },
      items: [
        { name: "VMWare Workstation / VM labs", level: "project_practice" },
        { name: "VS Code", level: "comfortable" }
      ]
    }
  ],

  projects: [
    
    
    // {
      // id: "vera",
      // title: "Vera — Hybrid Cloud-Edge Chatbot",
      // status: "rebuilding",
      // category: "ai-security",
      // description: {
        // en: "A chatbot with a hybrid cloud-edge architecture, currently undergoing a security review pass on the split between edge and cloud components.",
        // fr: "Un chatbot à architecture hybride cloud-edge, actuellement en cours de revue de sécurité sur la répartition entre composants edge et cloud."
      // },
      // cyberAngle: { en: "Security review of the cloud-edge boundary.", fr: "Revue de sécurité de la frontière cloud-edge." },
      // aiAngle: { en: "Hybrid inference split between edge and cloud.", fr: "Inférence hybride répartie entre edge et cloud." },
      // iamAngle: null,
      // tools: ["Python", "Edge runtime", "Cloud API"],
      //links: { github: "#", caseStudy: null, demo: null }
    // },
  ],

  labs: [
    // { title: "Subnetting & basic routing lab", skillArea: "Networking", level: "Medium", tools: ["Packet Tracer"], reportLink: "#", githubLink: null, date: "[DATE]" },
  ],

  ctf: [
    { challenge: "First OnSite CTF — 3rd place", category: "Mixed", platform: "Onsite competition", difficulty: "Team", concept: { en: "Time-boxed team problem-solving across web, crypto and forensics categories.", fr: "Résolution de problèmes en équipe et en temps limité, catégories web, crypto et forensic." }, writeupLink: null },
    { challenge: "MACC 2026 ", category: "Mixed", platform: "MACC", difficulty: "Team", concept: { en: "Competitive CTF exposure across multiple security domains.", fr: "Exposition compétitive CTF sur plusieurs domaines de sécurité." }, writeupLink: null },
    // { challenge: "PicoCTF — General Skills track", category: "General Skills", platform: "PicoCTF", difficulty: "Easy", concept: { en: "Command-line and basic scripting fundamentals.", fr: "Fondamentaux de ligne de commande et scripting basique." }, writeupLink: "#" },
    // { challenge: "PicoCTF — Forensics intro", category: "Forensics", platform: "PicoCTF", difficulty: "Easy", concept: { en: "File metadata and basic artifact analysis.", fr: "Métadonnées de fichiers et analyse basique d'artefacts." }, writeupLink: "#" }
  ],

  certifications: {
    // completed: [],
    in_progress: [
      { name: "Google Cybersecurity Professional Certificate", provider: "Google / Coursera", eta: "[ETA]" }
    ],
    // planned: [
    //   { name: "GRC Mastery", provider: "GRC Mastery", eta: "Year 1" },
    //   { name: "ISO 27001 Lead Auditor", provider: "GRC Mastery", eta: "Year 1" },
    //   { name: "SAL1", provider: "TryHackMe", eta: "Year 1" },
    //   { name: "CompTIA Security+", provider: "CompTIA", eta: "Year 1" },
    //   { name: "Anthropic AI courses", provider: "Anthropic", eta: "Year 1" }
    //]
  },


  experience: [
    {
      role: { en: "AI Engineering Intern", fr: "Stagiaire Ingénierie IA" },
      org: "Training Edge Consulting",
      period: "July 2025 - August 2025",
      // status: "",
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
