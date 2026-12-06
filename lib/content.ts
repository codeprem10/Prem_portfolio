// Edit this file to update the site's content. No component changes needed.

export const profile = {
  name: "Prem Gore",
  role: "Cybersecurity researcher",
  company: "Consistent System",
  location: "Pune, India",
  email: "prem.explore@gmail.com",
  linkedin: "https://www.linkedin.com/in/prem-gore-664318346",
  github: "https://github.com/codeprem10",
  blog: "https://cybersecprem.hashnode.dev",
};

export type TimelineEntry = { when: string; title: string; place: string; detail: string };

// Chronological, so it is numbered on the page.
export const timeline: TimelineEntry[] = [
  {
    when: "2022 – 2026",
    title: "B.E. in Information Technology",
    place: "PES Modern College of Engineering, Savitribai Phule Pune University",
    detail: "Led my team to 4th place out of 150 at the PICT hackathon.",
  },
  {
    when: "Jun – Oct 2026",
    title: "Full-stack developer intern",
    place: "SunRayz Technologies, Pune",
    detail: "Built React and Next.js interfaces, Node and Express APIs, and PostgreSQL and MongoDB integrations.",
  },
  {
    when: "Nov 2026 – now",
    title: "Cybersecurity researcher",
    place: "Consistent System, Pune",
    detail:
      "VAPT on web, mobile and API targets. Research on AI/LLM risks such as prompt injection, data leakage and insecure model integrations, and on using AI in security workflows.",
  },
];

export const workingOn = [
  "Vulnerability assessment and penetration testing",
  "Web, mobile and API security testing",
  "AI/LLM security: prompt injection, data leakage, insecure integrations",
  "Using AI in offensive and defensive security",
];

export const skills = {
  security: ["Burp Suite", "Nmap", "Nikto", "sqlmap", "sslscan", "dirb", "Kali Linux", "OWASP Testing Guide", "OWASP Top 10 for LLM", "OWASP API Top 10", "CVSS v3.1 reporting", "Docker"],
  engineering: ["JavaScript", "TypeScript", "Java (DSA)", "React", "Next.js", "Node.js", "Express", "Redux Toolkit", "PostgreSQL", "MongoDB", "Prisma", "REST APIs", "Git"],
};

export type Kind = "Security" | "Client work" | "Web app";

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  kind: Kind;
  when?: string;
  summary: string;
  stack: string[];
  links: Link[];
};

// Featured projects get a large panel. Order = order on the page.
export const infosecBank = {
  name: "InfoSec Bank",
  kind: "Security" as Kind,
  when: "Nov 2026",
  summary:
    "A fictional digital bank used as the target for our web application VAPT practice competition.",
  detail:
    "I built and self-hosted this deliberately vulnerable banking app as a lab for myself and other security students, in Docker with a real HTTPS endpoint. Then I ran a full VAPT against it in five phases, from recon and scanning to manual exploitation and a written report mapped to the OWASP Testing Guide.",
  findings: [
    "Insecure JWT handling: no expiry, weak signing",
    "Sensitive tokens kept in browser storage",
    "Credentials sent in cleartext",
    "Missing security headers and information disclosure",
    "IDOR candidates, each verified by hand",
  ],
  stack: ["Burp Suite", "Nmap", "Nikto", "sqlmap", "sslscan", "Docker", "CVSS v3.1"],
  note: "Private lab. Report available on request.",
};

export const consistentSite = {
  name: "Consistent System website",
  kind: "Client work" as Kind,
  when: "Sep – Oct 2026",
  href: "https://consistentsystem.com/",
  summary:
    "Redesigned and built the website for a Pune cybersecurity company, from first brief to launch.",
  points: [
    "10 pages in Next.js, React and TypeScript, covering services, staffing, careers and a contact hub",
    "Lead forms with resume upload, sent by email with a Google Sheets backup",
    "Spam protection, input and file validation, rate limits and strict security headers. Passed the client's security audit",
    "SEO redirects, sitemap and structured data, plus a separate UAT copy and a zero-downtime domain move",
  ],
  stack: ["Next.js", "TypeScript", "React"],
};

export const projects: Project[] = [
  {
    name: "SensAI / PATH360",
    kind: "Web app",
    summary:
      "AI career coach with a resume builder, cover letter generator and mock interviews, on a personalised dashboard.",
    stack: ["Next.js", "Gemini API", "Inngest", "Clerk", "Prisma", "NeonDB"],
    links: [
      { label: "Live demo", href: "https://path360.vercel.app/" },
      { label: "Code", href: "https://github.com/codeprem10/SensAI" },
    ],
  },
  {
    name: "FinEd",
    kind: "Web app",
    summary:
      "Compares education loans by interest rate, eligibility and repayment terms, and recommends the best fit for each student.",
    stack: ["React", "Next.js", "Node.js", "Express", "PostgreSQL"],
    links: [{ label: "Code", href: "https://github.com/codeprem10/Fined-Full-Stack" }],
  },
  {
    name: "Real estate marketplace",
    kind: "Web app",
    summary: "Property listings with search, map view, and authenticated create, edit and delete.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Auth0", "Cloudinary"],
    links: [
      { label: "Live demo", href: "https://real-estate-full-stack-client.vercel.app/" },
      { label: "Code", href: "https://github.com/codeprem10/Real-Estate-full-stack" },
    ],
  },
  {
    name: "School management system",
    kind: "Web app",
    summary: "Open-source React and TypeScript app for practising industry-style state management.",
    stack: ["React", "TypeScript", "Redux Toolkit", "Material UI"],
    links: [{ label: "Code", href: "https://github.com/codeprem10/School-management-system-" }],
  },
];

export const services = [
  {
    title: "Website redesign",
    detail: "Your current site, rebuilt to load fast, read clearly and turn visitors into enquiries.",
  },
  {
    title: "Development",
    detail: "New sites and web apps in Next.js or the MERN stack, with security built in from day one.",
  },
  {
    title: "Hosting and deployment",
    detail: "Domain, SSL, business email and Vercel or cloud setup, so your site stays up after launch.",
  },
];

