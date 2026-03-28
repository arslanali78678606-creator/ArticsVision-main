"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

/** OutRank Vision brand SVG — target eye + rising arrow */
function LogoMark({ size = 38 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            {/* Outer ring */}
            <circle cx="20" cy="26" r="14" stroke="#2dd4b0" strokeWidth="2.5" opacity="0.35" />
            {/* Middle ring */}
            <circle cx="20" cy="26" r="9" stroke="#2dd4b0" strokeWidth="2.5" opacity="0.6" />
            {/* Inner filled circle */}
            <circle cx="20" cy="26" r="4.5" fill="#2dd4b0" />
            {/* Rising arrow (orange) */}
            <polyline
                points="14,20 20,12 27,16 35,6"
                stroke="#f97316"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            {/* Arrow head */}
            <polyline
                points="30,5 35,6 34,11"
                stroke="#f97316"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    );
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "glass-strong py-3 shadow-lg shadow-black/30"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(45,212,176,0.4)]">
                        <LogoMark size={40} />
                    </div>
                    <span className="text-xl font-bold font-[family-name:var(--font-heading)] tracking-tight leading-none">
                        <span className="text-white">OutRank</span>
                        <span
                            style={{
                                background: "linear-gradient(135deg, #2dd4b0, #5ee8ca)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Vision
                        </span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg group ${pathname === link.href
                                ? "text-[#2dd4b0]"
                                : "text-[var(--text-secondary)] hover:text-white"
                                }`}
                        >
                            {link.label}
                            <span
                                className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${pathname === link.href
                                    ? "w-6"
                                    : "w-0 group-hover:w-6"
                                    }`}
                                style={{
                                    background: "linear-gradient(90deg, #2dd4b0, #f97316)",
                                }}
                            />
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="ml-4 px-5 py-2.5 text-sm font-semibold text-white rounded-full hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                        style={{
                            background: "linear-gradient(135deg, #14b89a, #f97316)",
                            boxShadow: "0 0 0 0 rgba(45,212,176,0)",
                        }}
                        onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 8px 25px rgba(45,212,176,0.3)")}
                        onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 0 rgba(45,212,176,0)")}
                    >
                        Get Proposal
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-400 ease-in-out overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="glass-strong mx-4 mt-3 rounded-2xl p-4 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${pathname === link.href
                                ? "text-[#2dd4b0] bg-[#2dd4b0]/10"
                                : "text-[var(--text-secondary)] hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="block mx-4 mt-3 px-4 py-3 text-center text-sm font-semibold text-white rounded-xl"
                        style={{ background: "linear-gradient(135deg, #14b89a, #f97316)" }}
                    >
                        Get Proposal
                    </Link>
                </div>
            </div>
        </nav>
    );
}
