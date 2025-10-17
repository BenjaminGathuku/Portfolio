import { useState } from "react";
import { Github, Linkedin, Mail, Phone, ExternalLink, FileText, Shield, Server, SquareTerminal } from "lucide-react";

// ======== EDIT ME: YOUR PROFILE & DATA ========
const PROFILE = {
  name: "Benjamin Gathuku Muthoni",
  tagline: "Cloud Security & Software Development Specialist",
  location: "Nairobi, Kenya",
  phone: "+254 793 592 560",
  email: "benjamingathukumuthoni@gmail.com",
  linkedin: "https://www.linkedin.com/in/benjamin-g-muthoni-7abb59288?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  github: "https://github.com/BenjaminGathuku",
  // Put your cropped/blurred headshot in /public and reference it here (e.g., /benjamin-headshot.jpg)
  // headshot removed by request
};

const SUMMARY = `Cloud Security and Software Development Specialist experienced in building and securing backend systems, documenting APIs, and supporting audit compliance. Skilled in developing cloud-based applications and delivering secure, high-quality solutions. Also experienced in voice-over for marketing and children’s educational content.`;

const SKILLS = [
  "Cloud: AWS, Azure, Huawei Cloud",
  "Software: Python, REST APIs, MySQL",
  "Security: IAM, DevSecOps, SIEM, IDS/IPS",
  "Tools: Git, Jira, Confluence, Postman, Markdown",
  "Voice-Over: Marketing & Children’s Ed."
];

const EDUCATION = [
  { school: "JKUAT — Bachelor of Business Information Technology (BBIT)", period: "2018–2022" },
  { school: "USIU – Cybershujaa Program (Cloud & Network Security)", period: "Ongoing" },
];

const EXPERIENCE = [
  {
    role: "Freelance — Cloud Security & Software Development",
    period: "Sep 2020 – Present",
    summary: "Delivered projects across backend development, IAM integration, and API security for finance and technology clients.",
    chips: ["API Security", "IAM", "Cloud Deployments"],
  },
  {
    role: "Voice‑Over Artist (Freelance)",
    period: "Aug 2023 – Present",
    summary: "Narration for marketing, e‑learning, and children’s content; collaborated on script clarity and tone.",
    chips: ["Marketing", "Children’s Ed.", "Explainers"],
  },
  {
    role: "Content Director — Mshindi Media",
    period: "Sep 2018 – Aug 2020",
    summary: "Led production of technical guides and cybersecurity awareness content; standardized documentation templates.",
    chips: ["Tech Blogs", "Workflows", "Editorial"],
  },
];

const PROJECTS = [
  {
    title: "Secure API Gateway & IAM Integration",
    blurb: "Implemented an auth layer around REST services with JWT, role‑based access, and audit logging.",
    tags: ["Python", "JWT", "IAM", "AWS"],
    link: "#",
  },
  {
    title: "Cloud Deploy Playbooks",
    blurb: "IaC‑style guides and scripts for safe rollouts on AWS/Azure; blue‑green patterns and rollback.",
    tags: ["Terraform", "Azure", "AWS", "DevOps"],
    link: "#",
  },
  {
    title: "Audit‑Ready Change Logs Tooling",
    blurb: "Lightweight tooling to generate traceable change logs for audits across microservices.",
    tags: ["Python", "CI/CD", "Compliance"],
    link: "#",
  },
];

const LABS = [
  {
    title: "WebApp Auth Bypass Lab",
    problem: "Login flow vulnerable to weak session handling.",
    approach: "Reproduced issue, added server‑side session rotation, enforced secure cookies, wrote regression tests.",
    tools: ["Burp Suite", "OWASP ZAP", "pytest"],
    screenshots: ["https://via.placeholder.com/640x360.png?text=Screenshot+1"],
    lessons: ["Never trust client state", "Rotate session IDs on privilege change"],
  },
  {
    title: "AWS IAM Least‑Privilege Hardening",
    problem: "Over‑permissive policies on CI runner role.",
    approach: "Policy diff, access advisor review, restrict actions by resource ARN and condition keys.",
    tools: ["AWS IAM Access Analyzer", "CloudTrail"],
    screenshots: ["https://via.placeholder.com/640x360.png?text=Screenshot+2"],
    lessons: ["Use condition keys", "Review access advisories regularly"],
  },
  {
    title: "SQLi Challenge (CTF)",
    problem: "Extract admin credentials via blind SQL injection.",
    approach: "Boolean‑based payloads, time delays to infer schema, parameterized fixes proposed.",
    tools: ["sqlmap", "sqlite"],
    screenshots: ["https://via.placeholder.com/640x360.png?text=Screenshot+3"],
    lessons: ["Parametrize queries", "Centralize DB access"],
  },
];

// ======== UI COMPONENTS ========
const Section = ({ id, title, icon, children }) => (
  <section id={id} className="scroll-mt-24 py-10" aria-labelledby={`${id}-title`}>
    <div className="max-w-5xl mx-auto px-4">
      <div className="flex items-center gap-3 mb-6">
        {icon}
        {title && <h2 id={`${id}-title`} className="text-2xl font-semibold">{title}</h2>}
      </div>
      <div className="grid gap-6">{children}</div>
    </div>
  </section>
);

const Chip = ({ children }) => (
  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 border">{children}</span>
);

const Card = ({ children }) => (
  <div className="rounded-2xl shadow-sm border p-5 bg-white">{children}</div>
);

export default function Portfolio() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <a href="#home" className="font-semibold">{PROFILE.name}</a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#resume" className="hover:underline">Resume</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#labs" className="hover:underline">Lab Challenges</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <button className="md:hidden" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">≡</button>
        </div>
        {navOpen && (
          <div className="md:hidden border-t">
            <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-2 text-sm">
              <a href="#home" onClick={() => setNavOpen(false)}>Home</a>
              <a href="#resume" onClick={() => setNavOpen(false)}>Resume</a>
              <a href="#projects" onClick={() => setNavOpen(false)}>Projects</a>
              <a href="#labs" onClick={() => setNavOpen(false)}>Lab Challenges</a>
              <a href="#contact" onClick={() => setNavOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* HOME */}
      <Section id="home" title="" icon={<></>}>
        <Card>
          <div className="flex flex-col items-start gap-4"><div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-semibold">{PROFILE.name}</h1>
              <p className="mt-1 text-lg text-gray-700">{PROFILE.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">{SUMMARY}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <a className="inline-flex items-center gap-2 underline" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>
                <a className="inline-flex items-center gap-2 underline" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a>
                <a className="inline-flex items-center gap-2 underline" href={`mailto:${PROFILE.email}`}><Mail size={16}/>Email</a>
                <span className="inline-flex items-center gap-2"><Phone size={16}/>{PROFILE.phone}</span>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* RESUME */}
      <Section id="resume" title="Resume" icon={<FileText className="text-gray-700"/>}>
        <Card>
          <h3 className="font-semibold mb-2">Skills</h3>
          <ul className="list-disc list-inside grid md:grid-cols-2 gap-1">
            {SKILLS.map((s, i) => (<li key={i}>{s}</li>))}
          </ul>
        </Card>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-semibold mb-2">Experience</h3>
            <div className="grid gap-4">
              {EXPERIENCE.map((e, i) => (
                <div key={i} className="border rounded-xl p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{e.role}</p>
                    <span className="text-xs text-gray-500">{e.period}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{e.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {e.chips.map((c, j) => <Chip key={j}>{c}</Chip>)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold mb-2">Education & Certifications</h3>
            <ul className="grid gap-2">
              {EDUCATION.map((ed, i) => (
                <li key={i} className="flex items-center justify-between gap-3">
                  <span>{ed.school}</span>
                  <span className="text-xs text-gray-500">{ed.period}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects" icon={<Server className="text-gray-700"/>}>
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <Card key={i}>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-700 mt-1">{p.blurb}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.tags.map((t, j) => <Chip key={j}>{t}</Chip>)}
              </div>
              <div className="mt-3">
                <a href={p.link} className="inline-flex items-center gap-1 underline text-sm" target="_blank" rel="noreferrer">
                  <ExternalLink size={14}/> View
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* LAB CHALLENGES */}
      <Section id="labs" title="Lab Challenges" icon={<Shield className="text-gray-700"/>}>
        <div className="grid md:grid-cols-2 gap-6">
          {LABS.map((lab, i) => (
            <Card key={i}>
              <h3 className="font-semibold">{lab.title}</h3>
              <div className="mt-2 grid gap-2 text-sm">
                <p><span className="font-medium">Problem:</span> {lab.problem}</p>
                <p><span className="font-medium">Approach:</span> {lab.approach}</p>
                <p><span className="font-medium">Tools:</span> {lab.tools.join(", ")}</p>
                
                <div className="mt-1 flex flex-wrap gap-2">
                  {lab.lessons.map((l, k) => <Chip key={k}>{l}</Chip>)}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact" icon={<SquareTerminal className="text-gray-700"/>}>
        <Card>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div className="grid gap-2 text-sm">
              <p><span className="font-medium">Location:</span> {PROFILE.location}</p>
              <p className="flex items-center gap-2"><Phone size={16}/> {PROFILE.phone}</p>
              <p className="flex items-center gap-2"><Mail size={16}/> <a className="underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
              <p className="flex items-center gap-2"><Github size={16}/> <a className="underline" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a></p>
              <p className="flex items-center gap-2"><Linkedin size={16}/> <a className="underline" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
            </div>
            <form className="grid gap-3">
              <div>
                <label className="text-sm">Your Email</label>
                <input type="email" className="w-full border rounded-xl p-2" placeholder="name@example.com"/>
              </div>
              <div>
                <label className="text-sm">Message</label>
                <textarea className="w-full border rounded-xl p-2" rows={4} placeholder="Hello Benjamin, ..."/>
              </div>
              <button type="button" className="rounded-2xl border px-4 py-2">Send (disabled demo)</button>
            </form>
          </div>
        </Card>
        <p className="text-center text-xs text-gray-500">Tip: host on GitHub Pages or Netlify. This single file works with Vite/Next.js too.</p>
      </Section>

      <footer className="py-10 text-center text-xs text-gray-500">© {new Date().getFullYear()} {PROFILE.name}</footer>
    </div>
  );
}
