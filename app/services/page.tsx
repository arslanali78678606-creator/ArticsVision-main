"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Globe,
    Link2,
    BarChart3,
    FileText,
    ArrowRight,
    CheckCircle2,
    Search,
    Send,
    LineChart,
    Target,
} from "lucide-react";

const services = [
    {
        icon: Globe,
        title: "Guest Posting Campaigns",
        desc: "We secure placements on real traffic websites within your niche. Every backlink is manually outreached and quality-checked for maximum impact.",
        features: [
            "DR 30+ to DR 90+ Sites",
            "Manual Outreach Only",
            "Niche Relevant Content",
            "Permanent DoFollow Links",
            "Real Traffic Verification",
            "Full Reporting",
        ],
        color: "from-cyan-500 to-blue-500",
        image: "/seo-network.png",
    },
    {
        icon: Link2,
        title: "Niche Edits",
        desc: "Get contextual backlinks placed into already ranking articles. Faster results with existing authority pages — the smartest way to build links.",
        features: [
            "Contextual Anchor Placement",
            "Existing Traffic Pages",
            "SEO-Safe Strategy",
            "Editorial Placement",
            "Natural Link Profile",
        ],
        color: "from-violet-500 to-purple-500",
        image: "/team-workspace.png",
    },
    {
        icon: BarChart3,
        title: "SEO Strategy & Consulting",
        desc: "Comprehensive SEO strategy including competitive analysis, keyword research, and custom link building roadmaps tailored to your goals.",
        features: [
            "Competitive Gap Analysis",
            "Keyword Mapping",
            "Link Velocity Planning",
            "Monthly Strategy Calls",
            "ROI Forecasting",
        ],
        color: "from-amber-500 to-orange-500",
        image: "/seo-network.png",
    },
    {
        icon: FileText,
        title: "Content Writing",
        desc: "SEO-optimized, engaging content written by native English speakers. Every article is tailored to your niche and designed to earn links naturally.",
        features: [
            "Native English Writers",
            "SEO-Optimized Structure",
            "Original Research & Data",
            "Unlimited Revisions",
            "Copyscape Verified",
        ],
        color: "from-emerald-500 to-teal-500",
        image: "/team-workspace.png",
    },
];

const processSteps = [
    {
        icon: Search,
        title: "Research & Audit",
        desc: "We analyze your current backlink profile, identify gaps, and study your competitors.",
        step: "01",
    },
    {
        icon: Target,
        title: "Strategy & Planning",
        desc: "Custom link building roadmap with target sites, anchor ratios, and content topics.",
        step: "02",
    },
    {
        icon: Send,
        title: "Outreach & Placement",
        desc: "Manual outreach to verified publishers with quality content for natural placements.",
        step: "03",
    },
    {
        icon: LineChart,
        title: "Report & Optimize",
        desc: "Detailed placement reports with live links, metrics, and ongoing strategy adjustments.",
        step: "04",
    },
];

export default function Services() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-up");
                        entry.target.classList.remove("opacity-0", "translate-y-8");
                    }
                });
            },
            { threshold: 0.1 }
        );
        document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* ============ HERO ============ */}
            <section className="relative pt-40 pb-28 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-900)] via-[var(--navy-950)] to-[var(--navy-950)]" />
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4">
                        Our Services
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Professional SEO &{" "}
                        <span className="gradient-text">Guest Posting</span>
                    </h1>
                    <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                        We build powerful, white-hat backlink campaigns designed for
                        long-term authority growth and ranking stability.
                    </p>
                </div>
            </section>

            {/* ============ SERVICES DETAIL ============ */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto space-y-28">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`grid md:grid-cols-2 gap-12 items-center reveal opacity-0 translate-y-8 ${index % 2 === 1 ? "md:direction-rtl" : ""
                                }`}
                        >
                            <div className={index % 2 === 1 ? "md:order-2" : ""}>
                                <div
                                    className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} items-center justify-center mb-5`}
                                >
                                    <service.icon className="w-6 h-6 text-white" />
                                </div>
                                <h2
                                    className="text-3xl md:text-4xl font-bold mb-4"
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    {service.title}
                                </h2>
                                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                                    {service.desc}
                                </p>
                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-full text-sm hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Get Started
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                                <div className="relative rounded-2xl overflow-hidden glass p-2">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={600}
                                        height={400}
                                        className="rounded-xl w-full h-auto object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)]/60 via-transparent to-transparent rounded-xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ============ PROCESS ============ */}
            <section className="py-28 px-6 relative">
                <div className="divider-glow w-full absolute top-0" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16 reveal opacity-0 translate-y-8">
                        <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-3">
                            Our Process
                        </span>
                        <h2
                            className="text-4xl md:text-5xl font-bold mb-4"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            How We Work
                        </h2>
                        <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
                            A transparent, results-driven process from start to finish.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {processSteps.map((step, index) => (
                            <div
                                key={index}
                                className="relative p-6 rounded-2xl glass text-center group hover:-translate-y-2 transition-all duration-300 reveal opacity-0 translate-y-8"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="text-5xl font-black gradient-text opacity-20 mb-4">
                                    {step.step}
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-500/20 transition-colors">
                                    <step.icon className="w-6 h-6 text-cyan-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ CTA ============ */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-cyan-500/10" />
                <div className="absolute inset-0 bg-[var(--navy-950)]/80" />

                <div className="max-w-3xl mx-auto text-center relative z-10 reveal opacity-0 translate-y-8">
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Let&apos;s Build Your{" "}
                        <span className="gradient-text">Authority</span>
                    </h2>
                    <p className="text-[var(--text-secondary)] mb-8">
                        Ready to scale your rankings? Get a custom proposal tailored to your
                        niche and goals.
                    </p>
                    <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-bold rounded-full text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1"
                    >
                        Get Free Proposal
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>
        </>
    );
}