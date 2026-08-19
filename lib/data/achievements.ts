export interface Certification {
  title: string;
  issuer: string;
  logo: string;
  issuedDate: string;
  badgeCode: string;
  credentialUrl?: string;
  description: string;
  skillsAcquired: string[];
}

export interface Award {
  title: string;
  event: string;
  year: string;
  description: string;
}

export const certifications: Certification[] = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
    logo: "/media/google-logo.webp",
    issuedDate: "Verified Professional Credential",
    badgeCode: "GOOG-SEC-PRO",
    credentialUrl: "https://coursera.org/verify/professional-cert/google-cybersecurity",
    description:
      "Comprehensive 8-course specialization covering defensive system architecture, network protocols, Python security automation, Linux CLI operations, incident triage, SIEM telemetry, and access control matrices.",
    skillsAcquired: [
      "Security Architecture",
      "Python Automation",
      "Linux Administration",
      "Network Protocols (TCP/IP)",
      "Threat Analysis & Mitigation",
      "SQL Data Queries",
      "SIEM Tools & Telemetry",
      "Access Control Matrices",
    ],
  },
  {
    title: "IBM Full Stack Software Developer Professional Certificate",
    issuer: "IBM / Coursera",
    logo: "/media/ibm-logo.jpg",
    issuedDate: "Verified Professional Credential",
    badgeCode: "IBM-FS-PRO",
    credentialUrl: "https://coursera.org/verify/professional-cert/ibm-full-stack-developer",
    description:
      "Rigorous 12-course professional program spanning full-stack cloud-native application development with React, Node.js, Express, Python backends, microservices, containerization with Docker, and CI/CD pipelines.",
    skillsAcquired: [
      "Full-Stack Architecture",
      "React & Frontend State",
      "Node.js & Express APIs",
      "Python & Django/FastAPI",
      "Microservices & REST",
      "Containerization & Docker",
      "Cloud Deployment & CI/CD",
      "NoSQL & Relational DBs",
    ],
  },
];

export const awards: Award[] = [];
