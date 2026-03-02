"use client";

import React, { useState, useRef } from "react";

const SOLUTIONS = [
  {
    title: "Video Content",
    desc: "Custom curriculum-aligned videos for your students. On demand or licensed for your institution.",
    icon: (
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="3" y="5" width="15" height="14" rx="2" stroke="currentColor" />
        <path d="M21 7v10l-4-3V10l4-3z" stroke="currentColor" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?fit=crop&w=600&q=80",
    alt: "Video learning content",
  },
  {
    title: "Digital Materials",
    desc: "E-books, guided worksheets, and multimedia resources for blended and remote instruction.",
    icon: (
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" />
        <path d="M9 7h6M9 11h6M9 15h2" stroke="currentColor" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fit=crop&w=600&q=80",
    alt: "Digital learning materials",
  },
  {
    title: "Library Educational Materials",
    desc: "Curated collections for resource centers. Safe, age-appropriate content for schools and libraries.",
    icon: (
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" />
        <path d="M12 6v6M9 9h6" stroke="currentColor" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?fit=crop&w=600&q=80",
    alt: "Library educational resources",
  },
  {
    title: "Digital Products for Special Needs",
    desc: "Accessible, adaptive content designed for diverse learners. Inclusive tools for every student.",
    icon: (
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z" stroke="currentColor" />
        <path d="M12 6v6l4 2" stroke="currentColor" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?fit=crop&w=600&q=80",
    alt: "Inclusive education materials",
  },
  {
    title: "Pre-Recorded Video Lessons",
    desc: "Ready-to-use lesson videos. Flexible pacing for students. Perfect for flipped classrooms.",
    icon: (
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M14.752 11.168l-3.197-2.132A1 1 0 0 0 10 9.87v4.263a1 1 0 0 0 1.555.832l3.197-2.132a1 1 0 0 0 0-1.664z" stroke="currentColor" />
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?fit=crop&w=600&q=80",
    alt: "Pre-recorded video lessons",
  },
];

export default function SolutionsPage() {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const demoInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (showDemoModal) {
      setTimeout(() => demoInputRef.current?.focus(), 150);
    }
  }, [showDemoModal]);

  const [form, setForm] = useState({ name: "", email: "", org: "" });
  const [msg, setMsg] = useState<{ type: "error" | "success" | ""; text: string }>({ type: "", text: "" });

  function handleDemoForm(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.org.trim()) {
      setMsg({ type: "error", text: "All fields are required." });
      return;
    }
    if (!form.email.match(/^.+@.+\..+$/)) {
      setMsg({ type: "error", text: "Enter a valid email address." });
      return;
    }
    setMsg({ type: "success", text: "Thanks! We'll contact you within 1 business day." });
    setForm({ name: "", email: "", org: "" });
  }

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="w-full fixed top-0 left-0 z-40 bg-white shadow-sm py-2">
        <nav className="container mx-auto flex items-center justify-between px-4 lg:px-8">
          <a href="/" className="flex items-center gap-2 py-0.5">
            <span className="text-2xl font-bold text-blue-700 tracking-wide">Novaelp</span>
          </a>
          <div className="flex items-center gap-8">
            <a href="/" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Home</a>
            <a href="/solutions" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Solutions</a>
            <a href="/contact" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Contact</a>
            <button
              className="ml-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 transition-colors duration-100 shadow"
              onClick={() => setShowDemoModal(true)}
            >
              Get A Demo
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="pt-28 md:pt-32 pb-10">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            Our <span className="text-blue-600">Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Premium instructional videos and digital learning materials for schools, libraries, and resource centers.
          </p>
        </div>
      </section>

      {/* Solutions Grid - Top 2 */}
      <section className="py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {SOLUTIONS.slice(0, 2).map(({ title, desc, icon, image, alt }) => (
              <div
                key={title}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={image}
                    alt={alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    draggable={false}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 rounded-lg p-2 shadow">
                    {icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">{title}</h3>
                  <p className="text-slate-700 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get A Demo - Middle */}
      <section className="py-8">
        <div className="container mx-auto px-4 lg:px-8 flex justify-center">
          <button
            className="rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 text-lg shadow-lg transition-colors duration-150"
            onClick={() => setShowDemoModal(true)}
          >
            Get A Demo
          </button>
        </div>
      </section>

      {/* Solutions Grid - Bottom 3 */}
      <section className="py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {SOLUTIONS.slice(2, 5).map(({ title, desc, icon, image, alt }) => (
              <div
                key={title}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={image}
                    alt={alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    draggable={false}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 rounded-lg p-2 shadow">
                    {icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-blue-700 mb-2">{title}</h3>
                  <p className="text-slate-700 leading-relaxed text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Same as HomePage */}
      <footer className="w-full mt-auto bg-slate-100 border-t border-slate-200 py-8">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
          <span className="text-base text-slate-500">&copy; {new Date().getFullYear()} Novaelp. All rights reserved.</span>
          <div className="flex gap-5 text-sm">
            <a href="/" className="text-slate-500 hover:text-blue-700">Home</a>
            <a href="/solutions" className="text-slate-500 hover:text-blue-700">Solutions</a>
            <a href="/contact" className="text-slate-500 hover:text-blue-700">Contact</a>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      {showDemoModal && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center"
          onClick={() => setShowDemoModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-3 p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-5 text-2xl text-slate-400 hover:text-slate-700"
              onClick={() => setShowDemoModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-blue-700 mb-2">Request a Demo</h2>
            <p className="text-slate-600 mb-5">
              Book a live demo to see our content library & features. We&apos;ll reach out soon!
            </p>
            <form className="flex flex-col gap-4" onSubmit={handleDemoForm} autoComplete="off">
              <input
                ref={demoInputRef}
                className="border rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
              <input
                className="border rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500"
                placeholder="Your Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
              />
              <input
                className="border rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500"
                placeholder="School / Organization"
                value={form.org}
                onChange={(e) => setForm((f) => ({ ...f, org: e.target.value }))}
                required
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-3 mt-2 transition-colors shadow" type="submit">
                Request Demo
              </button>
              {msg.type && (
                <span className={msg.type === "success" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                  {msg.text}
                </span>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
