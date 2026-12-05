/**
 * @typedef {object} Credential
 * @property {string} id Stable, URL-friendly identifier.
 * @property {"certificate" | "badge"} type
 * @property {string} title Official credential title.
 * @property {string} issuer
 * @property {string} kind
 * @property {string} topic
 * @property {string} [credentialId] Public ID printed on the credential or issuer verification code.
 * @property {string} [credentialIdLabel] Label to distinguish issuer verification codes.
 * @property {string} [expires] ISO expiration date when supplied by the issuer.
 * @property {string} [issuedLabel] Alternate date label when an event or completion date is supplied.
 * @property {string} [issued] ISO date at the precision supported by the evidence.
 * @property {string} [description]
 * @property {string[]} skills Skills documented by the credential or issuer.
 * @property {string} [verificationUrl] Public issuer verification page.
 * @property {string} [documentUrl] Published, shareable certificate or badge.
 * @property {string} [artwork] Issuer artwork with original aspect ratio and transparency.
 * @property {string} [image] Local thumbnail or badge artwork.
 */

/** @type {Credential[]} */
export const credentials = [
  {
    "id": "aws-cloud-practitioner-essentials",
    "type": "certificate",
    "kind": "Course completion",
    "title": "AWS Cloud Practitioner Essentials",
    "issuer": "AWS Training and Certification",
    "topic": "Cloud",
    "issued": "2026-11-01",
    "description": "AWS Training and Certification course completion.",
    "skills": [
      "AWS fundamentals",
      "Cloud computing"
    ],
    "image": "/credentials/aws-cloud-practitioner-essentials.webp",
    "documentUrl": "/credentials/aws-cloud-practitioner-essentials.webp"
  },
  {
    "id": "data-analytics-essentials",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Data Analytics Essentials",
    "issuer": "Cisco Networking Academy",
    "topic": "Data",
    "issued": "2026-10-28",
    "skills": [
      "Data analytics",
      "Data preparation",
      "SQL",
      "Excel",
      "Tableau"
    ],
    "image": "/credentials/data-analytics-essentials.webp",
    "documentUrl": "/credentials/data-analytics-essentials.webp"
  },
  {
    "id": "introduction-to-cybersecurity",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Introduction to Cybersecurity",
    "issuer": "Cisco Networking Academy",
    "topic": "Security",
    "issued": "2026-03-25",
    "skills": [
      "Cybersecurity fundamentals",
      "Online safety"
    ],
    "image": "/credentials/introduction-to-cybersecurity.webp",
    "documentUrl": "/credentials/introduction-to-cybersecurity.webp"
  },
  {
    "id": "claude-101-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Claude 101",
    "issuer": "Anthropic · Claude Academy",
    "topic": "AI",
    "issued": "2026-11-01",
    "skills": [
      "Claude",
      "Generative AI"
    ],
    "verificationUrl": "https://academy.claude.com/verify/f81c817accdc74b37df59ea2bb7e4010",
    "image": "/credentials/claude-101-badge.webp",
    "credentialId": "f81c817accdc74b37df59ea2bb7e4010",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "claude-101",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Claude 101",
    "issuer": "Anthropic · Claude Academy",
    "topic": "AI",
    "skills": [
      "Claude",
      "Generative AI"
    ],
    "image": "/credentials/claude-101.webp",
    "documentUrl": "/credentials/claude-101.webp"
  },
  {
    "id": "claude-code-101-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Claude Code 101",
    "issuer": "Anthropic · Claude Academy",
    "topic": "Engineering",
    "issued": "2026-11-01",
    "skills": [
      "Claude Code"
    ],
    "verificationUrl": "https://academy.claude.com/verify/b2cd49d3107c1784fda472bf66977e62",
    "image": "/credentials/claude-code-101-badge.webp",
    "credentialId": "b2cd49d3107c1784fda472bf66977e62",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "meta-data-analyst",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Meta Data Analyst",
    "issuer": "Meta · Coursera",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "Data analytics",
      "SQL",
      "Python",
      "Statistics",
      "Spreadsheets"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/FKJK5175RIZD",
    "image": "/credentials/meta-data-analyst.webp",
    "credentialId": "FKJK5175RIZD",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "adobe-marketing-specialist",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Adobe Marketing Specialist",
    "issuer": "Adobe · Coursera",
    "topic": "Design & Marketing",
    "issued": "2026-11-09",
    "skills": [
      "Digital marketing",
      "Content marketing",
      "Social media strategy",
      "Generative AI"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/SZA04QO972PJ",
    "image": "/credentials/adobe-marketing-specialist.webp",
    "credentialId": "SZA04QO972PJ",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "adobe-graphic-designer-design-that-demands-attention",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Adobe Graphic Designer: Design that Demands Attention",
    "issuer": "Adobe · Coursera",
    "topic": "Design & Marketing",
    "issued": "2026-11-10",
    "skills": [
      "Graphic design",
      "Image editing",
      "Document design",
      "Generative AI"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/XFJUNZSV5OFE",
    "image": "/credentials/adobe-graphic-designer-design-that-demands-attention.webp",
    "credentialId": "XFJUNZSV5OFE",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "google-ai",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Google AI",
    "issuer": "Google · Coursera",
    "topic": "AI",
    "issued": "2026-11-02",
    "skills": [
      "Generative AI",
      "AI-assisted research",
      "Data analysis",
      "AI app building"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/F29IBGW0BAFZ",
    "image": "/credentials/google-ai.webp",
    "credentialId": "F29IBGW0BAFZ",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "google-project-management",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Google Project Management",
    "issuer": "Google · Coursera",
    "topic": "Business",
    "issued": "2026-11-05",
    "skills": [
      "Project management",
      "Project planning",
      "Agile"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/K3U7FZ2TSMF3",
    "image": "/credentials/google-project-management.webp",
    "credentialId": "K3U7FZ2TSMF3",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "google-it-automation-with-python",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Google IT Automation with Python",
    "issuer": "Google · Coursera",
    "topic": "Engineering",
    "issued": "2026-11-07",
    "skills": [
      "Python",
      "Automation",
      "Git",
      "Debugging",
      "Configuration management"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/ODW77T3NJQ8G",
    "image": "/credentials/google-it-automation-with-python.webp",
    "credentialId": "ODW77T3NJQ8G",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "ibm-rag-and-agentic-ai",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "IBM RAG and Agentic AI",
    "issuer": "IBM · Coursera",
    "topic": "AI",
    "issued": "2026-10-24",
    "skills": [
      "Retrieval-augmented generation",
      "Vector search",
      "AI agents",
      "LangChain",
      "LangGraph"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/HAABRX6UIWJN",
    "image": "/credentials/ibm-rag-and-agentic-ai.webp",
    "credentialId": "HAABRX6UIWJN",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "microsoft-agentic-ai-business-solutions-architect-ab-100",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Microsoft Agentic AI Business Solutions Architect AB-100",
    "issuer": "Microsoft · Coursera",
    "topic": "AI",
    "issued": "2026-11-29",
    "description": "Coursera professional program covering AB-100 preparation.",
    "skills": [
      "AI agents",
      "Microsoft Foundry",
      "AI governance"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/ROY9QOBGOPHN",
    "image": "/credentials/microsoft-agentic-ai-business-solutions-architect-ab-100.webp",
    "credentialId": "ROY9QOBGOPHN",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "microsoft-ai-business-professional-ab-730",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Microsoft AI Business Professional AB-730",
    "issuer": "Microsoft · Coursera",
    "topic": "AI",
    "issued": "2026-11-29",
    "description": "Coursera professional program covering AB-730 preparation.",
    "skills": [
      "Microsoft Copilot",
      "Prompt engineering",
      "AI-assisted workflows"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/WC9P512HUK0D",
    "image": "/credentials/microsoft-ai-business-professional-ab-730.webp",
    "credentialId": "WC9P512HUK0D",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "microsoft-generative-ai-engineering",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Microsoft Generative AI Engineering",
    "issuer": "Microsoft · Coursera",
    "topic": "AI",
    "issued": "2026-11-01",
    "skills": [
      "Azure AI",
      "Generative AI",
      "Large language models",
      "MLOps",
      "Responsible AI"
    ],
    "verificationUrl": "https://coursera.org/verify/professional-cert/W61HFUZ5WJ5E",
    "image": "/credentials/microsoft-generative-ai-engineering.webp",
    "credentialId": "W61HFUZ5WJ5E",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "ai-agents-and-agentic-ai-in-python-powered-by-generative-ai",
    "type": "certificate",
    "kind": "Specialization",
    "title": "AI Agents and Agentic AI in Python: Powered by Generative AI",
    "issuer": "Vanderbilt University · Coursera",
    "topic": "AI",
    "issued": "2026-09-11",
    "skills": [
      "AI agents",
      "Python",
      "Prompt engineering"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/5G2UAHOY6XBI",
    "image": "/credentials/ai-agents-and-agentic-ai-in-python-powered-by-generative-ai.webp",
    "credentialId": "5G2UAHOY6XBI",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "ai-for-marketing",
    "type": "certificate",
    "kind": "Specialization",
    "title": "AI for Marketing",
    "issuer": "AI Business School · Coursera",
    "topic": "Design & Marketing",
    "issued": "2026-11-07",
    "skills": [
      "AI-assisted marketing",
      "Prompt engineering",
      "AI agents"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/JGUZ6ZJJ0NJK",
    "image": "/credentials/ai-for-marketing.webp",
    "credentialId": "JGUZ6ZJJ0NJK",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "artificial-intelligence-ethics",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Artificial Intelligence Ethics",
    "issuer": "University of Colorado Boulder · Coursera",
    "topic": "AI",
    "issued": "2026-10-11",
    "skills": [
      "AI ethics",
      "AI policy"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/MASUC9SZMULH",
    "image": "/credentials/artificial-intelligence-ethics.webp",
    "credentialId": "MASUC9SZMULH",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "aws-fundamentals",
    "type": "certificate",
    "kind": "Specialization",
    "title": "AWS Fundamentals",
    "issuer": "AWS · Coursera",
    "topic": "Cloud",
    "issued": "2026-09-22",
    "skills": [
      "AWS fundamentals",
      "Cloud architecture",
      "Cloud migration",
      "Cloud security"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/7J10O4N0MW2U",
    "image": "/credentials/aws-fundamentals.webp",
    "credentialId": "7J10O4N0MW2U",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "certified-cyber-secure-coder-exam-csc-210",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Certified Cyber Secure Coder (Exam CSC-210)",
    "issuer": "Logical Operations · Coursera",
    "topic": "Security",
    "issued": "2026-11-13",
    "description": "Coursera specialization covering CSC-210 preparation.",
    "skills": [
      "Secure software development",
      "Secure software testing"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/CZM1SSGHM2N7",
    "image": "/credentials/certified-cyber-secure-coder-exam-csc-210.webp",
    "credentialId": "CZM1SSGHM2N7",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "cybersec-first-responder-exam-cfr-410",
    "type": "certificate",
    "kind": "Specialization",
    "title": "CyberSec First Responder (Exam CFR-410)",
    "issuer": "Logical Operations · Coursera",
    "topic": "Security",
    "issued": "2026-11-18",
    "description": "Coursera specialization covering CFR-410 preparation.",
    "skills": [
      "Threat analysis",
      "Log analysis",
      "Incident response",
      "Digital forensics"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/AJ4SBF5EO9UN",
    "image": "/credentials/cybersec-first-responder-exam-cfr-410.webp",
    "credentialId": "AJ4SBF5EO9UN",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "generative-ai-for-mobile-app-developers",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Generative AI for Mobile App Developers",
    "issuer": "IBM and SkillUp · Coursera",
    "topic": "Engineering",
    "issued": "2026-09-14",
    "skills": [
      "Generative AI",
      "Prompt engineering",
      "Mobile app development"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/9HBNGINL0QP5",
    "image": "/credentials/generative-ai-for-mobile-app-developers.webp",
    "credentialId": "9HBNGINL0QP5",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "generative-ai-for-software-developers",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Generative AI for Software Developers",
    "issuer": "IBM · Coursera",
    "topic": "Engineering",
    "issued": "2026-09-14",
    "skills": [
      "Generative AI",
      "Prompt engineering",
      "AI-assisted software development"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/E4JT7IPG94KF",
    "image": "/credentials/generative-ai-for-software-developers.webp",
    "credentialId": "E4JT7IPG94KF",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "google-ai-essentials",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Google AI Essentials",
    "issuer": "Google · Coursera",
    "topic": "AI",
    "issued": "2026-11-05",
    "skills": [
      "Generative AI",
      "Prompt engineering",
      "Responsible AI"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/3MNRLRRKIOHB",
    "image": "/credentials/google-ai-essentials.webp",
    "credentialId": "3MNRLRRKIOHB",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "internet-of-things-iot-practitioner-exam-itp-110",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Internet of Things (IoT) Practitioner (Exam ITP-110)",
    "issuer": "Logical Operations · Coursera",
    "topic": "Engineering",
    "issued": "2026-09-11",
    "description": "Coursera specialization covering ITP-110 preparation.",
    "skills": [
      "Internet of Things",
      "IoT design",
      "IoT governance"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/63E7FJP2N6IS",
    "image": "/credentials/internet-of-things-iot-practitioner-exam-itp-110.webp",
    "credentialId": "63E7FJP2N6IS",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "learn-sql-basics-for-data-science",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Learn SQL Basics for Data Science",
    "issuer": "University of California, Davis · Coursera",
    "topic": "Data",
    "issued": "2026-11-10",
    "skills": [
      "SQL",
      "Data analysis",
      "Feature engineering"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/CL0CNNOX86VW",
    "image": "/credentials/learn-sql-basics-for-data-science.webp",
    "credentialId": "CL0CNNOX86VW",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "natural-language-processing",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Natural Language Processing",
    "issuer": "DeepLearning.AI · Coursera",
    "topic": "AI",
    "issued": "2026-11-23",
    "skills": [
      "Natural language processing",
      "Sequence models",
      "Attention models"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/Y0NTWF11Q3KE",
    "image": "/credentials/natural-language-processing.webp",
    "credentialId": "Y0NTWF11Q3KE",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "prompt-engineering",
    "type": "certificate",
    "kind": "Specialization",
    "title": "Prompt Engineering",
    "issuer": "Vanderbilt University · Coursera",
    "topic": "AI",
    "issued": "2026-02-10",
    "skills": [
      "Prompt engineering",
      "ChatGPT",
      "Responsible AI"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/LMNCIXLA5TV1",
    "image": "/credentials/prompt-engineering.webp",
    "credentialId": "LMNCIXLA5TV1",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "the-complete-quantum-computing-course-for-beginners",
    "type": "certificate",
    "kind": "Specialization",
    "title": "The Complete Quantum Computing Course for Beginners",
    "issuer": "Coursera",
    "topic": "Engineering",
    "issued": "2026-11-13",
    "skills": [
      "Quantum computing",
      "Qiskit",
      "Quantum algorithms"
    ],
    "verificationUrl": "https://coursera.org/verify/specialization/0WGKSCHPV92C",
    "image": "/credentials/the-complete-quantum-computing-course-for-beginners.webp",
    "credentialId": "0WGKSCHPV92C",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "advanced-schema-patterns-and-anti-patterns",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Advanced Schema Patterns and Anti-patterns",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "MongoDB",
      "Schema design"
    ],
    "image": "/credentials/advanced-schema-patterns-and-anti-patterns.webp",
    "documentUrl": "/credentials/advanced-schema-patterns-and-anti-patterns.webp"
  },
  {
    "id": "ai-and-innovation-how-mongodb-enables-a-resilient-ai-strategy-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
    "issuer": "MongoDB",
    "topic": "AI",
    "issued": "2026-09-22",
    "skills": [
      "AI strategy",
      "MongoDB"
    ],
    "verificationUrl": "https://www.credly.com/go/F8Ekc0yI",
    "image": "/credentials/ai-and-innovation-how-mongodb-enables-a-resilient-ai-strategy-badge.webp",
    "credentialId": "F8Ekc0yI",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/ai-and-innovation-how-mongodb-enables-a-resilient-ai-strategy-badge-artwork.webp"
  },
  {
    "id": "craft-precise-prompts-for-ai-models-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Craft Precise Prompts for AI Models",
    "issuer": "IBM SkillsBuild",
    "topic": "AI",
    "issued": "2026-10-24",
    "skills": [
      "Prompt engineering"
    ],
    "verificationUrl": "https://www.credly.com/go/LVgQiYx5",
    "image": "/credentials/craft-precise-prompts-for-ai-models-badge.webp",
    "credentialId": "LVgQiYx5",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/craft-precise-prompts-for-ai-models-badge-artwork.webp"
  },
  {
    "id": "getting-started-with-generative-ai-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Getting Started with Generative AI",
    "issuer": "IBM SkillsBuild",
    "topic": "AI",
    "issued": "2026-09-02",
    "skills": [
      "Generative AI"
    ],
    "verificationUrl": "https://www.credly.com/go/1j0dyiK3",
    "image": "/credentials/getting-started-with-generative-ai-badge.webp",
    "credentialId": "1j0dyiK3",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/getting-started-with-generative-ai-badge-artwork.webp"
  },
  {
    "id": "mongodb-overview-core-concepts-and-architecture-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "MongoDB Overview: Core Concepts and Architecture",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "MongoDB",
      "Document databases"
    ],
    "verificationUrl": "https://www.credly.com/badges/3523bbd0-7ef4-4bcb-ba27-a3819be30c07",
    "image": "/credentials/mongodb-overview-core-concepts-and-architecture-badge.webp",
    "credentialId": "3523bbd0-7ef4-4bcb-ba27-a3819be30c07",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/mongodb-overview-core-concepts-and-architecture-badge-artwork.webp"
  },
  {
    "id": "building-rag-apps-using-mongodb-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Building RAG Apps Using MongoDB",
    "issuer": "MongoDB",
    "topic": "AI",
    "issued": "2026-08-25",
    "skills": [
      "Retrieval-augmented generation",
      "MongoDB"
    ],
    "verificationUrl": "https://www.credly.com/badges/66bbcce2-c3a1-4f83-8d12-3f7e7e8752ea",
    "image": "/credentials/building-rag-apps-using-mongodb-badge.webp",
    "credentialId": "66bbcce2-c3a1-4f83-8d12-3f7e7e8752ea",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/building-rag-apps-using-mongodb-badge-artwork.webp"
  },
  {
    "id": "databricks-accredited-ai-agent-fundamentals",
    "type": "certificate",
    "kind": "Academy accreditation",
    "title": "Databricks Accredited AI Agent Fundamentals",
    "issuer": "Databricks Academy",
    "topic": "AI",
    "issued": "2026-08-29",
    "skills": [
      "AI agents",
      "Databricks"
    ],
    "image": "/credentials/databricks-accredited-ai-agent-fundamentals.webp",
    "documentUrl": "/credentials/databricks-accredited-ai-agent-fundamentals.webp"
  },
  {
    "id": "databricks-accredited-generative-ai-fundamentals",
    "type": "certificate",
    "kind": "Academy accreditation",
    "title": "Databricks Accredited Generative AI Fundamentals",
    "issuer": "Databricks Academy",
    "topic": "AI",
    "issued": "2026-08-29",
    "skills": [
      "Generative AI",
      "Databricks"
    ],
    "image": "/credentials/databricks-accredited-generative-ai-fundamentals.webp",
    "documentUrl": "/credentials/databricks-accredited-generative-ai-fundamentals.webp"
  },
  {
    "id": "databricks-fundamentals-accreditation",
    "type": "certificate",
    "kind": "Academy accreditation",
    "title": "Databricks Fundamentals Accreditation",
    "issuer": "Databricks Academy",
    "topic": "Data",
    "issued": "2026-08-29",
    "skills": [
      "Databricks"
    ],
    "image": "/credentials/databricks-fundamentals-accreditation.webp",
    "documentUrl": "/credentials/databricks-fundamentals-accreditation.webp"
  },
  {
    "id": "from-relational-model-sql-to-mongodbs-document-model-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "From Relational Model (SQL) to MongoDB’s Document Model",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "SQL",
      "Document modeling",
      "MongoDB"
    ],
    "verificationUrl": "https://www.credly.com/badges/706b37b4-fb39-4341-ab60-ade18f38c198",
    "image": "/credentials/from-relational-model-sql-to-mongodbs-document-model-badge.webp",
    "credentialId": "706b37b4-fb39-4341-ab60-ade18f38c198",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/from-relational-model-sql-to-mongodbs-document-model-badge-artwork.webp"
  },
  {
    "id": "knowledge-check-get-started-with-databricks-for-data-engineering",
    "type": "certificate",
    "kind": "Knowledge check",
    "title": "Knowledge Check: Get Started with Databricks for Data Engineering",
    "issuer": "Databricks Academy",
    "topic": "Data",
    "issued": "2026-08-29",
    "skills": [
      "Data engineering",
      "Databricks"
    ],
    "image": "/credentials/knowledge-check-get-started-with-databricks-for-data-engineering.webp",
    "documentUrl": "/credentials/knowledge-check-get-started-with-databricks-for-data-engineering.webp"
  },
  {
    "id": "crud-operations-in-mongodb-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "CRUD Operations in MongoDB",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-26",
    "skills": [
      "MongoDB",
      "CRUD operations"
    ],
    "verificationUrl": "https://www.credly.com/badges/34e52d8e-68dc-426b-a7c0-fe3a27bcbccb",
    "image": "/credentials/crud-operations-in-mongodb-badge.webp",
    "credentialId": "34e52d8e-68dc-426b-a7c0-fe3a27bcbccb",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/crud-operations-in-mongodb-badge-artwork.webp"
  },
  {
    "id": "building-ai-powered-search-with-mongodb-vector-search-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Building AI-Powered Search with MongoDB Vector Search",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-26",
    "skills": [
      "MongoDB",
      "Vector search"
    ],
    "verificationUrl": "https://www.credly.com/badges/37fd1c01-32f9-4149-be47-86d6abef2387",
    "image": "/credentials/building-ai-powered-search-with-mongodb-vector-search-badge.webp",
    "credentialId": "37fd1c01-32f9-4149-be47-86d6abef2387",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/building-ai-powered-search-with-mongodb-vector-search-badge-artwork.webp"
  },
  {
    "id": "mongodb-schema-design-patterns-and-anti-patterns-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "MongoDB Schema Design Patterns and Anti-patterns",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "MongoDB",
      "Schema design"
    ],
    "verificationUrl": "https://www.credly.com/badges/2216d1a2-09cd-4cbf-a56a-c0033d65d230",
    "image": "/credentials/mongodb-schema-design-patterns-and-anti-patterns-badge.webp",
    "credentialId": "2216d1a2-09cd-4cbf-a56a-c0033d65d230",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/mongodb-schema-design-patterns-and-anti-patterns-badge-artwork.webp"
  },
  {
    "id": "mongodb-indexing-design-fundamentals-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "MongoDB Indexing Design Fundamentals",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "MongoDB",
      "Database indexing"
    ],
    "verificationUrl": "https://www.credly.com/badges/4c294674-c9af-402a-9218-6aa6dcd71d3b",
    "image": "/credentials/mongodb-indexing-design-fundamentals-badge.webp",
    "credentialId": "4c294674-c9af-402a-9218-6aa6dcd71d3b",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/mongodb-indexing-design-fundamentals-badge-artwork.webp"
  },
  {
    "id": "code-a-joke-telling-talkbot",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Code a Joke-Telling Talkbot",
    "issuer": "Google Applied Digital Skills",
    "topic": "Engineering",
    "issued": "2025-02-16",
    "skills": [
      "Chatbot development"
    ],
    "image": "/credentials/code-a-joke-telling-talkbot.webp",
    "documentUrl": "/credentials/code-a-joke-telling-talkbot.webp"
  },
  {
    "id": "discover-ai-in-daily-life",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Discover AI in Daily Life",
    "issuer": "Google Applied Digital Skills",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "AI literacy"
    ],
    "image": "/credentials/discover-ai-in-daily-life.webp",
    "documentUrl": "/credentials/discover-ai-in-daily-life.webp"
  },
  {
    "id": "explore-a-topic-generative-ai",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Explore a Topic: Generative AI",
    "issuer": "Google Applied Digital Skills",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "Generative AI"
    ],
    "image": "/credentials/explore-a-topic-generative-ai.webp",
    "documentUrl": "/credentials/explore-a-topic-generative-ai.webp"
  },
  {
    "id": "google-ai-essentials-v1-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Google AI Essentials V1",
    "issuer": "Google · Coursera",
    "topic": "AI",
    "issued": "2026-11-09",
    "skills": [
      "Generative AI",
      "Prompt engineering",
      "Responsible AI"
    ],
    "verificationUrl": "https://www.credly.com/go/uv1biybG",
    "image": "/credentials/google-ai-essentials-v1-badge.webp",
    "credentialId": "uv1biybG",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/google-ai-essentials-v1-badge-artwork.webp"
  },
  {
    "id": "google-ai-for-research-and-insights-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Google AI for Research and Insights",
    "issuer": "Google · Coursera",
    "topic": "AI",
    "issued": "2026-11-02",
    "skills": [
      "AI-assisted research"
    ],
    "verificationUrl": "https://www.credly.com/go/TC2IyH93",
    "image": "/credentials/google-ai-for-research-and-insights-badge.webp",
    "credentialId": "TC2IyH93",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/google-ai-for-research-and-insights-badge-artwork.webp"
  },
  {
    "id": "google-it-automation-with-python-professional-certificate-v1-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Google IT Automation with Python Professional Certificate (v1)",
    "issuer": "Google · Coursera",
    "topic": "Engineering",
    "issued": "2026-11-09",
    "skills": [
      "Python",
      "Automation",
      "Git"
    ],
    "verificationUrl": "https://www.credly.com/go/MK47ORCa",
    "image": "/credentials/google-it-automation-with-python-professional-certificate-v1-badge.webp",
    "credentialId": "MK47ORCa",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/google-it-automation-with-python-professional-certificate-v1-badge-artwork.webp"
  },
  {
    "id": "google-project-management-professional-certificate-v3-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Google Project Management Professional Certificate (v3)",
    "issuer": "Google · Coursera",
    "topic": "Business",
    "issued": "2026-11-09",
    "skills": [
      "Project management",
      "Project planning",
      "Agile"
    ],
    "verificationUrl": "https://www.credly.com/go/wcRUlH53",
    "image": "/credentials/google-project-management-professional-certificate-v3-badge.webp",
    "credentialId": "wcRUlH53",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/google-project-management-professional-certificate-v3-badge-artwork.webp"
  },
  {
    "id": "business-email",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Business Email",
    "issuer": "HP LIFE",
    "topic": "Business",
    "issued": "2025-03-25",
    "skills": [
      "Business writing",
      "Email communication"
    ],
    "image": "/credentials/business-email.webp",
    "documentUrl": "/credentials/business-email.webp",
    "credentialId": "a2f8c86f-ab87-41db-accf-558995015bed"
  },
  {
    "id": "cash-flow",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Cash Flow",
    "issuer": "HP LIFE",
    "topic": "Business",
    "issued": "2026-08-26",
    "skills": [
      "Cash flow management",
      "Financial statements"
    ],
    "verificationUrl": "https://www.life-global.org/certificate/69773482-e650-4ab7-a9e1-c929c83b43ea",
    "image": "/credentials/cash-flow.webp",
    "credentialId": "69773482-e650-4ab7-a9e1-c929c83b43ea"
  },
  {
    "id": "basics-of-finance",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Basics of Finance",
    "issuer": "HP LIFE",
    "topic": "Business",
    "issued": "2026-08-26",
    "skills": [
      "Break-even analysis",
      "Spreadsheets",
      "Expense classification"
    ],
    "verificationUrl": "https://www.life-global.org/certificate/fe313e3f-f82d-47e7-9dfe-d97b6e56d147",
    "image": "/credentials/basics-of-finance.webp",
    "credentialId": "fe313e3f-f82d-47e7-9dfe-d97b6e56d147"
  },
  {
    "id": "critical-thinking-in-the-ai-era",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Critical Thinking in the AI Era",
    "issuer": "HP LIFE",
    "topic": "Business",
    "issued": "2026-08-26",
    "skills": [
      "Critical thinking",
      "Fact-checking",
      "Bias awareness"
    ],
    "verificationUrl": "https://www.life-global.org/certificate/e92cb0f4-3852-4d4b-a773-e4474d3f154c",
    "image": "/credentials/critical-thinking-in-the-ai-era.webp",
    "credentialId": "e92cb0f4-3852-4d4b-a773-e4474d3f154c"
  },
  {
    "id": "data-science-analytics",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Data Science & Analytics",
    "issuer": "HP LIFE",
    "topic": "Data",
    "issued": "2026-08-26",
    "skills": [
      "Data science fundamentals",
      "Data analytics"
    ],
    "verificationUrl": "https://www.life-global.org/certificate/6132a3ed-2484-4625-8fea-bc49781b7a2e",
    "image": "/credentials/data-science-analytics.webp",
    "credentialId": "6132a3ed-2484-4625-8fea-bc49781b7a2e"
  },
  {
    "id": "generative-ai-essentials-using-llms-to-work-with-data-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Generative AI Essentials: Using LLMs to Work with Data",
    "issuer": "IBM SkillsBuild",
    "topic": "AI",
    "issued": "2026-11-11",
    "skills": [
      "Large language models",
      "Data analysis"
    ],
    "verificationUrl": "https://www.credly.com/go/LDOKaljp",
    "image": "/credentials/generative-ai-essentials-using-llms-to-work-with-data-badge.webp",
    "credentialId": "LDOKaljp",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/generative-ai-essentials-using-llms-to-work-with-data-badge-artwork.webp"
  },
  {
    "id": "build-your-own-chatbot",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Build Your Own Chatbot",
    "issuer": "Chandigarh University · IBM Skills Network",
    "topic": "AI",
    "issued": "2026-11-04",
    "skills": [
      "Chatbot development"
    ],
    "verificationUrl": "https://courses.cu.skillsnetwork.site/certificates/ea1c2c44e00d416ba6039d4545a92426",
    "image": "/credentials/build-your-own-chatbot.webp",
    "credentialId": "ea1c2c44e00d416ba6039d4545a92426",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "rdbms",
    "type": "certificate",
    "kind": "Course completion",
    "title": "RDBMS",
    "issuer": "Chandigarh University · IBM Skills Network",
    "topic": "Data",
    "issued": "2026-04-23",
    "skills": [
      "Relational databases"
    ],
    "verificationUrl": "https://courses.cu.skillsnetwork.site/certificates/8a6589ac48bb474c8c1acca896b19176",
    "image": "/credentials/rdbms.webp",
    "credentialId": "8a6589ac48bb474c8c1acca896b19176",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "data-visualization-with-python-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Data Visualization with Python",
    "issuer": "IBM · Coursera",
    "topic": "Data",
    "issued": "2026-08-11",
    "skills": [
      "Python",
      "Data visualization"
    ],
    "verificationUrl": "https://www.credly.com/badges/97ca8cfb-d555-4c35-b30e-d22a390ddefe",
    "image": "/credentials/data-visualization-with-python-badge.webp",
    "credentialId": "97ca8cfb-d555-4c35-b30e-d22a390ddefe",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/data-visualization-with-python-badge-artwork.webp"
  },
  {
    "id": "predictive-analytics-using-ibm-spss-modeler-foundations-course",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Predictive Analytics using IBM SPSS Modeler – Foundations Course",
    "issuer": "Chandigarh University · IBM Skills Network",
    "topic": "Data",
    "issued": "2026-11-03",
    "skills": [
      "Predictive analytics",
      "IBM SPSS Modeler"
    ],
    "verificationUrl": "https://courses.cu.skillsnetwork.site/certificates/219014ac2bf44629939f6b9f498052f6",
    "image": "/credentials/predictive-analytics-using-ibm-spss-modeler-foundations-course.webp",
    "credentialId": "219014ac2bf44629939f6b9f498052f6",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "design-thinking",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Design Thinking",
    "issuer": "Chandigarh University · IBM Skills Network",
    "topic": "Design & Marketing",
    "issued": "2026-09-02",
    "skills": [
      "Design thinking"
    ],
    "verificationUrl": "https://courses.cu.skillsnetwork.site/certificates/f59f95dff3d8425d8556478c50bff46e",
    "image": "/credentials/design-thinking.webp",
    "credentialId": "f59f95dff3d8425d8556478c50bff46e",
    "credentialIdLabel": "Verification ID"
  },
  {
    "id": "devops-essentials-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "DevOps Essentials",
    "issuer": "IBM · Coursera",
    "topic": "Engineering",
    "issued": "2026-11-11",
    "skills": [
      "DevOps"
    ],
    "verificationUrl": "https://www.credly.com/badges/ad32c624-61e8-4a6d-a906-82cdff5319e7",
    "image": "/credentials/devops-essentials-badge.webp",
    "credentialId": "ad32c624-61e8-4a6d-a906-82cdff5319e7",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/devops-essentials-badge-artwork.webp"
  },
  {
    "id": "git-and-github-essentials-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Git and GitHub Essentials",
    "issuer": "IBM · Coursera",
    "topic": "Engineering",
    "issued": "2026-11-11",
    "skills": [
      "Git",
      "GitHub"
    ],
    "verificationUrl": "https://www.credly.com/badges/89ec1d33-fac4-40bb-9ac0-6e1c79b83fe1",
    "image": "/credentials/git-and-github-essentials-badge.webp",
    "credentialId": "89ec1d33-fac4-40bb-9ac0-6e1c79b83fe1",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/git-and-github-essentials-badge-artwork.webp"
  },
  {
    "id": "star-performer-aicte-oasis-infobyte-internship",
    "type": "certificate",
    "kind": "Recognition award",
    "title": "Star Performer – AICTE Oasis Infobyte Internship",
    "issuer": "Oasis Infobyte",
    "topic": "Engineering",
    "issued": "2026-10-15",
    "skills": [],
    "image": "/credentials/star-performer-aicte-oasis-infobyte-internship.webp"
  },
  {
    "id": "software-engineering-essentials-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Software Engineering Essentials",
    "issuer": "IBM · Coursera",
    "topic": "Engineering",
    "issued": "2026-11-11",
    "skills": [
      "Software engineering"
    ],
    "verificationUrl": "https://www.credly.com/badges/448d4d65-5835-43bd-a765-192fed8081ae",
    "image": "/credentials/software-engineering-essentials-badge.webp",
    "credentialId": "448d4d65-5835-43bd-a765-192fed8081ae",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/software-engineering-essentials-badge-artwork.webp"
  },
  {
    "id": "web-development-and-designing-internship",
    "type": "certificate",
    "kind": "Internship completion",
    "title": "Web Development and Designing Internship",
    "issuer": "Oasis Infobyte",
    "topic": "Engineering",
    "issued": "2026-10-15",
    "description": "Completion certificate for a one-month web development and designing internship.",
    "skills": [
      "Web development",
      "Web design"
    ],
    "image": "/credentials/web-development-and-designing-internship.webp"
  },
  {
    "id": "introduction-to-agile-development-and-scrum-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Introduction to Agile Development and Scrum",
    "issuer": "IBM · Coursera",
    "topic": "Business",
    "issued": "2026-11-11",
    "skills": [
      "Agile",
      "Scrum"
    ],
    "verificationUrl": "https://www.credly.com/badges/16c614af-2cc4-4b65-8cb7-4aa916a51880",
    "image": "/credentials/introduction-to-agile-development-and-scrum-badge.webp",
    "credentialId": "16c614af-2cc4-4b65-8cb7-4aa916a51880",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/introduction-to-agile-development-and-scrum-badge-artwork.webp"
  },
  {
    "id": "introduction-to-cloud-computing-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Introduction to Cloud Computing",
    "issuer": "IBM · Coursera",
    "topic": "Cloud",
    "issued": "2026-11-11",
    "skills": [
      "Cloud computing"
    ],
    "verificationUrl": "https://www.credly.com/badges/cf5ddc8e-92e9-4f4d-951f-f62679633428",
    "image": "/credentials/introduction-to-cloud-computing-badge.webp",
    "credentialId": "cf5ddc8e-92e9-4f4d-951f-f62679633428",
    "credentialIdLabel": "Verification ID",
    "artwork": "/credentials/introduction-to-cloud-computing-badge-artwork.webp"
  },
  {
    "id": "java-fundamentals",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Java Fundamentals",
    "issuer": "Chandigarh University · IBM Skills Network",
    "topic": "Engineering",
    "skills": [
      "Java"
    ],
    "image": "/credentials/java-fundamentals.webp",
    "documentUrl": "/credentials/java-fundamentals.webp"
  },
  {
    "id": "become-a-full-stack-web-developer",
    "type": "certificate",
    "kind": "Learning path",
    "title": "Become a Full-Stack Web Developer",
    "issuer": "LinkedIn Learning",
    "topic": "Engineering",
    "issued": "2026-11-01",
    "skills": [
      "Web development",
      "Full-stack development"
    ],
    "image": "/credentials/become-a-full-stack-web-developer.webp",
    "documentUrl": "/credentials/become-a-full-stack-web-developer.webp",
    "credentialId": "f2d5213c3cd00c3f61b190f99a7255150f32522d95a4d454894f4b7183affeb4"
  },
  {
    "id": "career-essentials-in-generative-ai",
    "type": "certificate",
    "kind": "Learning path",
    "title": "Career Essentials in Generative AI",
    "issuer": "Microsoft and LinkedIn Learning",
    "topic": "AI",
    "issued": "2026-11-24",
    "skills": [
      "Microsoft Copilot",
      "Generative AI",
      "Responsible AI"
    ],
    "image": "/credentials/career-essentials-in-generative-ai.webp",
    "documentUrl": "/credentials/career-essentials-in-generative-ai.webp",
    "credentialId": "21de7cde7672e29da14a9985858e956dff4d3f8eb9c56111017e2db20e46becc"
  },
  {
    "id": "getting-started-with-ai-and-machine-learning",
    "type": "certificate",
    "kind": "Learning path",
    "title": "Getting Started with AI and Machine Learning",
    "issuer": "LinkedIn Learning",
    "topic": "AI",
    "issued": "2026-11-02",
    "skills": [
      "Reinforcement learning",
      "Neural networks",
      "Machine learning"
    ],
    "image": "/credentials/getting-started-with-ai-and-machine-learning.webp",
    "documentUrl": "/credentials/getting-started-with-ai-and-machine-learning.webp",
    "credentialId": "341d09e0c90d681e917854dfe23b830a88e17ea8a1f8b0e3283f0b73d48c3061"
  },
  {
    "id": "microsoft-copilot-for-productivity",
    "type": "certificate",
    "kind": "Learning path",
    "title": "Microsoft Copilot for Productivity",
    "issuer": "Microsoft and LinkedIn Learning",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "Microsoft 365",
      "AI for business",
      "Microsoft Copilot"
    ],
    "image": "/credentials/microsoft-copilot-for-productivity.webp",
    "documentUrl": "/credentials/microsoft-copilot-for-productivity.webp",
    "credentialId": "0006d7ccac8049cf722835e1918c6b3f435f06590dfadbb2881afb12d6492efd"
  },
  {
    "id": "microsoft-security-essentials",
    "type": "certificate",
    "kind": "Professional certificate",
    "title": "Microsoft Security Essentials",
    "issuer": "Microsoft and LinkedIn Learning",
    "topic": "Security",
    "issued": "2026-02-10",
    "skills": [
      "Microsoft Security",
      "Governance risk and compliance",
      "Cloud security"
    ],
    "image": "/credentials/microsoft-security-essentials.webp",
    "documentUrl": "/credentials/microsoft-security-essentials.webp",
    "credentialId": "dc262eb71636e5a0c3966ed6e50ed5aecf5403a5b97d6eb1082e4917cb83199b"
  },
  {
    "id": "ai-skills-passport-hindi",
    "type": "certificate",
    "kind": "Course completion",
    "title": "AI Skills Passport (Hindi)",
    "issuer": "EY and Microsoft",
    "topic": "AI",
    "issued": "2026-10-28",
    "skills": [
      "AI literacy"
    ],
    "image": "/credentials/ai-skills-passport-hindi.webp",
    "documentUrl": "/credentials/ai-skills-passport-hindi.webp"
  },
  {
    "id": "describe-azure-compute-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe Azure compute services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure compute"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/3zdf4g5h?tab=tab-modules",
    "image": "/credentials/describe-azure-compute-services-achievement.webp"
  },
  {
    "id": "build-a-reflective-ai-practice-over-time-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Build a reflective AI practice over time",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2026-08-26",
    "skills": [
      "Reflective AI practice"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/fel7bpvx?tab=tab-modules",
    "image": "/credentials/build-a-reflective-ai-practice-over-time-achievement.webp"
  },
  {
    "id": "describe-azure-identity-access-and-security-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe Azure identity, access, and security",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure identity",
      "Cloud security"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/qlnb89ce?tab=tab-modules",
    "image": "/credentials/describe-azure-identity-access-and-security-achievement.webp",
    "artwork": "/credentials/describe-azure-identity-access-and-security-achievement-artwork.webp"
  },
  {
    "id": "describe-azure-networking-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe Azure networking services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure networking"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/p6xjnjp4?tab=tab-modules",
    "image": "/credentials/describe-azure-networking-services-achievement.webp"
  },
  {
    "id": "describe-azure-storage-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe Azure storage services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure storage"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/k9rsx6yb?tab=tab-modules",
    "image": "/credentials/describe-azure-storage-services-achievement.webp",
    "artwork": "/credentials/describe-azure-storage-services-achievement-artwork.webp"
  },
  {
    "id": "describe-cloud-computing-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe cloud computing",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-03-25",
    "skills": [
      "Cloud computing"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/vtrg8b9m",
    "image": "/credentials/describe-cloud-computing-achievement.webp",
    "artwork": "/credentials/describe-cloud-computing-achievement-artwork.webp"
  },
  {
    "id": "describe-cost-management-in-azure-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe cost management in Azure",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Cloud cost management"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/9akwpk2u?tab=tab-modules",
    "image": "/credentials/describe-cost-management-in-azure-achievement.webp",
    "artwork": "/credentials/describe-cost-management-in-azure-achievement-artwork.webp"
  },
  {
    "id": "describe-cloud-service-types-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe cloud service types",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Cloud service models"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/vs84ugxm?tab=tab-modules",
    "image": "/credentials/describe-cloud-service-types-achievement.webp",
    "artwork": "/credentials/describe-cloud-service-types-achievement-artwork.webp"
  },
  {
    "id": "create-a-photo-planet-effect-workshop",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Create a Photo Planet Effect Workshop",
    "issuer": "MindLuster",
    "topic": "Design & Marketing",
    "issued": "2023-12-01",
    "skills": [
      "Photo editing"
    ],
    "image": "/credentials/create-a-photo-planet-effect-workshop.webp",
    "documentUrl": "/credentials/create-a-photo-planet-effect-workshop.webp",
    "credentialId": "14148184374"
  },
  {
    "id": "artboard-studio-basics",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Artboard Studio Basics",
    "issuer": "MindLuster",
    "topic": "Design & Marketing",
    "issued": "2023-12-01",
    "skills": [
      "Artboard Studio"
    ],
    "image": "/credentials/artboard-studio-basics.webp",
    "documentUrl": "/credentials/artboard-studio-basics.webp",
    "credentialId": "1414818758"
  },
  {
    "id": "describe-features-and-tools-for-managing-and-deploying-azure-resources-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe features and tools for managing and deploying Azure resources",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure resource management",
      "Azure deployment"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/2thpu7tv?tab=tab-modules",
    "image": "/credentials/describe-features-and-tools-for-managing-and-deploying-azure-resources-achievement.webp",
    "artwork": "/credentials/describe-features-and-tools-for-managing-and-deploying-azure-resources-achievement-artwork.webp"
  },
  {
    "id": "describe-monitoring-tools-in-azure-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe monitoring tools in Azure",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure monitoring"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/jhzg75qt?tab=tab-modules",
    "image": "/credentials/describe-monitoring-tools-in-azure-achievement.webp",
    "artwork": "/credentials/describe-monitoring-tools-in-azure-achievement-artwork.webp"
  },
  {
    "id": "describe-features-and-tools-in-azure-for-governance-and-compliance-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe features and tools in Azure for governance and compliance",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Cloud governance",
      "Compliance"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/fel7sutx?tab=tab-modules",
    "image": "/credentials/describe-features-and-tools-in-azure-for-governance-and-compliance-achievement.webp",
    "artwork": "/credentials/describe-features-and-tools-in-azure-for-governance-and-compliance-achievement-artwork.webp"
  },
  {
    "id": "data-transfer-instructions",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Data Transfer Instructions",
    "issuer": "MindLuster",
    "topic": "Engineering",
    "issued": "2023-12-05",
    "skills": [
      "Data transfer instructions"
    ],
    "image": "/credentials/data-transfer-instructions.webp",
    "documentUrl": "/credentials/data-transfer-instructions.webp",
    "credentialId": "14148182191"
  },
  {
    "id": "dma-techniques",
    "type": "certificate",
    "kind": "Course completion",
    "title": "DMA Techniques",
    "issuer": "MindLuster",
    "topic": "Engineering",
    "issued": "2023-11-30",
    "skills": [
      "Direct memory access"
    ],
    "image": "/credentials/dma-techniques.webp",
    "documentUrl": "/credentials/dma-techniques.webp",
    "credentialId": "14148183586"
  },
  {
    "id": "describe-the-benefits-of-using-cloud-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe the benefits of using cloud services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Cloud computing"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/2thp9tfv?tab=tab-modules",
    "image": "/credentials/describe-the-benefits-of-using-cloud-services-achievement.webp",
    "artwork": "/credentials/describe-the-benefits-of-using-cloud-services-achievement-artwork.webp"
  },
  {
    "id": "elevate-educator-explorer-ai-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Elevate Educator – Explorer (AI)",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2026-08-26",
    "skills": [
      "AI in education"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/jhzgf8ct?tab=tab-modules",
    "image": "/credentials/elevate-educator-explorer-ai-achievement.webp"
  },
  {
    "id": "describe-the-core-architectural-components-of-azure-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Describe the core architectural components of Azure",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure architecture"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/8vtyb8nw?tab=tab-modules",
    "image": "/credentials/describe-the-core-architectural-components-of-azure-achievement.webp",
    "artwork": "/credentials/describe-the-core-architectural-components-of-azure-achievement-artwork.webp"
  },
  {
    "id": "hand",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Hand",
    "issuer": "MindLuster",
    "topic": "Other learning",
    "issued": "2023-12-02",
    "skills": [],
    "image": "/credentials/hand.webp",
    "documentUrl": "/credentials/hand.webp",
    "credentialId": "14148182683"
  },
  {
    "id": "generative-ai-tutorial-for-beginners",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Generative AI Tutorial for Beginners",
    "issuer": "MindLuster",
    "topic": "AI",
    "issued": "2024-09-19",
    "skills": [
      "Generative AI"
    ],
    "image": "/credentials/generative-ai-tutorial-for-beginners.webp",
    "documentUrl": "/credentials/generative-ai-tutorial-for-beginners.webp",
    "credentialId": "c7ab68eb"
  },
  {
    "id": "fundamental-ai-concepts-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Fundamental AI Concepts",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "AI literacy"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/kgv45q5b",
    "image": "/credentials/fundamental-ai-concepts-achievement.webp",
    "artwork": "/credentials/fundamental-ai-concepts-achievement-artwork.webp"
  },
  {
    "id": "fundamentals-of-azure-ai-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Fundamentals of Azure AI services",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "Azure AI"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/p5ze5cd4",
    "image": "/credentials/fundamentals-of-azure-ai-services-achievement.webp",
    "artwork": "/credentials/fundamentals-of-azure-ai-services-achievement-artwork.webp"
  },
  {
    "id": "fighting-breast-cancer-with-food",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Fighting breast cancer with food",
    "issuer": "MindLuster",
    "topic": "Other learning",
    "issued": "2024-09-19",
    "skills": [],
    "image": "/credentials/fighting-breast-cancer-with-food.webp",
    "documentUrl": "/credentials/fighting-breast-cancer-with-food.webp",
    "credentialId": "3dbfd028"
  },
  {
    "id": "fundamentals-of-generative-ai-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Fundamentals of Generative AI",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "Generative AI"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/apwrpgb7",
    "image": "/credentials/fundamentals-of-generative-ai-achievement.webp",
    "artwork": "/credentials/fundamentals-of-generative-ai-achievement-artwork.webp"
  },
  {
    "id": "green-skills-passport",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Green Skills Passport",
    "issuer": "EY and Microsoft",
    "topic": "Other learning",
    "issued": "2026-10-28",
    "skills": [
      "Sustainability literacy"
    ],
    "image": "/credentials/green-skills-passport.webp",
    "documentUrl": "/credentials/green-skills-passport.webp"
  },
  {
    "id": "fundamentals-of-machine-learning-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Fundamentals of machine learning",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "Machine learning"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/j9edcsvt",
    "image": "/credentials/fundamentals-of-machine-learning-achievement.webp",
    "artwork": "/credentials/fundamentals-of-machine-learning-achievement-artwork.webp"
  },
  {
    "id": "intersection-of-ai-and-environmental-sustainability",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Intersection of AI and Environmental Sustainability",
    "issuer": "EY and Microsoft",
    "topic": "AI",
    "issued": "2026-10-29",
    "skills": [
      "AI and sustainability"
    ],
    "image": "/credentials/intersection-of-ai-and-environmental-sustainability.webp",
    "documentUrl": "/credentials/intersection-of-ai-and-environmental-sustainability.webp"
  },
  {
    "id": "introduction-to-cloud-infrastructure-describe-azure-architecture-and-services-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Introduction to Cloud Infrastructure: Describe Azure architecture and services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure architecture",
      "Azure services"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/u7bn4m23?tab=tab-learning-paths",
    "image": "/credentials/introduction-to-cloud-infrastructure-describe-azure-architecture-and-services-achievement.webp",
    "artwork": "/credentials/introduction-to-cloud-infrastructure-describe-azure-architecture-and-services-achievement-artwork.webp"
  },
  {
    "id": "introduction-to-cloud-infrastructure-describe-azure-management-and-governance-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Introduction to Cloud Infrastructure: Describe Azure management and governance",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Azure resource management",
      "Cloud governance"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/fel75rux?tab=tab-learning-paths",
    "image": "/credentials/introduction-to-cloud-infrastructure-describe-azure-management-and-governance-achievement.webp",
    "artwork": "/credentials/introduction-to-cloud-infrastructure-describe-azure-management-and-governance-achievement-artwork.webp"
  },
  {
    "id": "introduction-to-cloud-infrastructure-describe-cloud-concepts-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Introduction to Cloud Infrastructure: Describe cloud concepts",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "issued": "2026-08-26",
    "skills": [
      "Cloud computing",
      "Cloud service models"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/wmsrdpgn?tab=tab-learning-paths",
    "image": "/credentials/introduction-to-cloud-infrastructure-describe-cloud-concepts-achievement.webp",
    "artwork": "/credentials/introduction-to-cloud-infrastructure-describe-cloud-concepts-achievement-artwork.webp"
  },
  {
    "id": "know-where-to-leverage-ai-in-your-classroom-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Know where to leverage AI in your classroom",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2026-08-26",
    "skills": [
      "AI in education"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/y462ja6r?tab=tab-modules",
    "image": "/credentials/know-where-to-leverage-ai-in-your-classroom-achievement.webp"
  },
  {
    "id": "microsoft-azure-ai-fundamentals-ai-overview-achievement",
    "type": "certificate",
    "kind": "Microsoft Learn achievement",
    "title": "Microsoft Azure AI Fundamentals: AI Overview",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "issued": "2025-02-16",
    "skills": [
      "AI literacy",
      "Azure AI"
    ],
    "documentUrl": "https://learn.microsoft.com/en-us/users/probaldhali-3748/achievements/print/apwrpdm7?tab=tab-learning-paths",
    "image": "/credentials/microsoft-azure-ai-fundamentals-ai-overview-achievement.webp"
  },
  {
    "id": "content-creator-certificate-badge-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Content Creator Certificate badge",
    "issuer": "Adobe · Coursera",
    "topic": "Design & Marketing",
    "skills": [
      "Content creation"
    ],
    "artwork": "/credentials/content-creator-certificate-badge-badge-artwork.webp"
  },
  {
    "id": "graphic-designer-certificate-badge-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Graphic Designer Certificate badge",
    "issuer": "Adobe · Coursera",
    "topic": "Design & Marketing",
    "skills": [
      "Graphic design"
    ],
    "artwork": "/credentials/graphic-designer-certificate-badge-badge-artwork.webp"
  },
  {
    "id": "marketing-specialist-certificate-badge-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Marketing Specialist Certificate badge",
    "issuer": "Adobe · Coursera",
    "topic": "Design & Marketing",
    "skills": [
      "Digital marketing"
    ],
    "artwork": "/credentials/marketing-specialist-certificate-badge-badge-artwork.webp"
  },
  {
    "id": "fund-my-crazy-build-night-edition",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Fund My Crazy: Build Night Edition",
    "issuer": "Google Student Ambassador Program",
    "topic": "AI",
    "issued": "2026-08-14",
    "description": "Participation in the Build Night Challenge using Gemini and Nano Banana.",
    "skills": [
      "Gemini",
      "AI-assisted ideation",
      "AI image generation"
    ]
  },
  {
    "id": "clock-generation",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Clock generation",
    "issuer": "MindLuster",
    "topic": "Engineering",
    "issued": "2025-02-18",
    "skills": [
      "Digital clock generation"
    ]
  },
  {
    "id": "communication-skills",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Communication Skills",
    "issuer": "MindLuster",
    "topic": "Business",
    "issued": "2025-02-18",
    "skills": [
      "Communication"
    ]
  },
  {
    "id": "infection-control",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Infection Control",
    "issuer": "MindLuster",
    "topic": "Other learning",
    "issued": "2025-02-18",
    "skills": [
      "Infection control fundamentals"
    ]
  },
  {
    "id": "jpeg-and-mpeg-techniques",
    "type": "certificate",
    "kind": "Course completion",
    "title": "JPEG and MPEG Techniques",
    "issuer": "MindLuster",
    "topic": "Engineering",
    "issued": "2025-02-18",
    "skills": [
      "JPEG",
      "MPEG"
    ]
  },
  {
    "id": "piano-for-beginners",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Piano for Beginners",
    "issuer": "MindLuster",
    "topic": "Other learning",
    "issued": "2025-02-18",
    "skills": [
      "Piano fundamentals"
    ]
  },
  {
    "id": "ai-data-strategy-with-mongodb",
    "type": "certificate",
    "kind": "Course completion",
    "title": "AI Data Strategy with MongoDB",
    "issuer": "MongoDB University",
    "topic": "AI",
    "issued": "2026-09-22",
    "skills": [
      "AI data strategy",
      "MongoDB"
    ],
    "image": "/credentials/ai-data-strategy-with-mongodb.webp",
    "documentUrl": "/credentials/ai-data-strategy-with-mongodb.webp"
  },
  {
    "id": "building-an-app-with-code-agents",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Building an App with Code Agents",
    "issuer": "MongoDB University",
    "topic": "Engineering",
    "issued": "2026-09-22",
    "skills": [
      "AI-assisted software development",
      "MongoDB"
    ],
    "image": "/credentials/building-an-app-with-code-agents.webp",
    "documentUrl": "/credentials/building-an-app-with-code-agents.webp"
  },
  {
    "id": "cluster-reliability",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Cluster Reliability",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "MongoDB",
      "Database reliability"
    ],
    "image": "/credentials/cluster-reliability.webp",
    "documentUrl": "/credentials/cluster-reliability.webp"
  },
  {
    "id": "indexing-design-fundamentals",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Indexing Design Fundamentals",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "MongoDB",
      "Database indexing"
    ],
    "image": "/credentials/indexing-design-fundamentals.webp",
    "documentUrl": "/credentials/indexing-design-fundamentals.webp"
  },
  {
    "id": "mongodb-overview",
    "type": "certificate",
    "kind": "Course completion",
    "title": "MongoDB Overview",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-08-25",
    "skills": [
      "MongoDB",
      "Document databases"
    ],
    "image": "/credentials/mongodb-overview.webp",
    "documentUrl": "/credentials/mongodb-overview.webp"
  },
  {
    "id": "rag-with-mongodb",
    "type": "certificate",
    "kind": "Course completion",
    "title": "RAG with MongoDB",
    "issuer": "MongoDB University",
    "topic": "AI",
    "issued": "2026-08-25",
    "skills": [
      "Retrieval-augmented generation",
      "MongoDB"
    ],
    "image": "/credentials/rag-with-mongodb.webp",
    "documentUrl": "/credentials/rag-with-mongodb.webp"
  },
  {
    "id": "relational-to-document-model-academia",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Relational to Document Model",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-08-25",
    "description": "Academia event completion.",
    "skills": [
      "Relational databases",
      "Document modeling",
      "MongoDB"
    ],
    "image": "/credentials/relational-to-document-model-academia.webp",
    "documentUrl": "/credentials/relational-to-document-model-academia.webp"
  },
  {
    "id": "relational-to-document-model-on-demand",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Relational to Document Model",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-09-22",
    "description": "On-demand course completion.",
    "skills": [
      "Relational databases",
      "Document modeling",
      "MongoDB"
    ],
    "image": "/credentials/relational-to-document-model-on-demand.webp",
    "documentUrl": "/credentials/relational-to-document-model-on-demand.webp"
  },
  {
    "id": "schema-design-optimization",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Schema Design Optimization",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "Schema design",
      "MongoDB"
    ],
    "image": "/credentials/schema-design-optimization.webp",
    "documentUrl": "/credentials/schema-design-optimization.webp"
  },
  {
    "id": "schema-patterns-and-anti-patterns-academia",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Schema Patterns and Anti-patterns",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-08-25",
    "description": "Academia event completion.",
    "skills": [
      "Schema design",
      "MongoDB"
    ],
    "image": "/credentials/schema-patterns-and-anti-patterns-academia.webp",
    "documentUrl": "/credentials/schema-patterns-and-anti-patterns-academia.webp"
  },
  {
    "id": "schema-patterns-and-anti-patterns-on-demand",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Schema Patterns and Anti-patterns",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-10-24",
    "description": "On-demand course completion.",
    "skills": [
      "Schema design",
      "MongoDB"
    ],
    "image": "/credentials/schema-patterns-and-anti-patterns-on-demand.webp",
    "documentUrl": "/credentials/schema-patterns-and-anti-patterns-on-demand.webp"
  },
  {
    "id": "advanced-cardiac-life-support-course",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Advanced Cardiac Life Support Course",
    "issuer": "Save a Life Certifications by NHCPS",
    "topic": "Other learning",
    "issued": "2025-06-10",
    "issuedLabel": "Completed",
    "description": "Course completion certificate from the training provider.",
    "skills": [
      "Advanced cardiac life support coursework"
    ],
    "image": "/credentials/advanced-cardiac-life-support-course.webp",
    "documentUrl": "/credentials/advanced-cardiac-life-support-course.webp"
  },
  {
    "id": "naukrigulf-recruiter-certification",
    "type": "certificate",
    "kind": "Professional certification",
    "title": "Naukrigulf Recruiter Certification",
    "issuer": "Naukrigulf",
    "topic": "Business",
    "issued": "2026-10-02",
    "expires": "2028-10-01",
    "credentialId": "AX9140",
    "skills": [
      "Recruitment",
      "Gulf recruitment"
    ],
    "image": "/credentials/naukrigulf-recruiter-certification.webp",
    "documentUrl": "/credentials/naukrigulf-recruiter-certification.webp"
  },
  {
    "id": "data-verse-x-1-0",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Data Verse X 1.0",
    "issuer": "Chandigarh University",
    "topic": "Data",
    "skills": [],
    "image": "/credentials/data-verse-x-1-0.webp",
    "documentUrl": "/credentials/data-verse-x-1-0.webp"
  },
  {
    "id": "introduction-to-being-an-electrician-apprentice",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Introduction to being an Electrician Apprentice",
    "issuer": "SkillCat",
    "topic": "Other learning",
    "issued": "2025-03-21",
    "skills": [
      "Electrical apprenticeship fundamentals"
    ],
    "image": "/credentials/introduction-to-being-an-electrician-apprentice.webp",
    "documentUrl": "/credentials/introduction-to-being-an-electrician-apprentice.webp"
  },
  {
    "id": "explainable-and-rule-constrained-agentic-ai-for-early-disease-risk-detection-and-care-navigation-in-underserved-communities",
    "type": "certificate",
    "kind": "Conference presenter/co-author",
    "title": "Explainable and Rule-Constrained Agentic AI for Early Disease Risk Detection and Care Navigation in Underserved Communities",
    "issuer": "ICDAM · London Metropolitan University and partners",
    "topic": "AI",
    "description": "Presenter/co-author recognition at the 7th International Conference on Data Analytics and Management, held 12–14 June 2026.",
    "skills": [
      "Explainable AI",
      "AI agents"
    ],
    "image": "/credentials/explainable-and-rule-constrained-agentic-ai-for-early-disease-risk-detection-and-care-navigation-in-underserved-communities.webp",
    "documentUrl": "/credentials/explainable-and-rule-constrained-agentic-ai-for-early-disease-risk-detection-and-care-navigation-in-underserved-communities.webp"
  },
  {
    "id": "generative-ai-for-beginners",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Generative AI for Beginners",
    "issuer": "Simplilearn SkillUp",
    "topic": "AI",
    "issued": "2025-03-04",
    "credentialId": "7995251",
    "skills": [
      "Generative AI"
    ],
    "image": "/credentials/generative-ai-for-beginners.webp",
    "documentUrl": "/credentials/generative-ai-for-beginners.webp"
  },
  {
    "id": "brandquezt-36-brand-wars",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "BrandQuezt #36: Brand Wars",
    "issuer": "Naukri Campus",
    "topic": "Design & Marketing",
    "issued": "2026-11-07",
    "issuedLabel": "Participation date",
    "credentialId": "6aef4417c7f7415e109f6367",
    "skills": [],
    "image": "/credentials/brandquezt-36-brand-wars.webp",
    "documentUrl": "/credentials/brandquezt-36-brand-wars.webp"
  },
  {
    "id": "no-code-chatbot",
    "type": "certificate",
    "kind": "Course completion",
    "title": "No-Code Chatbot",
    "issuer": "Juno",
    "topic": "AI",
    "issued": "2025-04-27",
    "skills": [
      "Chatbot development",
      "No-code development"
    ],
    "image": "/credentials/no-code-chatbot.webp",
    "documentUrl": "/credentials/no-code-chatbot.webp"
  },
  {
    "id": "selecting-campaign-objectives-and-conversion-settings",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Selecting campaign objectives and conversion settings",
    "issuer": "Meta Blueprint",
    "topic": "Design & Marketing",
    "issued": "2026",
    "issuedLabel": "Certificate year",
    "skills": [
      "Campaign objectives",
      "Conversion settings"
    ],
    "image": "/credentials/selecting-campaign-objectives-and-conversion-settings.webp",
    "documentUrl": "/credentials/selecting-campaign-objectives-and-conversion-settings.webp"
  },
  {
    "id": "trade-math",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Trade Math",
    "issuer": "SkillCat",
    "topic": "Other learning",
    "issued": "2025-03-21",
    "skills": [
      "Trade math"
    ],
    "image": "/credentials/trade-math.webp",
    "documentUrl": "/credentials/trade-math.webp"
  },
  {
    "id": "ga4-for-seo-how-data-helps-businesses-grow-with-jeff-sauer",
    "type": "certificate",
    "kind": "Course completion",
    "title": "GA4 for SEO – How data helps businesses grow with Jeff Sauer",
    "issuer": "Semrush Academy",
    "topic": "Design & Marketing",
    "expires": "2026-06-01",
    "credentialId": "48fe382e06",
    "skills": [
      "Google Analytics 4",
      "SEO"
    ],
    "image": "/credentials/ga4-for-seo-how-data-helps-businesses-grow-with-jeff-sauer.webp",
    "documentUrl": "/credentials/ga4-for-seo-how-data-helps-businesses-grow-with-jeff-sauer.webp"
  },
  {
    "id": "mongodb-advanced-schema-design-patterns-and-anti-patterns-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "MongoDB Advanced Schema Design Patterns and Anti-patterns",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "MongoDB",
      "Schema design"
    ],
    "verificationUrl": "https://www.credly.com/badges/12d7ed66-7f68-4cd7-8112-e255090bf569",
    "credentialId": "12d7ed66-7f68-4cd7-8112-e255090bf569",
    "credentialIdLabel": "Verification ID",
    "image": "/credentials/mongodb-advanced-schema-design-patterns-and-anti-patterns-badge.webp",
    "artwork": "/credentials/mongodb-advanced-schema-design-patterns-and-anti-patterns-badge-artwork.webp"
  },
  {
    "id": "behavior-driven-development-with-reqnroll",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Behavior-Driven Development with Reqnroll",
    "issuer": "Test Automation University · Applitools",
    "topic": "Engineering",
    "issued": "2026-08-29",
    "credentialId": "ddf950d4",
    "skills": [
      "Behavior-driven development",
      "Reqnroll"
    ],
    "image": "/credentials/behavior-driven-development-with-reqnroll.webp",
    "documentUrl": "/credentials/behavior-driven-development-with-reqnroll.webp"
  },
  {
    "id": "ai-search-operating-system",
    "type": "certificate",
    "kind": "Course completion",
    "title": "AI Search Operating System",
    "issuer": "Semrush Academy",
    "topic": "Design & Marketing",
    "expires": "2027-08-29",
    "credentialId": "a90b00026a",
    "skills": [
      "AI search"
    ],
    "image": "/credentials/ai-search-operating-system.webp",
    "documentUrl": "/credentials/ai-search-operating-system.webp"
  },
  {
    "id": "vector-search-fundamentals",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Vector Search Fundamentals",
    "issuer": "MongoDB University",
    "topic": "Data",
    "issued": "2026-08-26",
    "skills": [
      "MongoDB",
      "Vector search"
    ],
    "image": "/credentials/vector-search-fundamentals.webp",
    "documentUrl": "/credentials/vector-search-fundamentals.webp"
  },
  {
    "id": "seo-essentials-with-semrush",
    "type": "certificate",
    "kind": "Course completion",
    "title": "SEO Essentials with Semrush",
    "issuer": "Semrush Academy",
    "topic": "Design & Marketing",
    "expires": "2026-06-01",
    "credentialId": "07baaa4aa5",
    "skills": [
      "SEO",
      "Semrush"
    ],
    "image": "/credentials/seo-essentials-with-semrush.webp",
    "documentUrl": "/credentials/seo-essentials-with-semrush.webp"
  },
  {
    "id": "getting-started-with-semrush",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Getting Started with Semrush",
    "issuer": "Semrush Academy",
    "topic": "Design & Marketing",
    "expires": "2027-10-03",
    "credentialId": "3060c7ad42",
    "skills": [
      "Semrush"
    ],
    "image": "/credentials/getting-started-with-semrush.webp",
    "documentUrl": "/credentials/getting-started-with-semrush.webp"
  },
  {
    "id": "optimizing-and-maintaining-mongodb-cluster-reliability-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Optimizing and Maintaining MongoDB Cluster Reliability",
    "issuer": "MongoDB",
    "topic": "Data",
    "issued": "2026-09-22",
    "skills": [
      "MongoDB",
      "Database reliability"
    ],
    "verificationUrl": "https://www.credly.com/badges/4f542f62-e69c-4421-9599-7ec39557d497",
    "credentialId": "4f542f62-e69c-4421-9599-7ec39557d497",
    "credentialIdLabel": "Verification ID",
    "image": "/credentials/optimizing-and-maintaining-mongodb-cluster-reliability-badge.webp",
    "artwork": "/credentials/optimizing-and-maintaining-mongodb-cluster-reliability-badge-artwork.webp"
  },
  {
    "id": "building-custom-mcp-servers-for-quality-engineering",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Building Custom MCP Servers for Quality Engineering",
    "issuer": "Test Automation University · Applitools",
    "topic": "Engineering",
    "issued": "2026-08-29",
    "credentialId": "2ab449b9",
    "skills": [
      "Model Context Protocol",
      "Quality engineering"
    ],
    "image": "/credentials/building-custom-mcp-servers-for-quality-engineering.webp",
    "documentUrl": "/credentials/building-custom-mcp-servers-for-quality-engineering.webp"
  },
  {
    "id": "ai-and-maths-hackathon",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "AI and Maths Hackathon",
    "issuer": "Indian Institute of Technology Patna",
    "topic": "AI",
    "skills": [],
    "image": "/credentials/ai-and-maths-hackathon.webp",
    "documentUrl": "/credentials/ai-and-maths-hackathon.webp"
  },
  {
    "id": "floodadapt-for-flood-risk-and-adaptive-planning",
    "type": "certificate",
    "kind": "Course completion",
    "title": "FloodAdapt for Flood Risk and Adaptive Planning",
    "issuer": "UNESCO Open Learning",
    "topic": "Other learning",
    "issued": "2026-09-08",
    "credentialId": "67e523a6387845bf88605e17f3c26edd",
    "skills": [
      "Flood risk assessment",
      "Climate adaptation"
    ],
    "image": "/credentials/floodadapt-for-flood-risk-and-adaptive-planning.webp",
    "documentUrl": "/credentials/floodadapt-for-flood-risk-and-adaptive-planning.webp"
  },
  {
    "id": "nexora-quiz-competition",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "NEXORA Quiz Competition",
    "issuer": "Gulzar Group of Institutes",
    "topic": "Other learning",
    "skills": [],
    "image": "/credentials/nexora-quiz-competition.webp",
    "documentUrl": "/credentials/nexora-quiz-competition.webp"
  },
  {
    "id": "coreverse-the-computer-fundamentals-challenge",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "CoreVerse: The Computer Fundamentals Challenge",
    "issuer": "TechVerse Solutions",
    "topic": "Engineering",
    "skills": [],
    "image": "/credentials/coreverse-the-computer-fundamentals-challenge.webp",
    "documentUrl": "/credentials/coreverse-the-computer-fundamentals-challenge.webp"
  },
  {
    "id": "playwright-agentic-ai-building-autonomous-test-frameworks",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Playwright & Agentic AI: Building Autonomous Test Frameworks",
    "issuer": "Test Automation University · Applitools",
    "topic": "Engineering",
    "issued": "2026-08-29",
    "credentialId": "e4cc00f4",
    "skills": [
      "Playwright",
      "Test automation",
      "AI agents"
    ],
    "image": "/credentials/playwright-agentic-ai-building-autonomous-test-frameworks.webp",
    "documentUrl": "/credentials/playwright-agentic-ai-building-autonomous-test-frameworks.webp"
  },
  {
    "id": "brainstorm-5-0",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Brainstorm 5.0",
    "issuer": "Xavier School of Management",
    "topic": "Other learning",
    "skills": [],
    "image": "/credentials/brainstorm-5-0.webp",
    "documentUrl": "/credentials/brainstorm-5-0.webp"
  },
  {
    "id": "gemini-quiz-war",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Gemini Quiz War",
    "issuer": "DECODEP",
    "topic": "AI",
    "skills": [],
    "image": "/credentials/gemini-quiz-war.webp",
    "documentUrl": "/credentials/gemini-quiz-war.webp"
  },
  {
    "id": "python-quiz-icukiswaran",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Python Quiz Icukiswaran",
    "issuer": "SNS College of Pharmacy",
    "topic": "Engineering",
    "skills": [],
    "image": "/credentials/python-quiz-icukiswaran.webp",
    "documentUrl": "/credentials/python-quiz-icukiswaran.webp"
  },
  {
    "id": "setting-the-stage-for-salesforce-qa-excellence",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Setting the Stage for Salesforce QA Excellence",
    "issuer": "Test Automation University · Applitools",
    "topic": "Engineering",
    "issued": "2026-08-29",
    "credentialId": "d9a27d78",
    "skills": [
      "Salesforce QA",
      "Quality assurance"
    ],
    "image": "/credentials/setting-the-stage-for-salesforce-qa-excellence.webp",
    "documentUrl": "/credentials/setting-the-stage-for-salesforce-qa-excellence.webp"
  },
  {
    "id": "brainblitz-quiz-competition",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Brainblitz Quiz Competition",
    "issuer": "JB Institute of Technology",
    "topic": "Other learning",
    "skills": [],
    "image": "/credentials/brainblitz-quiz-competition.webp",
    "documentUrl": "/credentials/brainblitz-quiz-competition.webp"
  },
  {
    "id": "the-devengers-quiz",
    "type": "certificate",
    "kind": "Recognition award",
    "title": "The Devengers Quiz",
    "issuer": "The Devengers",
    "topic": "Other learning",
    "skills": [],
    "image": "/credentials/the-devengers-quiz.webp",
    "documentUrl": "/credentials/the-devengers-quiz.webp"
  },
  {
    "id": "build-for-bharat-2-0-offline-round",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Build For Bharat 2.0 – Offline Round",
    "issuer": "Chandigarh University",
    "topic": "Engineering",
    "skills": [],
    "image": "/credentials/build-for-bharat-2-0-offline-round.webp",
    "documentUrl": "/credentials/build-for-bharat-2-0-offline-round.webp"
  },
  {
    "id": "node-js",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Node JS",
    "issuer": "Unstop",
    "topic": "Engineering",
    "skills": [
      "Node.js"
    ],
    "image": "/credentials/node-js.webp",
    "documentUrl": "/credentials/node-js.webp"
  },
  {
    "id": "probability-statistics-mastery",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Probability & Statistics Mastery",
    "issuer": "Unstop",
    "topic": "Data",
    "skills": [
      "Probability",
      "Statistics"
    ],
    "image": "/credentials/probability-statistics-mastery.webp",
    "documentUrl": "/credentials/probability-statistics-mastery.webp"
  },
  {
    "id": "pharmaorbit-quiz-2026",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "PharmaOrbit Quiz 2026",
    "issuer": "PharmaOrbit · Unstop",
    "topic": "Other learning",
    "issued": "2026-10-01",
    "issuedLabel": "Participation date",
    "skills": [],
    "image": "/credentials/pharmaorbit-quiz-2026.webp",
    "documentUrl": "/credentials/pharmaorbit-quiz-2026.webp"
  },
  {
    "id": "the-ops-arena-quiz-1-chain-reaction",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "The Ops Arena – Quiz 1: Chain Reaction",
    "issuer": "Indian Institute of Management Rohtak",
    "topic": "Business",
    "skills": [],
    "image": "/credentials/the-ops-arena-quiz-1-chain-reaction.webp",
    "documentUrl": "/credentials/the-ops-arena-quiz-1-chain-reaction.webp"
  },
  {
    "id": "the-ops-arena-quiz-2-process-paradox",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "The Ops Arena – Quiz 2: Process Paradox",
    "issuer": "Indian Institute of Management Rohtak",
    "topic": "Business",
    "skills": [],
    "image": "/credentials/the-ops-arena-quiz-2-process-paradox.webp",
    "documentUrl": "/credentials/the-ops-arena-quiz-2-process-paradox.webp"
  },
  {
    "id": "tata-quiz-tata-imagination-challenge-2026",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Tata Quiz – Tata Imagination Challenge 2026",
    "issuer": "Tata Group",
    "topic": "Other learning",
    "skills": [],
    "image": "/credentials/tata-quiz-tata-imagination-challenge-2026.webp",
    "documentUrl": "/credentials/tata-quiz-tata-imagination-challenge-2026.webp"
  },
  {
    "id": "claude-ai-quiz-challenge",
    "type": "certificate",
    "kind": "Recognition award",
    "title": "Claude AI Quiz Challenge",
    "issuer": "Nexus Spring of Code · Adaption AI",
    "topic": "AI",
    "skills": [],
    "image": "/credentials/claude-ai-quiz-challenge.webp",
    "documentUrl": "/credentials/claude-ai-quiz-challenge.webp"
  },
  {
    "id": "apj-raise-research-assessment-2026",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "APJ-RAISE Research Assessment 2026",
    "issuer": "APJ-RAISE",
    "topic": "Other learning",
    "issued": "2026-12-02",
    "credentialId": "APJ-C-2026-00121",
    "description": "Participation certificate records a score of 30/30 and a rank of 51 out of 839.",
    "skills": [],
    "image": "/credentials/apj-raise-research-assessment-2026.webp",
    "documentUrl": "/credentials/apj-raise-research-assessment-2026.webp"
  },
  {
    "id": "introduction-to-cyber-security-stay-safe-online",
    "type": "certificate",
    "kind": "Statement of participation",
    "title": "Introduction to cyber security: stay safe online",
    "issuer": "The Open University · OpenLearn",
    "topic": "Security",
    "issued": "2026-11-25",
    "description": "Free OpenLearn course with mandatory tests passed.",
    "skills": [
      "Cybersecurity fundamentals",
      "Online safety"
    ],
    "image": "/credentials/introduction-to-cyber-security-stay-safe-online.webp",
    "documentUrl": "/credentials/introduction-to-cyber-security-stay-safe-online.webp"
  },
  {
    "id": "do-you-trust-forensic-science-in-the-criminal-justice-system",
    "type": "certificate",
    "kind": "Statement of participation",
    "title": "Do you trust forensic science in the criminal justice system?",
    "issuer": "The Open University · OpenLearn",
    "topic": "Other learning",
    "issued": "2026-11-25",
    "description": "Free OpenLearn course completion statement.",
    "skills": [
      "Forensic evidence concepts"
    ],
    "image": "/credentials/do-you-trust-forensic-science-in-the-criminal-justice-system.webp",
    "documentUrl": "/credentials/do-you-trust-forensic-science-in-the-criminal-justice-system.webp"
  },
  {
    "id": "tcs-ion-career-edge-young-professional",
    "type": "certificate",
    "kind": "Recognition award",
    "title": "TCS iON Career Edge – Young Professional",
    "issuer": "TCS iON",
    "topic": "Business",
    "issued": "2026-11-18",
    "credentialId": "272697-30597841-1016",
    "skills": [
      "Communication",
      "Presentation skills",
      "Résumé writing",
      "Interview skills",
      "Business etiquette",
      "Professional email"
    ],
    "image": "/credentials/tcs-ion-career-edge-young-professional.webp",
    "documentUrl": "/credentials/tcs-ion-career-edge-young-professional.webp"
  },
  {
    "id": "strategic-planning-in-the-ai-age",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Strategic Planning in the AI Age",
    "issuer": "HP LIFE",
    "topic": "Business",
    "issued": "2026-11-26",
    "credentialId": "459ff8f2-0ad3-4532-819c-450c6c844920",
    "skills": [
      "Strategic planning",
      "AI-assisted decision support"
    ],
    "verificationUrl": "https://www.life-global.org/certificate/459ff8f2-0ad3-4532-819c-450c6c844920",
    "image": "/credentials/strategic-planning-in-the-ai-age.webp"
  },
  {
    "id": "photography-advanced-credit-program",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Photography – Advanced Credit Program",
    "issuer": "Chandigarh University",
    "topic": "Design & Marketing",
    "issued": "2025",
    "issuedLabel": "Program date",
    "skills": []
  },
  {
    "id": "battalion-camping-2023",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Battalion Camping 2023",
    "issuer": "Bangladesh National Cadet Corps",
    "topic": "Other learning",
    "issued": "2023-08",
    "issuedLabel": "Program date",
    "description": "The certificate records participation from 24 to 31 August 2023.",
    "skills": []
  },
  {
    "id": "trading-in-the-zone-elementary",
    "type": "certificate",
    "kind": "Course completion",
    "title": "Trading In The Zone – Elementary",
    "issuer": "GTF – A Stock Market Institute",
    "topic": "Business",
    "skills": [
      "Trading fundamentals"
    ]
  },
  {
    "id": "beyond-chatbots-build-an-ai-support-agent-prepare-for-ai-engineer",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Beyond Chatbots: Build an AI Support Agent & Prepare for AI Engineer…",
    "issuer": "Coding Ninjas",
    "topic": "AI",
    "credentialId": "576876",
    "skills": []
  },
  {
    "id": "banking-ai-quiz",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Banking & AI Quiz",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Business",
    "issued": "2026-10-11",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "jago-grahak-jago-quiz-2026",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Jago Grahak Jago Quiz 2026",
    "issuer": "Department of Consumer Affairs · MyGov",
    "topic": "Other learning",
    "skills": []
  },
  {
    "id": "mission-life-quiz",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Mission LiFE Quiz",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-10-03",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "nasha-mukt-bharat-abhiyaan-yuva-sashaktikaran-quiz",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Nasha Mukt Bharat Abhiyaan – Yuva Sashaktikaran Quiz",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-10-03",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "pradhan-mantri-garib-kalyan-anna-yojana-pmgkay-quiz",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Pradhan Mantri Garib Kalyan Anna Yojana (PMGKAY) Quiz",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-10-11",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "quiz-on-tb-mukt-bharat-abhiyan",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Quiz on TB Mukt Bharat Abhiyan",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-08-27",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "tiranga-knowledge-quiz-azadi-aur-lakshadweep",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Tiranga Knowledge Quiz – Azadi aur Lakshadweep",
    "issuer": "U.T. Administration of Lakshadweep · MyGov",
    "topic": "Other learning",
    "skills": []
  },
  {
    "id": "viksit-bharat-young-leaders-dialogue-vbyld-2027",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "Viksit Bharat Young Leaders Dialogue (VBYLD) 2027",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-08-27",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "world-tourism-day-quiz",
    "type": "certificate",
    "kind": "Participation certificate",
    "title": "World Tourism Day Quiz",
    "issuer": "Ministry of Youth Affairs & Sports · MYBharat",
    "topic": "Other learning",
    "issued": "2026-10-03",
    "issuedLabel": "Participation date",
    "skills": []
  },
  {
    "id": "introduction-to-cyber-security-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Introduction to cyber security",
    "issuer": "The Open University · OpenLearn",
    "topic": "Security",
    "skills": [
      "Cybersecurity fundamentals",
      "Online safety"
    ],
    "artwork": "/credentials/introduction-to-cyber-security-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-categorical-data-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Categorical data",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Categorical data"
    ],
    "artwork": "/credentials/machine-learning-crash-course-categorical-data-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-classification-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Classification",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Classification"
    ],
    "artwork": "/credentials/machine-learning-crash-course-classification-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-datasets-generalization-and-overfitting-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Datasets, generalization, and overfitting",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Generalization",
      "Overfitting"
    ],
    "artwork": "/credentials/machine-learning-crash-course-datasets-generalization-and-overfitting-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-embeddings-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Embeddings",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Embeddings"
    ],
    "artwork": "/credentials/machine-learning-crash-course-embeddings-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-fairness-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Fairness",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Model fairness"
    ],
    "artwork": "/credentials/machine-learning-crash-course-fairness-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-large-language-models-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Large language models",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Large language models"
    ],
    "artwork": "/credentials/machine-learning-crash-course-large-language-models-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-neural-networks-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Neural networks",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Neural networks"
    ],
    "artwork": "/credentials/machine-learning-crash-course-neural-networks-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-numerical-data-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Numerical data",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Numerical data"
    ],
    "artwork": "/credentials/machine-learning-crash-course-numerical-data-badge-artwork.webp"
  },
  {
    "id": "machine-learning-crash-course-production-ml-systems-badge",
    "type": "badge",
    "kind": "Learning badge",
    "title": "Machine Learning Crash Course: Production ML systems",
    "issuer": "Google for Developers",
    "topic": "AI",
    "skills": [
      "Machine learning",
      "Production ML systems"
    ],
    "artwork": "/credentials/machine-learning-crash-course-production-ml-systems-badge-artwork.webp"
  },
  {
    "id": "describe-azure-compute-and-networking-services-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Describe Azure compute and networking services",
    "issuer": "Microsoft Learn",
    "topic": "Cloud",
    "skills": [
      "Azure compute",
      "Azure networking"
    ],
    "artwork": "/credentials/describe-azure-compute-and-networking-services-badge-artwork.webp"
  },
  {
    "id": "get-started-with-artificial-intelligence-on-azure-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "Get started with artificial intelligence on Azure",
    "issuer": "Microsoft Learn",
    "topic": "AI",
    "skills": [
      "Azure AI"
    ],
    "artwork": "/credentials/get-started-with-artificial-intelligence-on-azure-badge-artwork.webp"
  },
  {
    "id": "ace-multicloud-network-automation-specialty-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "ACE Multicloud Network Automation Specialty",
    "issuer": "Aviatrix",
    "topic": "Cloud",
    "skills": [
      "Multicloud networking",
      "Network automation"
    ],
    "artwork": "/credentials/ace-multicloud-network-automation-specialty-badge-artwork.webp"
  },
  {
    "id": "ace-multicloud-network-associate-badge",
    "type": "badge",
    "kind": "Digital badge",
    "title": "ACE Multicloud Network Associate",
    "issuer": "Aviatrix",
    "topic": "Cloud",
    "skills": [
      "Multicloud networking"
    ],
    "artwork": "/credentials/ace-multicloud-network-associate-badge-artwork.webp"
  },
  {
    "id": "crud-operations-mongodb-academia",
    "type": "certificate",
    "kind": "Course completion",
    "title": "CRUD Operations",
    "issuer": "MongoDB University",
    "topic": "Data",
    "credentialId": "MDB9o5vjtrbth",
    "issued": "2026-08-26",
    "description": "MongoDB Academia event completion.",
    "skills": [
      "MongoDB",
      "CRUD operations"
    ],
    "image": "/credentials/crud-operations-mongodb-academia.webp",
    "documentUrl": "/credentials/crud-operations-mongodb-academia.webp"
  }
];
