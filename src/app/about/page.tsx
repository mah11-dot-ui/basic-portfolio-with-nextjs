import Link from "next/link";

const experiences = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    period: "2023 – Present",
    description:
      "Building end-to-end web applications for clients across different industries. Handling everything from UI design to database architecture and deployment.",
  },
  {
    role: "Junior Frontend Developer",
    company: "TechNova Ltd.",
    period: "2022 – 2023",
    description:
      "Developed and maintained features for a B2B SaaS dashboard. Worked closely with designers and backend engineers in an agile team of 8.",
  },
  {
    role: "Web Development Intern",
    company: "Digital Agency X",
    period: "2021 – 2022",
    description:
      "Built landing pages and marketing sites for clients. Gained hands-on experience with HTML, CSS, JavaScript, and WordPress.",
  },
];

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js / Express", level: 80 },
  { name: "Tailwind CSS", level: 92 },
  { name: "PostgreSQL / MongoDB", level: 75 },
  { name: "Docker / DevOps", level: 65 },
];

const values = [
  {
    icon: "🧹",
    title: "Clean Code",
    description:
      "I write readable, maintainable code that future-me (and teammates) will thank me for.",
  },
  {
    icon: "⚡",
    title: "Performance First",
    description:
      "Every millisecond matters. I optimize for speed without sacrificing developer experience.",
  },
  {
    icon: "♿",
    title: "Accessibility",
    description:
      "The web should work for everyone. I follow WCAG guidelines and test with screen readers.",
  },
  {
    icon: "🤝",
    title: "Clear Communication",
    description:
      "I keep clients and teammates in the loop. No surprises, just steady progress.",
  },
];

const certifications = [
  { name: "Meta Front-End Developer Certificate", issuer: "Coursera / Meta", year: "2023" },
  { name: "Node.js Application Developer", issuer: "OpenJS Foundation", year: "2022" },
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2022" },
];

export default function AboutPage() {
  return (
    <main className="w-full">
      {/* ── Header ── */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-6">About Me</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-4">
          I&apos;m Mahmood — a full-stack developer based in Dhaka, Bangladesh.
          I&apos;ve been building for the web for 3+ years, working with
          startups, agencies, and individual clients to ship products that are
          fast, accessible, and enjoyable to use.
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-4">
          My journey started with curiosity — I wanted to understand how
          websites worked. That curiosity turned into a career. Today I
          specialize in React and Next.js on the frontend, Node.js on the
          backend, and everything in between.
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
          Outside of work, I enjoy contributing to open source, writing
          technical articles, and mentoring junior developers in my local
          community.
        </p>
      </section>

      {/* ── Values ── */}
      <section className="w-full bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">How I Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 flex gap-4"
              >
                <span className="text-2xl">{v.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1">{v.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">Skills</h2>
        <div className="flex flex-col gap-5">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-sm text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Experience ── */}
      <section className="w-full bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Experience</h2>
          <div className="flex flex-col gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.role}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6"
              >
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{exp.role}</h3>
                    <p className="text-blue-500 text-sm">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-400 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education & Certifications ── */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">Education & Certifications</h2>

        {/* Education */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-semibold text-lg">B.Sc. Computer Science</h3>
              <p className="text-blue-500 text-sm">University of Dhaka</p>
            </div>
            <span className="text-sm text-gray-400">2018 – 2022</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-3">
            Focused on algorithms, data structures, software engineering, and
            computer networks. Graduated with honors.
          </p>
        </div>

        {/* Certifications */}
        <div className="flex flex-col gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="flex items-center justify-between border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-4"
            >
              <div>
                <p className="font-medium text-sm">{cert.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{cert.issuer}</p>
              </div>
              <span className="text-xs text-blue-500 font-medium">
                {cert.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="w-full bg-blue-500 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let&apos;s build something together</h2>
        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
          I&apos;m open to freelance projects, full-time roles, and interesting
          collaborations.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/projects"
            className="bg-white text-blue-500 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
          >
            See My Projects
          </Link>
          <Link
            href="/contact"
            className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-400 transition-colors duration-200"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </main>
  );
}
