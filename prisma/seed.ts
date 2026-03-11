import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding database...");

    // Seed Services
    await prisma.service.createMany({
        data: [
            {
                title: "Guest Posting Campaigns",
                description: "We secure placements on real traffic websites within your niche. Every backlink is manually outreached and quality-checked for maximum impact.",
                features: JSON.stringify(["DR 30+ to DR 90+ Sites", "Manual Outreach Only", "Niche Relevant Content", "Permanent DoFollow Links", "Real Traffic Verification", "Full Reporting"]),
                icon: "Globe",
                image: "/seo-network.png",
                order: 1,
            },
            {
                title: "Niche Edits",
                description: "Get contextual backlinks placed into already ranking articles. Faster results with existing authority pages — the smartest way to build links.",
                features: JSON.stringify(["Contextual Anchor Placement", "Existing Traffic Pages", "SEO-Safe Strategy", "Editorial Placement", "Natural Link Profile"]),
                icon: "Link2",
                image: "/team-workspace.png",
                order: 2,
            },
            {
                title: "SEO Strategy & Consulting",
                description: "Comprehensive SEO strategy including competitive analysis, keyword research, and custom link building roadmaps tailored to your goals.",
                features: JSON.stringify(["Competitive Gap Analysis", "Keyword Mapping", "Link Velocity Planning", "Monthly Strategy Calls", "ROI Forecasting"]),
                icon: "BarChart3",
                image: "/seo-network.png",
                order: 3,
            },
            {
                title: "Content Writing",
                description: "SEO-optimized, engaging content written by native English speakers. Every article is tailored to your niche and designed to earn links naturally.",
                features: JSON.stringify(["Native English Writers", "SEO-Optimized Structure", "Original Research & Data", "Unlimited Revisions", "Copyscape Verified"]),
                icon: "FileText",
                image: "/team-workspace.png",
                order: 4,
            },
        ],
    });

    // Seed Pricing Plans
    await prisma.pricingPlan.createMany({
        data: [
            {
                name: "Starter",
                price: 299,
                description: "Perfect for new websites looking to build their first authority.",
                features: JSON.stringify(["5 Guest Posts / month", "DR 30+ Websites", "Basic Anchor Strategy", "Monthly Report", "Email Support"]),
                popular: false,
                order: 1,
            },
            {
                name: "Growth",
                price: 799,
                description: "Ideal for scaling businesses ready to accelerate organic growth.",
                features: JSON.stringify(["15 Guest Posts / month", "DR 50+ Websites", "Advanced Anchor Mix", "Niche Edit Add-ons", "Live Reporting Dashboard", "Priority Support", "Strategy Calls"]),
                popular: true,
                order: 2,
            },
            {
                name: "Authority",
                price: 1499,
                description: "Enterprise-grade link building for brands that demand the best.",
                features: JSON.stringify(["30 Guest Posts / month", "DR 70+ Premium Sites", "Full SEO Strategy", "Dedicated Account Manager", "Custom Content Writing", "Competitor Analysis", "24/7 Slack Support", "Quarterly Reviews"]),
                popular: false,
                order: 3,
            },
        ],
    });

    // Seed Testimonials
    await prisma.testimonial.createMany({
        data: [
            {
                name: "Sarah Chen",
                role: "CEO, TechFlow SaaS",
                quote: "Silvermark Digital doubled our organic traffic in just 4 months. Their quality of placements is unmatched.",
                stars: 5,
                order: 1,
            },
            {
                name: "Marcus Rodriguez",
                role: "Founder, ShopVibe",
                quote: "The niche edits strategy was a game-changer. We hit page 1 for 95+ keywords within 6 months.",
                stars: 5,
                order: 2,
            },
            {
                name: "Amelia Watson",
                role: "Marketing Director, LocalPro",
                quote: "Professional, transparent, and results-driven. Best link building agency we've worked with.",
                stars: 5,
                order: 3,
            },
        ],
    });

    // Seed Case Studies
    await prisma.caseStudy.createMany({
        data: [
            { niche: "SaaS Brand", drFrom: 18, drTo: 54, traffic: "+320%", keywords: 68, order: 1 },
            { niche: "E-commerce Store", drFrom: 22, drTo: 61, traffic: "+410%", keywords: 95, order: 2 },
            { niche: "Local Business", drFrom: 10, drTo: 38, traffic: "+280%", keywords: 42, order: 3 },
        ],
    });

    console.log("✅ Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error("❌ Seed error:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
