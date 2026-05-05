"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What types of projects do you take on?",
    a: "I work on web apps, landing pages, SaaS products, e-commerce sites, and APIs. If it lives on the web, I can probably help.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A landing page can be done in a few days; a full-stack app usually takes 4–8 weeks. I'll give you a clear timeline upfront.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. I work with clients worldwide and am comfortable with async communication across time zones.",
  },
  {
    q: "What's your preferred tech stack?",
    a: "Next.js, TypeScript, Tailwind CSS on the frontend; Node.js, PostgreSQL or MongoDB on the backend. But I'm flexible and can adapt to your stack.",
  },
  {
    q: "Do you offer ongoing maintenance?",
    a: "Yes. I offer monthly retainer packages for bug fixes, updates, and feature additions after launch.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full">
      {/* ── Header ── */}
      <section className="max-w-2xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Have a project in mind, a question, or just want to say hi? I&apos;d
          love to hear from you.
        </p>
      </section>

      {/* ── Contact Info + Form ── */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: Info */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">📧</span>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a
                    href="mailto:mahmood@email.com"
                    className="text-sm text-blue-500 hover:underline"
                  >
                    mahmood@email.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">🕐</span>
                <div>
                  <p className="text-sm font-medium">Response Time</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Usually within 24 hours
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">✅</span>
                <div>
                  <p className="text-sm font-medium">Availability</p>
                  <p className="text-sm text-green-500 font-medium">
                    Open to new projects
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Find Me Online</h2>
            <div className="flex flex-col gap-3">
              {[
                { label: "GitHub", href: "https://github.com", icon: "🐙" },
                { label: "LinkedIn", href: "https://linkedin.com", icon: "💼" },
                { label: "Twitter / X", href: "https://twitter.com", icon: "🐦" },
                { label: "Dev.to", href: "https://dev.to", icon: "📝" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium hover:text-blue-500 transition-colors duration-150"
                >
                  <span>{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-3">
          {submitted ? (
            <div className="text-center py-20 border border-gray-200 dark:border-gray-700 rounded-2xl">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-semibold mb-2">Message Sent!</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Thanks for reaching out. I&apos;ll get back to you within 24
                hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", subject: "", message: "" });
                }}
                className="text-sm text-blue-500 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-gray-200 dark:border-gray-700 rounded-2xl p-8 flex flex-col gap-5"
            >
              <h2 className="text-xl font-semibold mb-2">Send a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                >
                  <option value="">Select a subject</option>
                  <option value="freelance">Freelance Project</option>
                  <option value="fulltime">Full-Time Opportunity</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your project or idea..."
                  value={formData.message}
                  onChange={handleChange}
                  className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-500 text-white font-medium py-3 rounded-lg hover:bg-blue-400 transition-colors duration-200 mt-1"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="w-full bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
                  aria-expanded={openFaq === i}
                >
                  {faq.q}
                  <span className="ml-4 text-gray-400 text-lg leading-none">
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
