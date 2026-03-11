import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

function LogoMark({ size = 36 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="20" cy="26" r="14" stroke="#2dd4b0" strokeWidth="2.5" opacity="0.35" />
            <circle cx="20" cy="26" r="9" stroke="#2dd4b0" strokeWidth="2.5" opacity="0.6" />
            <circle cx="20" cy="26" r="4.5" fill="#2dd4b0" />
            <polyline points="14,20 20,12 27,16 35,6" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <polyline points="30,5 35,6 34,11" stroke="#f97316" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
    );
}

const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
];

const services = [
    "Guest Posting",
    "Niche Edits",
    "Link Building",
    "SEO Strategy",
    "Content Writing",
];

export default function Footer() {
    return (
        <footer className="relative bg-[var(--navy-950)] pt-20 pb-8 overflow-hidden">
            {/* Top gradient divider */}
            <div className="divider-glow w-full absolute top-0" />

            {/* Ambient glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2dd4b0]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f97316]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-5 group">
                            <LogoMark size={38} />
                            <span className="text-xl font-bold">
                                <span className="text-white">OutRank</span>
                                <span className="gradient-text">Vision</span>
                            </span>
                        </Link>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                            Premium SEO & Guest Posting agency helping brands grow with
                            high-authority backlinks and white-hat outreach strategies.
                        </p>
                        {/* Social links placeholder */}
                        <div className="flex gap-3">
                            {["X", "Li", "Ig"].map((icon) => (
                                <div
                                    key={icon}
                                    className="w-9 h-9 rounded-lg glass flex items-center justify-center text-xs text-[var(--text-secondary)] hover:text-[#2dd4b0] hover:border-[#2dd4b0]/30 transition-colors cursor-pointer"
                                >
                                    {icon}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--text-secondary)] hover:text-[#2dd4b0] transition-colors flex items-center gap-1 group"
                                    >
                                        {link.label}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li
                                    key={service}
                                    className="text-sm text-[var(--text-secondary)]"
                                >
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                            Contact
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-[#2dd4b0] mt-0.5 shrink-0" />
                                <span className="text-sm text-[var(--text-secondary)]">
                                    info.outrankvision@gmail.com
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-[#2dd4b0] mt-0.5 shrink-0" />
                                <span className="text-sm text-[var(--text-secondary)]">
                                    +39 352 054 5369
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-[#2dd4b0] mt-0.5 shrink-0" />
                                <span className="text-sm text-[var(--text-secondary)]">
                                    Bologna, Italy
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-[var(--glass-border)] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-[var(--text-secondary)]">
                        © 2026 OutRankVision. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <span className="text-xs text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer">
                            Privacy Policy
                        </span>
                        <span className="text-xs text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer">
                            Terms of Service
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
