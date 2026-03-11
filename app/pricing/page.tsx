"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    CheckCircle2,
    ArrowRight,
    Star,
    ChevronDown,
    Sparkles,
} from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: 499,
        desc: "Perfect for new websites looking to build their first authority.",
        features: [
            "5 Guest Posts / month",
            "DR 30+ Websites",
            "Basic Anchor Strategy",
            "Monthly Report",
            "Email Support",
        ],
        color: "from-cyan-500 to-blue-500",
        popular: false,
    },
    {
        name: "Growth",
        price: 1299,
        desc: "Ideal for scaling businesses ready to accelerate organic growth.",
        features: [
            "15 Guest Posts / month",
            "DR 50+ Websites",
            "Advanced Anchor Mix",
            "Niche Edit Add-ons",
            "Live Reporting Dashboard",
            "Priority Support",
            "Strategy Calls",
        ],
        color: "from-violet-500 to-purple-500",
        popular: true,
    },
    {
        name: "Authority",
        price: 2499,
        desc: "Enterprise-grade link building for brands that demand the best.",
        features: [
            "30 Guest Posts / month",
            "DR 70+ Premium Sites",
            "Full SEO Strategy",
            "Dedicated Account Manager",
            "Custom Content Writing",
            "Competitor Analysis",
            "24/7 Slack Support",
            "Quarterly Reviews",
        ],
        color: "from-amber-500 to-orange-500",
        popular: false,
    },
];

const faqs = [
    {
        q: "What is Guest Posting?",
        a: "Guest posting is the process of publishing content on authoritative third-party websites with a backlink to your site. This builds domain authority, referral traffic, and brand exposure.",
    },
    {
        q: "How long does it take to see results?",
        a: "Most clients begin seeing ranking improvements within 4-8 weeks. Significant organic traffic growth typically occurs within 3-6 months of consistent link building.",
    },
    {
        q: "Are the backlinks permanent?",
        a: "Yes, all our guest post placements are permanent DoFollow links. We guarantee link retention and will replace any removed links at no extra cost.",
    },
    {
        q: "What kind of websites do you publish on?",
        a: "We only publish on real traffic websites with DR 30+ minimum, verified organic rankings, and genuine editorial standards. No PBNs, no spam blogs.",
    },
    {
        q: "Can I choose the websites?",
        a: "Absolutely. We provide a site inventory for approval before placement, and you can suggest specific publications you'd like to target.",
    },
    {
        q: "Do you offer custom plans?",
        a: "Yes! If our standard packages don't fit your needs, contact us for a custom proposal tailored to your specific goals and budget.",
    },
];

export default function Pricing() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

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
            <section className="relative pt-40 pb-20 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-900)] via-[var(--navy-950)] to-[var(--navy-950)]" />
                <div className="absolute top-20 right-1/4 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <span className="inline-block text-sm font-semibold text-violet-400 uppercase tracking-wider mb-4">
                        Pricing Plans
                    </span>
                    <h1
                        className="text-5xl md:text-6xl font-bold mb-6"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Transparent &{" "}
                        <span className="gradient-text">Scalable</span> Pricing
                    </h1>
                    <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                        Choose a package that fits your SEO growth goals. All plans include
                        manual outreach, quality content, and full reporting.
                    </p>
                </div>
            </section>

            {/* ============ PRICING CARDS ============ */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 items-start">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-2xl transition-all duration-500 hover:-translate-y-2 reveal opacity-0 translate-y-8 ${plan.popular
                                ? "glass-strong border border-violet-500/30 shadow-xl shadow-violet-500/10"
                                : "glass"
                                }`}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                                    <Star className="w-3 h-3 fill-white" />
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-sm text-[var(--text-secondary)] mb-6">
                                {plan.desc}
                            </p>

                            <div className="mb-8">
                                <span className="text-5xl font-bold">${plan.price}</span>
                                <span className="text-[var(--text-secondary)]">/month</span>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                                        <span className="text-[var(--text-secondary)]">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contact"
                                className={`block w-full text-center py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${plan.popular
                                    ? "bg-gradient-to-r from-violet-500 to-purple-500 text-white hover:shadow-lg hover:shadow-violet-500/25"
                                    : "glass text-white hover:bg-white/10"
                                    }`}
                            >
                                Get Started
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Custom plan */}
                <div className="max-w-2xl mx-auto mt-12 text-center reveal opacity-0 translate-y-8">
                    <div className="p-8 rounded-2xl glass">
                        <div className="flex items-center justify-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5 text-amber-400" />
                            <h3 className="text-lg font-semibold">Need a Custom Plan?</h3>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] mb-4">
                            We build custom campaigns for agencies, enterprises, and high-growth startups.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-medium"
                        >
                            Contact Us
                            <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section className="py-28 px-6 relative">
                <div className="divider-glow w-full absolute top-0" />
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16 reveal opacity-0 translate-y-8">
                        <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-3">
                            FAQ
                        </span>
                        <h2
                            className="text-4xl font-bold mb-4"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="rounded-xl glass overflow-hidden reveal opacity-0 translate-y-8"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <button
                                    onClick={() =>
                                        setOpenFaq(openFaq === index ? null : index)
                                    }
                                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/5 transition-colors"
                                >
                                    <span className="font-medium text-sm">{faq.q}</span>
                                    <ChevronDown
                                        className={`w-4 h-4 text-[var(--text-secondary)] transition-transform duration-300 shrink-0 ml-4 ${openFaq === index ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>
                                <div
                                    className={`transition-all duration-300 overflow-hidden ${openFaq === index
                                        ? "max-h-48 opacity-100"
                                        : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <p className="px-6 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}