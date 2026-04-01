"use client";

import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    CheckCircle2,
    AlertCircle,
    User,
    Globe,
    DollarSign,
    MessageSquare,
    ArrowRight,
    Sparkles,
} from "lucide-react";

const budgetOptions = [
    "$500 – $1,000",
    "$1,000 – $2,500",
    "$2,500 – $5,000",
    "$5,000 – $10,000",
    "$10,000+",
    "Not sure yet",
];

const contactInfo = [
    {
        icon: Mail,
        label: "Email Us",
        value: "info.outrankvision@gmail.com",
        href: "mailto:info.outrankvision@gmail.com",
        color: "from-cyan-500 to-blue-500",
    },
    {
        icon: Phone,
        label: "Call Us",
        value: "+39 352 054 5369",
        href: "tel:+393520545369",
        color: "from-violet-500 to-purple-500",
    },
    {
        icon: MapPin,
        label: "Office",
        value: "Bologna, Italy",
        href: "#",
        color: "from-amber-500 to-orange-500",
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        website: "",
        budget: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [statusMsg, setStatusMsg] = useState("");

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus("idle");

        try {
            // Formspree — free service, sends submissions to your email
            // Sign up at https://formspree.io and replace YOUR_FORM_ID below
            const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    website: form.website,
                    budget: form.budget,
                    message: form.message,
                }),
            });

            if (res.ok) {
                setStatus("success");
                setStatusMsg(
                    "Thank you! We received your message and will be in touch within 24 hours."
                );
                setForm({ name: "", email: "", website: "", budget: "", message: "" });
            } else {
                setStatus("error");
                setStatusMsg("Something went wrong. Please email us directly at info.outrankvision@gmail.com");
            }
        } catch {
            setStatus("error");
            setStatusMsg("Network error. Please email us directly at info.outrankvision@gmail.com");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background gradients */}
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-900)] via-[var(--navy-950)] to-[var(--navy-950)]" />
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-cyan-400 mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Response within 24 hours</span>
                    </div>
                    <h1
                        className="text-5xl md:text-6xl font-extrabold mb-5 tracking-tight"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Let&apos;s{" "}
                        <span className="gradient-text">Build Together</span>
                    </h1>
                    <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
                        Tell us about your project and we&apos;ll craft a custom SEO strategy
                        that drives real, measurable results.
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-10 items-start">
                    {/* ─── Left: Contact info + Trust signals ─── */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {/* Contact cards */}
                        {contactInfo.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="group flex items-center gap-5 p-5 rounded-2xl glass hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <div
                                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <item.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-0.5">
                                        {item.label}
                                    </div>
                                    <div className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors">
                                        {item.value}
                                    </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[var(--text-secondary)] ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                            </a>
                        ))}

                        {/* Trust signals */}
                        <div className="p-6 rounded-2xl glass mt-2">
                            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                                Why OutRankVision?
                            </h3>
                            {[
                                "200+ brands scaled with white-hat SEO",
                                "5,000+ high-authority backlinks built",
                                "98% client retention rate",
                                "DR 30+ placements guaranteed",
                                "Transparent reporting & live dashboards",
                            ].map((point) => (
                                <div
                                    key={point}
                                    className="flex items-start gap-3 mb-3 last:mb-0"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                                    <span className="text-sm text-[var(--text-secondary)]">
                                        {point}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ─── Right: Contact form ─── */}
                    <div className="lg:col-span-3">
                        <div className="relative p-8 md:p-10 rounded-3xl glass overflow-hidden">
                            {/* Subtle inner glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

                            <h2
                                className="text-2xl font-bold mb-8 relative z-10"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                Send Us a Message
                            </h2>

                            {/* Success / Error banner */}
                            {status !== "idle" && (
                                <div
                                    className={`flex items-start gap-3 p-4 rounded-xl mb-6 text-sm ${status === "success"
                                        ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
                                        : "bg-red-500/15 border border-red-500/30 text-red-400"
                                        }`}
                                >
                                    {status === "success" ? (
                                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                                    ) : (
                                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                    )}
                                    <p>{statusMsg}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                                {/* Name + Email row */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div className="relative">
                                        <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                                            Full Name <span className="text-cyan-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="John Smith"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-[var(--glass-border)] text-white placeholder-[var(--text-secondary)] text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-white/8 transition-all duration-300"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                                            Email Address <span className="text-cyan-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="you@company.com"
                                                value={form.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-[var(--glass-border)] text-white placeholder-[var(--text-secondary)] text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-white/8 transition-all duration-300"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Website + Budget row */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                                            Your Website
                                        </label>
                                        <div className="relative">
                                            <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                                            <input
                                                type="text"
                                                name="website"
                                                placeholder="https://yoursite.com"
                                                value={form.website}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-[var(--glass-border)] text-white placeholder-[var(--text-secondary)] text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-white/8 transition-all duration-300"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                                            Monthly Budget
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none" />
                                            <select
                                                name="budget"
                                                value={form.budget}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0d1117] border border-[var(--glass-border)] text-sm text-white focus:outline-none focus:border-cyan-500/60 transition-all duration-300 appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled>
                                                    Select range...
                                                </option>
                                                {budgetOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                                        Message <span className="text-cyan-400">*</span>
                                    </label>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-[var(--text-secondary)]" />
                                        <textarea
                                            name="message"
                                            placeholder="Tell us about your goals, target keywords, competitors, or anything else we should know..."
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-[var(--glass-border)] text-white placeholder-[var(--text-secondary)] text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-white/8 transition-all duration-300 resize-none"
                                        />
                                    </div>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group w-full flex items-center justify-center gap-3 py-4 px-8 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-violet-500 hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                >
                                    {loading ? (
                                        <>
                                            <svg
                                                className="w-4 h-4 animate-spin"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                                />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            Send Message
                                        </>
                                    )}
                                </button>

                                <p className="text-xs text-center text-[var(--text-secondary)] mt-3">
                                    By submitting this form you agree to our Privacy Policy. We&apos;ll
                                    never share your details.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}