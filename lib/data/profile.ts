export interface EducationRecord {
  degree: string;
  institution: string;
  period: string;
  status: string;
  focus: string;
}

export interface Profile {
  name: string;
  role: string;
  title: string;
  tagline: string;
  careerObjective: string;
  bio: string;
  location: string;
  timezone: string;
  status: string;
  education: EducationRecord[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    twitter?: string;
  };
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
}

export const profile: Profile = {
  name: "Devansh Gupta",
  role: "Full-Stack Developer & Software Engineer",
  title: "Full-Stack Developer, Software Development & System Architecture",
  tagline: "Architecting resilient full-stack systems, performant web applications, and intelligent AI pipelines.",
  careerObjective:
    "Building robust, high-performance web applications and scalable backend systems at the intersection of full-stack engineering, system architecture, and applied AI — pursuing MCA at Christ University Bangalore and holding a BCA from Amity University.",
  bio: "Devansh Gupta is a full-stack developer and software engineer based in Bangalore / New Delhi, currently pursuing his MCA at Christ University Bangalore. Specializing in modern web engineering, distributed backend systems, and applied AI workflows, his work spans responsive Next.js/React frontends, resilient FastAPI/Express APIs, multi-model LLM pipelines, and computer vision architectures.",
  location: "Bangalore / New Delhi, India",
  timezone: "IST (UTC+5:30)",
  status: "Open to Full-Time & Engineering Roles",
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Christ University, Bangalore",
      period: "2026 – Present",
      status: "Pursuing MCA",
      focus: "Distributed Systems Architecture, Advanced Software Engineering & Cloud Systems",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Amity University",
      period: "2023 – 2026",
      status: "Graduated",
      focus: "Data Structures & Algorithms, Web Technologies, Database Systems & Core Computing",
    },
  ],
  contact: {
    email: "devanshgupta092@gmail.com",
    github: "https://github.com/DevanshGupta099",
    linkedin: "https://www.linkedin.com/in/devansh-gupta-8a0a5b293/",
  },
  stats: [
    {
      label: "Engineered Projects",
      value: "6+",
      subtext: "Production Deployments",
    },
    {
      label: "Core Specializations",
      value: "3",
      subtext: "Full-Stack · Software Dev · Architecture",
    },
    {
      label: "Higher Education",
      value: "MCA",
      subtext: "Christ University Bangalore",
    },
    {
      label: "Location",
      value: "BLR",
      subtext: "Bangalore, India",
    },
  ],
};
