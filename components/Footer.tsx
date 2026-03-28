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
    { href: "/case-studies", label: "Case Studies" },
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
                        {/* Social links */}
                        <div className="flex gap-3">
                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/outrankvision/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[var(--text-secondary)] hover:text-[#E1306C] hover:border-[#E1306C]/30 transition-colors cursor-pointer group"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            {/* Facebook */}
                            <a
                                href="https://www.facebook.com/profile.php?id=61574387961096"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[var(--text-secondary)] hover:text-[#1877F2] hover:border-[#1877F2]/30 transition-colors cursor-pointer group"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/company/outrankvisions/?viewAsMember=true"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[var(--text-secondary)] hover:text-[#0A66C2] hover:border-[#0A66C2]/30 transition-colors cursor-pointer group"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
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
