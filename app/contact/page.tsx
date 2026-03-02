"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    school: "",
    email: "",
    phone: "",
    role: "",
    description: "",
  });
  const [msg, setMsg] = useState<{ type: "success" | "error" | ""; text: string }>({ type: "", text: "" });
  const roles = ["Principal", "IT Director", "Educator", "Other"];

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function validateEmail(email: string) {
    // Very basic validation
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (
      !form.name.trim() ||
      !form.school.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.role.trim() ||
      !form.description.trim()
    ) {
      setMsg({ type: "error", text: "Please complete all fields." });
      return;
    }
    if (!validateEmail(form.email)) {
      setMsg({ type: "error", text: "Enter a valid email address." });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const message = data?.message || "Something went wrong. Please try again.";
        setMsg({ type: "error", text: message });
        return;
      }

      setMsg({ type: "success", text: "Thanks! We'll contact you within 1 business day." });
      setForm({
        name: "",
        school: "",
        email: "",
        phone: "",
        role: "",
        description: "",
      });
    } catch (error) {
      console.error("Error submitting contact form", error);
      setMsg({ type: "error", text: "Unable to submit right now. Please try again later." });
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* Header (matches homepage) */}
      <header className="w-full fixed top-0 left-0 z-40 bg-white shadow-sm py-2">
        <nav className="container mx-auto flex items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 py-0.5">
            <span className="text-2xl font-bold text-blue-700 tracking-wide">Novaelp</span>
          </a>
          {/* Links + CTAs */}
          <div className="flex items-center gap-8">
            <a href="/" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Home</a>
            <a href="/solutions" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Solutions</a>
            <a href="/contact" className="hidden sm:block text-slate-700 hover:text-blue-700 text-base transition-colors duration-150">Contact</a>
            <a
              href="/#"
              tabIndex={-1}
              className="ml-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 transition-colors duration-100 shadow pointer-events-none opacity-60"
              aria-disabled="true"
              style={{ pointerEvents: "none" }}
            >
              Get A Demo
            </a>
          </div>
        </nav>
      </header>

      {/* Spacer for fixed header */}
      <div className="pt-20 md:pt-24" />

      {/* Contact Form */}
      <main className="flex flex-1 items-center justify-center py-10 px-4">
        <div className="bg-white shadow-xl rounded-3xl w-full max-w-xl p-8 md:p-12 border border-slate-100">
          <header className="mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-blue-700 text-center mb-2">
              Let&apos;s Transform Your School&apos;s Digital Content
            </h1>
            <p className="text-slate-600 text-center text-base">
              Partner with Novaelp &mdash; modern solutions for innovative educators.
            </p>
          </header>
          <form className="flex flex-col gap-5" autoComplete="off" onSubmit={handleSubmit}>
            <input
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
              placeholder="School / Institution Name"
              name="school"
              value={form.school}
              onChange={handleChange}
              required
            />
            <input
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Work Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Phone Number"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <select
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm focus:outline-none focus:border-blue-500 transition-all bg-white text-slate-700"
              name="role"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="">Your Role</option>
              {roles.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <textarea
              className="border border-slate-200 rounded-lg px-4 py-3 text-base shadow-sm resize-none h-28 focus:outline-none focus:border-blue-500 transition-all"
              placeholder="Tell us about your digital content needs"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-3 shadow transition-colors text-lg"
            >
              Submit Request
            </button>
            {msg.type && (
              <span className={`block mt-1 text-center font-medium ${msg.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
                }`}>
                {msg.text}
              </span>
            )}
          </form>
        </div>
      </main>

      {/* Footer (matches homepage) */}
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
    </div>
  );
}
