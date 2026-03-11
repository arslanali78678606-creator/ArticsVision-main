"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Target, Eye, Heart, Award, Users, Globe, TrendingUp } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const values = [
    { icon: Target, title: "Results-Driven", desc: "Every campaign is measured by real ranking improvements and traffic growth." },
    { icon: Eye, title: "Transparency", desc: "Full visibility into your campaigns with live dashboards and detailed reporting." },
    { icon: Heart, title: "Quality First", desc: "We never compromise on placement quality. Only real authority sites with organic traffic." },
    { icon: Award, title: "Excellence", desc: "We strive for perfection in every piece of content and every backlink we build." },
];

const stats = [
    { value: 200, suffix: "+", label: "Brands Served" },
    { value: 5000, suffix: "+", label: "Links Built" },
    { value: 98, suffix: "%", label: "Client Retention" },
    { value: 15, suffix: "+", label: "Countries" },
];

const team = [
    { name: "Arslan Awan", role: "Founder & CEO", initials: "AW", photo: "/arslan-awan-v2.png", color: "from-cyan-500 to-blue-500", linkedin: "https://www.linkedin.com/in/arslan-awan-a4bb63251/", whatsapp: "https://wa.me/923358577528" },
    { name: "Asad Aly", role: "Head of Outreach", initials: "AA", photo: "/asad-aly.png", color: "from-violet-500 to-purple-500", linkedin: "https://www.linkedin.com/in/asad-ali-4ba67b16b/", whatsapp: "https://wa.me/393520545369" },
    { name: "Abdul Raheem Sheikh", role: "SEO Strategist", initials: "AR", photo: "/abdul-raheem-sheikh.jpg", color: "from-amber-500 to-orange-500", linkedin: "https://www.linkedin.com/in/abdulraheemsheikh", whatsapp: "https://wa.me/971525197681" },
    { name: "Esha Sheikh", role: "Content Lead", initials: "ES", photo: "/esha-sheikh.jpg", color: "from-emerald-500 to-teal-500", linkedin: "https://www.linkedin.com/in/esha-sheikh-419b95293", whatsapp: "https://wa.me/923458909553" },
];

export default function About() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("animate-fade-up"); entry.target.classList.remove("opacity-0", "translate-y-8"); } }); },
            { threshold: 0.1 }
        );
        document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="relative pt-40 pb-20 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-900)] via-[var(--navy-950)] to-[var(--navy-950)]" />
                <div className="absolute top-20 right-1/3 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <span className="inline-block text-sm font-semibold text-violet-400 uppercase tracking-wider mb-4">About Us</span>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Building <span className="gradient-text">Authority</span> Since Day One
                    </h1>
                    <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                        We are a premium SEO agency specializing in high-quality guest posting and white-hat backlink services for businesses worldwide.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="reveal opacity-0 translate-y-8">
                        <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-3">Our Mission</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Making SEO <span className="gradient-text">Transparent</span> and Effective
                        </h2>
                        <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                            OutRankVision was founded with a simple belief: link building should be transparent, quality-focused, and results-driven. Too many agencies cut corners with PBNs and spam — we do the opposite.
                        </p>
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                            Every backlink we build is manually outreached, quality-checked, and placed on real authority websites with genuine organic traffic. Our approach has helped 200+ brands achieve sustainable ranking growth.
                        </p>
                    </div>
                    <div className="reveal opacity-0 translate-y-8" style={{ animationDelay: "0.2s" }}>
                        <div className="relative rounded-2xl overflow-hidden glass p-2">
                            <Image src="/team-workspace.png" alt="OutRankVision team" width={600} height={400} className="rounded-xl w-full h-auto object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 px-6 relative">
                <div className="divider-glow w-full absolute top-0" />
                <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 reveal opacity-0 translate-y-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center p-6 rounded-2xl glass">
                            <div className="text-4xl font-bold gradient-text mb-2">
                                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 reveal opacity-0 translate-y-8">
                        <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-3">Our Values</span>
                        <h2 className="text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>What Drives Us</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <div key={i} className="group p-6 rounded-2xl glass hover:-translate-y-2 transition-all duration-300 reveal opacity-0 translate-y-8" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="w-11 h-11 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                                    <v.icon className="w-5 h-5 text-cyan-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-6 relative">
                <div className="divider-glow w-full absolute top-0" />
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 reveal opacity-0 translate-y-8">
                        <span className="inline-block text-sm font-semibold text-amber-400 uppercase tracking-wider mb-3">Our Team</span>
                        <h2 className="text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Meet the Experts</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((t, i) => (
                            <div key={i} className="group p-6 rounded-2xl glass text-center hover:-translate-y-2 transition-all duration-300 reveal opacity-0 translate-y-8" style={{ animationDelay: `${i * 0.1}s` }}>
                                {t.photo ? (
                                    <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden ring-2 ring-white/10 group-hover:scale-110 transition-transform duration-300">
                                        <Image src={t.photo} alt={t.name} width={80} height={80} className="w-full h-full object-cover object-top" />
                                    </div>
                                ) : (
                                    <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300`}>
                                        {t.initials}
                                    </div>
                                )}
                                <h3 className="font-semibold mb-1">{t.name}</h3>
                                <p className="text-sm text-[var(--text-secondary)] mb-4">{t.role}</p>
                                {/* Social links */}
                                <div className="flex items-center justify-center gap-3">
                                    {/* LinkedIn */}
                                    <a
                                        href={t.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0A66C2]/15 hover:bg-[#0A66C2]/30 border border-[#0A66C2]/30 hover:border-[#0A66C2]/60 transition-all duration-300 hover:scale-110"
                                        title="LinkedIn"
                                    >
                                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0A66C2]">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    {/* WhatsApp */}
                                    <a
                                        href={t.whatsapp}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#25D366]/15 hover:bg-[#25D366]/30 border border-[#25D366]/30 hover:border-[#25D366]/60 transition-all duration-300 hover:scale-110"
                                        title="WhatsApp"
                                    >
                                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25D366]">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-cyan-500/10" />
                <div className="absolute inset-0 bg-[var(--navy-950)]/80" />
                <div className="max-w-3xl mx-auto text-center relative z-10 reveal opacity-0 translate-y-8">
                    <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Ready to Work With Us?
                    </h2>
                    <p className="text-[var(--text-secondary)] mb-8">Start your journey to higher rankings today.</p>
                    <Link href="/contact" className="group inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-bold rounded-full text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1">
                        Get in Touch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>
        </>
    );
}