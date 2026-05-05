"use client";

import Link from "next/link";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A personal portfolio built with Next.js and Tailwind CSS to showcase my skills and projects. Features dark mode, smooth animations, and a contact form.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    github: "https://github.com",
    live: "#",
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce app with product listings, cart, checkout, Stripe payments, and an admin dashboard for managing inventory.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Task Manager App",
    description:
      "A productivity app to manage daily tasks with drag-and-drop support, priority labels, due dates, and team collaboration features.",
    tech: ["React", "Redux", "Firebase", "Tailwind CSS"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Weather Dashboard",
    description:
      "Real-time weather app that fetches data from OpenWeatherMap API. Shows 7-day forecasts, hourly breakdowns, and location search.",
    tech: ["JavaScript", "REST API", "Chart.js", "CSS"],
    category: "Frontend",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Blog Platform",
    description:
      "A markdown-based blog platform with authentication, post creation, tagging, and a comment system. Supports rich text editing.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Real-Time Chat App",
    description:
      "Real-time chat with rooms, private messaging, online status indicators, and message history stored in MongoDB.",
    tech: ["Socket.io", "Node.js", "React", "MongoDB"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
  {
    id: 7,
    title: "URL Shortener",
    description:
      "A fast URL shortener with click analytics, custom slugs, QR code generation, and a dashboard to manage your links.",
    tech: ["Next.js", "Redis", "PostgreSQL", "Tailwind CSS"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
  {
    id: 8,
    title: "Expense Tracker",
    description:
      "Personal finance tracker with income/expense logging, category breakdowns, monthly reports, and CSV export.",
    tech: ["React", "Node.js", "Chart.js", "SQLite"],
    category: "Full-Stack",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
  {
    id: 9,
    title: "Dev Portfolio Template",
    description:
      "An open-source, customizable portfolio template for developers. One config file to personalize everything.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    github: "https://github.com",
    live: "#",
    featured: false,
  },
];

const categories = ["All", "Frontend", "Full-Stack", "Backend"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const featured = projects.filter((p) => p.featured);

  return (
    <main className="w-full">
      {/* ── Header ── */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">My Projects</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          A collection of things I&apos;ve built — from quick experiments to
          full production applications.
        </p>
      </section>

      {/* ── Featured ── */}
      <section className="w-full bg-gray-50 dark:bg-gray-900 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">⭐ Featured Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featured.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{project.title}</h2>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-2 py-0.5 rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm flex-1 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto pt-2">
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:underline"
                  >
                    GitHub →
                  </Link>
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Live Demo →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Projects with Filter ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <h2 className="text-2xl font-bold">All Projects</h2>
          {/* Filter Tabs */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-colors duration-150 ${
                  active === cat
                    ? "bg-blue-500 text-white border-blue-500"
                    : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{project.title}</h2>
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
                  {project.category}
                </span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm flex-1 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-auto pt-2">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:underline"
                >
                  GitHub →
                </Link>
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Live Demo →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-16">
            No projects in this category yet.
          </p>
        )}
      </section>

      {/* ── CTA ── */}
      <section className="w-full bg-blue-500 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
          I&apos;m always open to new challenges. Let&apos;s discuss your idea
          and see how I can help.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-500 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
        >
          Start a Conversation
        </Link>
      </section>
    </main>
  );
}
