"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Globe,
  Link2,
  BarChart3,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  Star,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
});

const services = [
  {
    icon: Globe,
    title: "Guest Posting",
    desc: "Authority placements on niche-relevant websites with real organic traffic and engaged audiences.",
    color: "from-[#2dd4b0] to-[#14b89a]",
    glow: "group-hover:shadow-[#2dd4b0]/20",
  },
  {
    icon: Link2,
    title: "Niche Edits",
    desc: "Contextual backlinks inserted into existing ranking articles for immediate authority transfer.",
    color: "from-[#f97316] to-[#ea650d]",
    glow: "group-hover:shadow-[#f97316]/20",
  },
  {
    icon: BarChart3,
    title: "SEO Strategy",
    desc: "Data-driven backlink growth strategy tailored to your business goals and competitive landscape.",
    color: "from-[#5ee8ca] to-[#2dd4b0]",
    glow: "group-hover:shadow-[#5ee8ca]/20",
  },
];

const caseStudies = [
  {
    niche: "SaaS Brand",
    dr: { from: 18, to: 54 },
    traffic: "+320%",
    keywords: 68,
    color: "from-[#2dd4b0] to-[#14b89a]",
  },
  {
    niche: "E-commerce Store",
    dr: { from: 22, to: 61 },
    traffic: "+410%",
    keywords: 95,
    color: "from-[#f97316] to-[#ea650d]",
  },
  {
    niche: "Local Business",
    dr: { from: 10, to: 38 },
    traffic: "+280%",
    keywords: 42,
    color: "from-[#5ee8ca] to-[#2dd4b0]",
  },
];

const trustedBy = [
  "TechCrunch",
  "Forbes",
  "Mashable",
  "Entrepreneur",
  "HubSpot",
  "Ahrefs",
  "Moz",
  "SEMrush",
];

const features = [
  {
    icon: Shield,
    title: "100% White-Hat",
    desc: "No PBNs. No spam. Only real authority websites with genuine traffic.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Efficient outreach with transparent reporting and quick delivery.",
  },
  {
    icon: Users,
    title: "Dedicated Manager",
    desc: "Personal account manager for every client, ensuring tailored strategies.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    desc: "Consistent ranking improvements backed by data and real case studies.",
  },
  {
    icon: Award,
    title: "Premium Sites Only",
    desc: "We publish exclusively on sites with DR 30+ and organic rankings.",
  },
  {
    icon: CheckCircle2,
    title: "Full Transparency",
    desc: "Live dashboards, detailed reports, and complete visibility into your campaign.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow SaaS",
    quote:
      "OutRankVision doubled our organic traffic in just 4 months. Their quality of placements is unmatched.",
    stars: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Founder, ShopVibe",
    quote:
      "The niche edits strategy was a game-changer. We hit page 1 for 95+ keywords within 6 months.",
    stars: 5,
  },
  {
    name: "Amelia Watson",
    role: "Marketing Director, LocalPro",
    quote:
      "Professional, transparent, and results-driven. Best link building agency we've worked with.",
    stars: 5,
  },
];

export default function Home() {
  const sectionsRef = useRef<HTMLElement[]>([]);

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

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <HeroScene />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy-950)]/40 via-transparent to-[var(--navy-950)] z-[1]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--navy-950)] to-transparent z-[1]" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#2dd4b0] mb-8 animate-fade-up">
            <Zap className="w-4 h-4" />
            <span>Trusted by 200+ brands worldwide</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] mb-8 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Scale Your Rankings
            <br />
            <span className="gradient-text">With Authority</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-[var(--text-secondary)] mb-12 leading-relaxed">
            OutRankVision delivers premium white-hat guest posting campaigns on
            real traffic websites to help brands grow organically and safely.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-[#2dd4b0]/25 transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #14b89a, #f97316)' }}
            >
              Get Free Proposal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              View Case Studies
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { value: 200, suffix: "+", label: "Brands Served" },
              { value: 5000, suffix: "+", label: "Links Built" },
              { value: 98, suffix: "%", label: "Client Retention" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRUSTED BY MARQUEE ============ */}
      <section className="py-12 border-y border-[var(--glass-border)] overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...trustedBy, ...trustedBy].map((brand, i) => (
            <span
              key={i}
              className="mx-12 text-lg font-semibold text-[var(--text-secondary)]/40 uppercase tracking-widest"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="py-28 px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 reveal opacity-0 translate-y-8">
            <span className="inline-block text-sm font-semibold text-[#2dd4b0] uppercase tracking-wider mb-3">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Our Core Services
            </h2>
            <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
              Premium link building solutions designed for sustainable growth
              and long-term ranking stability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl glass hover:shadow-2xl ${service.glow} transition-all duration-500 hover:-translate-y-2 reveal opacity-0 translate-y-8`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-6">
                  <Link
                    href="/services"
                    className={`text-sm text-[#2dd4b0] hover:text-[#5ee8ca] inline-flex items-center gap-1 group/link`}
                  >
                    Learn More
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED IMAGE ============ */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto reveal opacity-0 translate-y-8">
          <div className="relative rounded-3xl overflow-hidden glass p-2">
            <Image
              src="/seo-network.png"
              alt="SEO Network Visualization showing interconnected backlink strategy"
              width={1200}
              height={600}
              className="rounded-2xl w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-950)] via-transparent to-transparent rounded-2xl" />
          </div>
        </div>
      </section>

      {/* ============ CASE STUDIES ============ */}
      <section className="py-28 px-6 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 reveal opacity-0 translate-y-8">
            <span className="inline-block text-sm font-semibold text-[#f97316] uppercase tracking-wider mb-3">
              Proven Results
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Real Client Results
            </h2>
            <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
              Proven SEO growth through strategic guest posting campaigns.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((cs, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl glass hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 reveal opacity-0 translate-y-8"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${cs.color} text-white mb-6`}
                >
                  {cs.niche}
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-[var(--text-secondary)] mb-1">
                      Domain Rating
                    </div>
                    <div className="text-2xl font-bold">
                      DR <AnimatedCounter end={cs.dr.from} /> →{" "}
                      <span className="gradient-text">
                        <AnimatedCounter end={cs.dr.to} />
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[var(--text-secondary)] mb-1">
                      Traffic Growth
                    </div>
                    <div className="text-2xl font-bold text-green-400">
                      {cs.traffic}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[var(--text-secondary)] mb-1">
                      Page 1 Keywords
                    </div>
                    <div className="text-2xl font-bold">
                      <AnimatedCounter end={cs.keywords} suffix=" keywords" />
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1 text-sm text-[#2dd4b0] hover:text-[#5ee8ca] group/link"
                >
                  View Full Case Study
                  <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-28 px-6 relative">
        <div className="divider-glow w-full absolute top-0" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 reveal opacity-0 translate-y-8">
            <span className="inline-block text-sm font-semibold text-[#2dd4b0] uppercase tracking-wider mb-3">
              Why OutRankVision
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Built for Results
            </h2>
            <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
              We combine quality, speed, and transparency to deliver
              link building campaigns that actually move rankings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl glass hover:bg-[var(--glass-bg)] transition-all duration-300 reveal opacity-0 translate-y-8"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-11 h-11 rounded-lg bg-[#2dd4b0]/10 flex items-center justify-center mb-4 group-hover:bg-[#2dd4b0]/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-[#2dd4b0]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-28 px-6 relative">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 reveal opacity-0 translate-y-8">
            <span className="inline-block text-sm font-semibold text-[#f97316] uppercase tracking-wider mb-3">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl glass relative reveal opacity-0 translate-y-8"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-[#f97316] fill-[#f97316]"
                    />
                  ))}
                </div>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: 'linear-gradient(135deg, #2dd4b0, #f97316)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2dd4b0]/8 via-[#f97316]/8 to-[#2dd4b0]/8" />
        <div className="absolute inset-0 bg-[var(--navy-950)]/80" />
        <div className="divider-glow w-full absolute top-0" />

        <div className="max-w-4xl mx-auto text-center relative z-10 reveal opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to{" "}
            <span className="gradient-text">Dominate</span> Search Results?
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
            Let&apos;s build high-quality backlinks that move your rankings and
            drive sustainable organic growth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-10 py-5 text-white font-bold rounded-full text-lg hover:shadow-xl hover:shadow-[#2dd4b0]/25 transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #14b89a, #f97316)' }}
            >
              Start Your Campaign
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-10 py-5 glass text-white font-semibold rounded-full text-lg hover:bg-white/10 transition-all duration-300"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}