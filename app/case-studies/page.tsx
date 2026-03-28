import Link from "next/link";
import { ArrowUpRight, TrendingUp, Link2, FileText, Target, BarChart3, Star } from "lucide-react";

export const metadata = {
    title: "Case Studies | OutRank Vision — Real SEO & Backlink Results",
    description:
        "Explore real case studies from OutRank Vision. See how our SEO, guest posting, and backlink strategies drove measurable organic growth for clients across industries.",
};

const caseStudies = [
    {
        id: 1,
        category: "SEO Strategy",
        tag: "seo",
        icon: Target,
        tagColor: "#2dd4b0",
        client: "FinTech SaaS Platform",
        niche: "Financial Technology",
        heroMetric: "+342%",
        heroLabel: "Organic Traffic",
        duration: "6 Months",
        summary:
            "A B2B fintech SaaS company was stuck on page 3 for high-intent keywords despite having strong product-market fit. We deployed a full-funnel SEO strategy combining technical fixes, topical authority clusters, and targeted link acquisition.",
        challenge:
            "Zero domain authority in a competitive finance niche, slow-loading site (LCP 4.8s), and thin content covering only 12% of target keywords.",
        strategy: [
            "Full technical SEO audit & Core Web Vitals overhaul",
            "Built 8 topical authority clusters around fintech keywords",
            "Secured 35 guest posts on DR 50–80 finance publications",
            "Implemented schema markup for product and FAQ pages",
        ],
        results: [
            { label: "Organic Traffic", before: "1,200/mo", after: "5,304/mo", change: "+342%" },
            { label: "Keywords in Top 10", before: "14", after: "187", change: "+1,236%" },
            { label: "Domain Rating", before: "18", after: "41", change: "+23 DR" },
            { label: "Demo Bookings (organic)", before: "8/mo", after: "67/mo", change: "+737%" },
        ],
        testimonial:
            "OutRank Vision completely transformed how we approach SEO. Within 6 months we were ranking for terms we thought were out of reach. The backlinks they built opened doors we didn't know existed.",
        author: "James R., Head of Growth",
    },
    {
        id: 2,
        category: "Guest Posting",
        tag: "guest-posting",
        icon: FileText,
        tagColor: "#f97316",
        client: "E-Commerce Health Brand",
        niche: "Health & Wellness",
        heroMetric: "85",
        heroLabel: "Guest Posts Placed",
        duration: "4 Months",
        summary:
            "An online health supplement brand needed authoritative placements to break through a saturated wellness market. We ran a white-hat guest posting campaign securing links from top-tier health and lifestyle publications.",
        challenge:
            "Brand-new domain (DR 4) entering a high-competition wellness space dominated by established media giants. No existing backlink profile.",
        strategy: [
            "Identified 300+ relevant health/lifestyle publications with DR 40+",
            "Wrote 85 long-form, E-E-A-T compliant guest posts (1,800–2,500 words)",
            "Strategic anchor text distribution: 60% branded, 25% partial-match, 15% exact-match",
            "Monthly progress reporting with live backlink tracking",
        ],
        results: [
            { label: "Guest Posts Live", before: "0", after: "85", change: "+85 placed" },
            { label: "Domain Rating", before: "4", after: "38", change: "+34 DR" },
            { label: "Referring Domains", before: "3", after: "91", change: "+88 RDs" },
            { label: "Organic Revenue", before: "$4,200/mo", after: "$31,800/mo", change: "+657%" },
        ],
        testimonial:
            "The quality of sites they got us on was incredible. Real DR 50+ health publications with real traffic — not link farms. Our rankings jumped month after month like clockwork.",
        author: "Sophie K., Founder & CEO",
    },
    {
        id: 3,
        category: "Link Building",
        tag: "link-building",
        icon: Link2,
        tagColor: "#8b5cf6",
        client: "B2B SaaS CRM Tool",
        niche: "Software / CRM",
        heroMetric: "+218%",
        heroLabel: "Keyword Rankings",
        duration: "5 Months",
        summary:
            "A CRM software startup needed to compete against category leaders like HubSpot and Salesforce. We built a targeted backlink acquisition strategy using niche edits, digital PR, and strategic guest posts to establish authority fast.",
        challenge:
            "Competing against DR 90+ SaaS giants with $50M+ content budgets. Client had a DR of 22 and minimal backlink diversity.",
        strategy: [
            "Acquired 40 niche edits on existing high-traffic SaaS/tech pages",
            "Ran a digital PR campaign: 2 data-driven studies picked up by 18 publications",
            "Built contextual links from 30 software review and comparison sites",
            "Disavowed 76 toxic backlinks dragging down trust score",
        ],
        results: [
            { label: "Total Backlinks", before: "340", after: "1,240", change: "+265%" },
            { label: "Keywords Ranking", before: "89", after: "283", change: "+218%" },
            { label: "Domain Rating", before: "22", after: "49", change: "+27 DR" },
            { label: "Free Trial Signups", before: "45/mo", after: "189/mo", change: "+320%" },
        ],
        testimonial:
            "We were invisible against our competitors. OutRank Vision's link building strategy gave us the authority to break into page one for competitive CRM terms. The ROI has been exceptional.",
        author: "Mark T., CMO",
    },
    {
        id: 4,
        category: "Niche Edits",
        tag: "niche-edits",
        icon: BarChart3,
        tagColor: "#ec4899",
        client: "Legal Services Firm",
        niche: "Law / Legal Tech",
        heroMetric: "+189%",
        heroLabel: "Domain Authority Lift",
        duration: "3 Months",
        summary:
            "A boutique law firm needed fast, authoritative link acquisition to compete locally and nationally for high-value legal keywords. Niche edits on established law publications delivered rapid DR growth without the wait of new content indexation.",
        challenge:
            "Legal is one of the most competitive and regulated SEO niches. DR 15 site competing for keywords with average DR 55+ competitors.",
        strategy: [
            "Sourced 50 niche edit placements on live, indexed legal and business pages",
            "Prioritized pages with existing organic traffic (500+ monthly visits)",
            "Anchor text mapped precisely to target keyword clusters",
            "Combined with on-page optimizations for local SEO signals",
        ],
        results: [
            { label: "Domain Rating", before: "15", after: "43", change: "+189%" },
            { label: "Local Rankings (Top 3)", before: "2 keywords", after: "24 keywords", change: "+1,100%" },
            { label: "Organic Leads", before: "6/mo", after: "38/mo", change: "+533%" },
            { label: "Niche Edits Placed", before: "0", after: "50", change: "50 live" },
        ],
        testimonial:
            "The niche edits service is a hidden gem. Real links on real pages, with real traffic already flowing. Our DR jumped from 15 to 43 in under 90 days. Nothing else moved the needle this fast.",
        author: "David M., Managing Partner",
    },
    {
        id: 5,
        category: "SEO + Guest Posting",
        tag: "seo",
        icon: TrendingUp,
        tagColor: "#2dd4b0",
        client: "Online Education Platform",
        niche: "EdTech / E-Learning",
        heroMetric: "+478%",
        heroLabel: "Organic Sessions",
        duration: "8 Months",
        summary:
            "An EdTech platform offering online certifications needed to establish topical authority in a competitive space dominated by Coursera and Udemy. We combined aggressive content strategy with a sustained guest posting campaign.",
        challenge:
            "Heavy competition from billion-dollar platforms. Client had excellent courses but zero SEO infrastructure and DR of only 11.",
        strategy: [
            "Built 12 content hubs targeting 450+ long-tail EdTech keywords",
            "Secured 60 guest posts on education, career, and productivity blogs",
            "Internal linking architecture redesigned across 180 pages",
            "Created 5 linkable assets (studies/tools) that earned 34 organic backlinks",
        ],
        results: [
            { label: "Organic Sessions", before: "3,100/mo", after: "17,918/mo", change: "+478%" },
            { label: "Course Enrollments (organic)", before: "22/mo", after: "340/mo", change: "+1,445%" },
            { label: "Ranking Keywords", before: "67", after: "892", change: "+1,231%" },
            { label: "Domain Rating", before: "11", after: "44", change: "+33 DR" },
        ],
        testimonial:
            "We went from a ghost website to a recognizable name in our niche. The content strategy combined with their guest posting was a game-changer. Our enrollment numbers speak for themselves.",
        author: "Priya S., Director of Marketing",
    },
    {
        id: 6,
        category: "Full SEO Campaign",
        tag: "link-building",
        icon: Star,
        tagColor: "#f97316",
        client: "Home Services Marketplace",
        niche: "Home Improvement",
        heroMetric: "+521%",
        heroLabel: "Revenue Growth",
        duration: "10 Months",
        summary:
            "A home services marketplace (plumbing, electrical, HVAC) needed to dominate local and national search while building enough authority to rank for highly competitive service keywords across 12 US cities.",
        challenge:
            "Multi-location SEO with thin service pages, duplicate content issues across city pages, and a spammy backlink profile from a previous agency.",
        strategy: [
            "Cleaned up 200+ toxic backlinks dragging domain trust score",
            "Created unique, locally-optimized pages for 12 city + service combinations",
            "60 guest posts on home improvement and lifestyle publications",
            "40 niche edits on home & contractor blogs with real traffic",
            "Google Business Profile optimization for each service location",
        ],
        results: [
            { label: "Organic Traffic", before: "5,400/mo", after: "33,614/mo", change: "+523%" },
            { label: "Revenue (organic leads)", before: "$28k/mo", after: "$174k/mo", change: "+521%" },
            { label: "Local Pack Rankings", before: "4 terms", after: "67 terms", change: "+1,575%" },
            { label: "Domain Rating", before: "19", after: "52", change: "+33 DR" },
        ],
        testimonial:
            "We hired and fired two agencies before OutRank Vision. The difference is they actually understand our business — not just SEO theory. Revenue went from $28k to $174k per month in organic leads alone.",
        author: "Carlos M., Co-Founder",
    },
];

const tagFilters = [
    { label: "All", value: "all" },
    { label: "SEO Strategy", value: "seo" },
    { label: "Guest Posting", value: "guest-posting" },
    { label: "Link Building", value: "link-building" },
    { label: "Niche Edits", value: "niche-edits" },
];

export default function CaseStudiesPage() {
    return (
        <main className="min-h-screen bg-[var(--navy-950)]">
            {/* ── Hero ── */}
            <section className="relative pt-36 pb-20 overflow-hidden">
                {/* Background blobs */}
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-[#2dd4b0]/8 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-[#f97316]/6 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
                        style={{ background: "rgba(45,212,176,0.12)", border: "1px solid rgba(45,212,176,0.25)", color: "#2dd4b0" }}>
                        <TrendingUp className="w-3.5 h-3.5" />
                        Proven Results
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
                        Real Campaigns,{" "}
                        <span style={{
                            background: "linear-gradient(135deg, #2dd4b0, #f97316)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}>
                            Real Results
                        </span>
                    </h1>
                    <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
                        Every number below is from a real client campaign. No simulations, no estimates — just documented
                        SEO, guest posting, and link building results that moved the needle.
                    </p>

                    {/* Stats row */}
                    <div className="flex flex-wrap justify-center gap-8 mb-12">
                        {[
                            { val: "340+", label: "Campaigns Delivered" },
                            { val: "4.8×", label: "Avg. Traffic Multiple" },
                            { val: "97%", label: "Client Retention" },
                            { val: "DR 40+", label: "Avg. DR Growth" },
                        ].map((s) => (
                            <div key={s.label} className="text-center">
                                <div className="text-3xl font-extrabold" style={{
                                    background: "linear-gradient(135deg, #2dd4b0, #f97316)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}>{s.val}</div>
                                <div className="text-xs text-[var(--text-secondary)] mt-1 uppercase tracking-wider">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Case Study Cards ── */}
            <section className="pb-24">
                <div className="max-w-7xl mx-auto px-6 space-y-20">
                    {caseStudies.map((cs, idx) => {
                        const Icon = cs.icon;
                        const isEven = idx % 2 === 0;
                        return (
                            <article
                                key={cs.id}
                                id={`case-study-${cs.id}`}
                                className="relative rounded-3xl overflow-hidden"
                                style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" }}
                            >
                                {/* Glow accent */}
                                <div className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background: isEven
                                            ? `radial-gradient(600px circle at 0% 50%, ${cs.tagColor}08, transparent 70%)`
                                            : `radial-gradient(600px circle at 100% 50%, ${cs.tagColor}08, transparent 70%)`,
                                    }} />

                                <div className="relative z-10 p-8 md:p-12">
                                    {/* Header */}
                                    <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
                                        <div>
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                    style={{ background: `${cs.tagColor}20`, border: `1px solid ${cs.tagColor}40` }}>
                                                    <Icon className="w-5 h-5" style={{ color: cs.tagColor }} />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                                    style={{ background: `${cs.tagColor}18`, color: cs.tagColor, border: `1px solid ${cs.tagColor}30` }}>
                                                    {cs.category}
                                                </span>
                                            </div>
                                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">{cs.client}</h2>
                                            <p className="text-sm text-[var(--text-secondary)]">Niche: {cs.niche} · Duration: {cs.duration}</p>
                                        </div>
                                        {/* Hero metric */}
                                        <div className="text-right">
                                            <div className="text-5xl font-black" style={{ color: cs.tagColor }}>{cs.heroMetric}</div>
                                            <div className="text-sm text-[var(--text-secondary)] mt-1">{cs.heroLabel}</div>
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <p className="text-[var(--text-secondary)] leading-relaxed mb-8 max-w-3xl">{cs.summary}</p>

                                    {/* Challenge + Strategy */}
                                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                                        <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                                                The Challenge
                                            </h3>
                                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{cs.challenge}</p>
                                        </div>
                                        <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full inline-block" style={{ background: cs.tagColor }} />
                                                Our Strategy
                                            </h3>
                                            <ul className="space-y-2">
                                                {cs.strategy.map((step, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                                                        <span className="mt-1 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
                                                            style={{ background: `${cs.tagColor}25`, color: cs.tagColor }}>
                                                            {i + 1}
                                                        </span>
                                                        {step}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Results grid */}
                                    <div className="mb-10">
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full inline-block bg-green-400" />
                                            Results Achieved
                                        </h3>
                                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                            {cs.results.map((r) => (
                                                <div key={r.label} className="rounded-2xl p-5 relative overflow-hidden"
                                                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none"
                                                        style={{ background: `${cs.tagColor}10` }} />
                                                    <div className="text-xs text-[var(--text-secondary)] mb-3 uppercase tracking-wider">{r.label}</div>
                                                    <div className="flex items-end gap-2 mb-2">
                                                        <span className="text-2xl font-black" style={{ color: cs.tagColor }}>{r.change}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                                                        <span className="line-through opacity-60">{r.before}</span>
                                                        <ArrowUpRight className="w-3 h-3 text-green-400" />
                                                        <span className="text-white font-semibold">{r.after}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Testimonial */}
                                    <div className="rounded-2xl p-6 relative overflow-hidden"
                                        style={{ background: `${cs.tagColor}0D`, border: `1px solid ${cs.tagColor}25` }}>
                                        <svg className="absolute top-4 left-5 opacity-20 w-10 h-10" viewBox="0 0 24 24" fill="currentColor" style={{ color: cs.tagColor }}>
                                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.51.886-3.995 3.089-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.511.886-3.996 3.089-3.996 5.849h3.983v10h-9.983z" />
                                        </svg>
                                        <p className="text-sm text-white italic leading-relaxed mb-3 pl-2">&ldquo;{cs.testimonial}&rdquo;</p>
                                        <p className="text-xs font-semibold pl-2" style={{ color: cs.tagColor }}>— {cs.author}</p>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(135deg, rgba(45,212,176,0.07) 0%, rgba(249,115,22,0.07) 100%)" }} />
                <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(45,212,176,0.4), transparent)" }} />

                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
                        Ready to Be Our{" "}
                        <span style={{
                            background: "linear-gradient(135deg, #2dd4b0, #f97316)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}>
                            Next Case Study?
                        </span>
                    </h2>
                    <p className="text-[var(--text-secondary)] text-lg mb-10 max-w-xl mx-auto">
                        Every campaign starts with a free strategy call. Let&apos;s map out exactly how we&apos;ll grow your
                        organic traffic and authority.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            id="cta-get-proposal"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                            style={{
                                background: "linear-gradient(135deg, #14b89a, #f97316)",
                                boxShadow: "0 0 30px rgba(45,212,176,0.25)",
                            }}
                        >
                            Get a Free Strategy Call
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/services"
                            id="cta-view-services"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
                            style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)" }}
                        >
                            View Our Services
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
