import Link from "next/link";

const stats = [
  { label: "Projects Completed", value: "20+" },
  { label: "Happy Clients", value: "15+" },
  { label: "Years Experience", value: "3+" },
  { label: "GitHub Commits", value: "500+" },
];

const services = [
  {
    icon: "🖥️",
    title: "Frontend Development",
    description:
      "Pixel-perfect, responsive UIs built with React and Next.js. Fast, accessible, and SEO-friendly.",
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    description:
      "Scalable REST APIs and server-side logic using Node.js, Express, and databases like PostgreSQL and MongoDB.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Clean, user-centered designs with Figma. I bridge the gap between design and code seamlessly.",
  },
  {
    icon: "🚀",
    title: "Performance Optimization",
    description:
      "Auditing and improving load times, Core Web Vitals, and overall app performance.",
  },
  {
    icon: "🔒",
    title: "Auth & Security",
    description:
      "Implementing secure authentication flows with JWT, OAuth, and best security practices.",
  },
  {
    icon: "☁️",
    title: "Deployment & DevOps",
    description:
      "Deploying apps on Vercel, Railway, and AWS. CI/CD pipelines with GitHub Actions.",
  },
];

const testimonials = [
  {
    name: "Sarah K.",
    role: "Startup Founder",
    text: "Mahmood delivered our MVP in record time. The code quality was excellent and he communicated clearly throughout the project.",
  },
  {
    name: "James R.",
    role: "Product Manager",
    text: "Working with Mahmood was a great experience. He understood our requirements quickly and built exactly what we needed.",
  },
  {
    name: "Lena M.",
    role: "Designer",
    text: "He translated my Figma designs into a pixel-perfect, fully responsive site. Highly recommend!",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center w-full">
      {/* ── Hero ── */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28 w-full max-w-4xl mx-auto">
        <span className="text-sm font-medium text-blue-500 uppercase tracking-widest mb-4">
          Full-Stack Developer
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
          Hi, I&apos;m <span className="text-blue-500">Mahmood</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mb-10">
          I design and build modern web applications — from sleek frontends to
          robust backends. Let&apos;s turn your idea into a product people love.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/projects"
            className="bg-blue-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-400 transition-colors duration-200"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="border border-gray-300 dark:border-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
          >
            Hire Me
          </Link>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="w-full bg-blue-500 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold">{s.value}</p>
              <p className="text-sm mt-1 text-blue-100">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="w-full max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-3">Tech Stack</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-10">
          Tools and technologies I use on a daily basis.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Node.js",
            "Express",
            "Tailwind CSS",
            "PostgreSQL",
            "MongoDB",
            "Prisma",
            "Redis",
            "Docker",
            "Git",
            "Figma",
            "Vercel",
            "AWS",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ── Services ── */}
      <section className="w-full bg-gray-50 dark:bg-gray-900 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">What I Do</h2>
            <p className="text-gray-500 dark:text-gray-400">
              End-to-end development services to bring your vision to life.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="w-full max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">What Clients Say</h2>
          <p className="text-gray-500 dark:text-gray-400">
            A few kind words from people I&apos;ve worked with.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 flex flex-col gap-4"
            >
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-auto">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-blue-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="w-full bg-blue-500 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to work together?</h2>
        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
          I&apos;m currently available for freelance projects and full-time
          opportunities. Let&apos;s build something great.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-500 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
        >
          Let&apos;s Talk
        </Link>
      </section>
    </main>
  );
}
