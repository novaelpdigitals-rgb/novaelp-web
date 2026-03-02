/**
 * Novaelp Home Page - Modern Ed-Tech Landing using Tailwind CSS
 * 
 * --- Simple Walkthrough:
 * - Uses React in a Next.js app
 * - All design and layout via Tailwind utility classes (no custom CSS)
 * - Responsive, modern, and clean, like leading ed-tech sites
 * - All interactive elements handled in React (open/close modal)
 * 
 * HOW TO EDIT:
 * - Change logo: update text or replace <span> in Navbar
 * - Change button text: edit button labels below
 * - The 3 "What We Do" cards: just update the content in the array WHAT_WE_DO
 * - You can easily add pages or new sections using this structure
 */

"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Data for "What We Do" section cards (easy to update)
const WHAT_WE_DO = [
  {
    title: "Video Content",
    desc: "Custom curriculum-aligned videos for your students, on demand or licensed for your institution.",
    icon: (
      // Video icon
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><rect x="3" y="5" width="15" height="14" rx="2" stroke="currentColor"/><path d="M21 7v10l-4-3V10l4-3z" stroke="currentColor"/></svg>
    ),
  },
  {
    title: "Digital Materials",
    desc: "E-books, guided worksheets, and multimedia resources for blended and remote instruction.",
    icon: (
      // Document icon
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor"/><path d="M9 7h6M9 11h6M9 15h2" stroke="currentColor"/></svg>
    ),
  },
  {
    title: "Resource Center Setup",
    desc: "Support for launching or digitizing learning resource centers, including safe content portals.",
    icon: (
      // Resource center/library icon
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="13" rx="2" stroke="currentColor"/><path d="M8 7V5a4 4 0 1 1 8 0v2" stroke="currentColor"/></svg>
    ),
  },
];

export default function HomePage() {
  // Modal state
  const [showDemoModal, setShowDemoModal] = useState(false);
  // For focus trap
  const demoInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Focus the input when modal opens
  React.useEffect(() => {
    if (showDemoModal) {
      setTimeout(() => demoInputRef.current?.focus(), 150);
    }
  }, [showDemoModal]);

  // Demo request form state
  const [form, setForm] = useState({ name: "", email: "", org: "" });
  const [msg, setMsg] = useState<{ type: "error"|"success"|"", text: string }>({ type: "", text: "" });

  // Demo form submission handler
  async function handleDemoForm(e: React.FormEvent) {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!form.name.trim() || !form.email.trim() || !form.org.trim()) {
      setMsg({ type: "error", text: "All fields are required." });
      return;
    }
    if (!form.email.match(/^.+@.+\..+$/)) {
      setMsg({ type: "error", text: "Enter a valid email address." });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          school: form.org,
          email: form.email,
          phone: "N/A",
          role: "Demo Request",
          description: "Demo request from homepage hero form.",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const message = data?.message || "Something went wrong. Please try again.";
        setMsg({ type: "error", text: message });
        return;
      }

      setMsg({ type: "success", text: "Thanks! We'll contact you within 1 business day." });
      setForm({ name: "", email: "", org: "" });
    } catch (error) {
      console.error("Error submitting demo request", error);
      setMsg({ type: "error", text: "Unable to submit right now. Please try again later." });
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="w-full fixed top-0 left-0 z-40 bg-white shadow-sm py-2">
        <nav className="container mx-auto flex items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 py-0.5" prefetch={false}>
            <span className="text-2xl font-bold text-blue-700 tracking-wide">Novaelp</span>
          </Link>
          {/* Links + CTAs */}
          <div className="flex items-center gap-8">
            <Link href="/" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150" prefetch={false}>Home</Link>
            <Link href="/solutions" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150" prefetch={false}>Solutions</Link>
            <Link href="/contact" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150" prefetch={false}>Contact</Link>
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
      <section className="flex flex-col-reverse md:flex-row items-center pt-32 md:pt-36 container mx-auto px-4 lg:px-8 gap-8 grow">
        {/* Textual intro */}
        <div className="flex-1 flex flex-col max-w-xl gap-6 md:gap-7">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Transform Learning with <span className="text-blue-600">Premium Ed-Tech Video & Digital Content</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium md:mt-2">
            Novaelp partners with schools and organizations to deliver next-generation, curriculum-ready video and digital materials that inspire, inform, and empower.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <button
              className="bg-blue-600 hover:bg-blue-700 transition-colors shadow rounded-lg text-white px-6 py-3 font-semibold text-lg"
              onClick={() => setShowDemoModal(true)}
            >
              Request a Demo
            </button>
            <Link href="/solutions" className="border border-blue-600 text-blue-700 rounded-lg px-6 py-3 text-lg font-medium hover:bg-blue-50 transition-colors" prefetch={false}>
              Explore Offerings
            </Link>
          </div>
        </div>
        {/* Hero Image */}
        <div className="flex-1 flex items-center justify-center min-w-[220px] max-w-lg w-full mb-8 md:mb-0">
          <img
            src="https://images.unsplash.com/photo-1513258496099-48168024aec0?fit=crop&w=690&q=80"
            alt="Novaelp Video Learning"
            className="rounded-3xl shadow-xl w-full h-auto object-cover max-h-[390px]"
            draggable={false}
          />
        </div>
      </section>

      {/* What We Do Section */}
      <section id="whatwedo" className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-800 mb-8">
            What We Do
          </h2>
          <div className="flex flex-col md:flex-row gap-7 justify-center">
            {WHAT_WE_DO.map(({ title, desc, icon }, i) => (
              <div
                key={title}
                className="flex-1 bg-slate-50 rounded-2xl shadow hover:shadow-lg transition-shadow duration-200 p-7 mx-auto max-w-xs group"
              >
                <div className="mb-4">{icon}</div>
                <h3 className="text-lg md:text-xl font-semibold text-blue-700 mb-2 group-hover:underline">{title}</h3>
                <p className="text-slate-700 leading-relaxed text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Request Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 md:p-8 relative">
            <button
              type="button"
              onClick={() => {
                setShowDemoModal(false);
                setMsg({ type: "", text: "" });
              }}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 text-xl"
              aria-label="Close demo request form"
            >
              ×
            </button>
            <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-2 text-center">
              Request a Live Demo
            </h2>
            <p className="text-slate-600 text-sm md:text-base mb-5 text-center">
              Share your details and we&apos;ll schedule a walkthrough of Novaelp for your school.
            </p>
            <form className="flex flex-col gap-4" onSubmit={handleDemoForm} autoComplete="off">
              <input
                ref={demoInputRef}
                className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm md:text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
                placeholder="Full Name"
                name="name"
                value={form.name}
                onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                required
              />
              <input
                className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm md:text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
                placeholder="Work Email"
                type="email"
                name="email"
                value={form.email}
                onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
              <input
                className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm md:text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
                placeholder="School / Institution"
                name="org"
                value={form.org}
                onChange={e => setForm(prev => ({ ...prev, org: e.target.value }))}
                required
              />
              <button
                type="submit"
                className="mt-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2.5 shadow transition-colors text-sm md:text-base"
              >
                Submit Demo Request
              </button>
              {msg.type && (
                <span
                  className={`block text-center text-sm font-medium ${
                    msg.type === "success" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {msg.text}
                </span>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full mt-auto bg-slate-100 border-t border-slate-200 py-8">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
          <span className="text-base text-slate-500">&copy; {new Date().getFullYear()} Novaelp. All rights reserved.</span>
          <div className="flex gap-5 text-sm">
            <Link href="/" className="text-slate-500 hover:text-blue-700" prefetch={false}>Home</Link>
            <Link href="/solutions" className="text-slate-500 hover:text-blue-700" prefetch={false}>Solutions</Link>
            <Link href="/contact" className="text-slate-500 hover:text-blue-700" prefetch={false}>Contact</Link>
          </div>
        </div>
      </footer>

      {/* Modal for "Request a Demo" / "Get A Demo" */}
      {/* (Modal functionality is no longer accessible since "Get A Demo"/"Request a Demo" buttons now go to /contact) */}
    </div>
  );
}

/**
EXPLANATION:
- All layout and colors come from Tailwind classes (no config or CSS needed).
- Navbar is sticky, white, and minimal.
- Hero section has headline, subtext, crisp CTA buttons, and a professional education image.
- "What We Do" uses card layout with animated depth on hover; cards can be edited by changing the WHAT_WE_DO array.
- "Get A Demo" and "Request a Demo" buttons both navigate to the contact page.
- The page is fully mobile responsive and matches blue/white "ed-tech" styles.
- You can copy this style for About, Services, Portfolio, etc for a consistent, premium site.
*/
