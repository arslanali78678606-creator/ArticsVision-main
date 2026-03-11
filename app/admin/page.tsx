"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, MessageSquare, Users, BarChart3, Eye, Trash2 } from "lucide-react";

interface ContactSubmission {
    id: number;
    name: string;
    email: string;
    website: string | null;
    budget: string | null;
    message: string;
    createdAt: string;
    read: boolean;
}

interface Subscriber {
    id: number;
    email: string;
    subscribedAt: string;
    active: boolean;
}

export default function AdminDashboard() {
    const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
    const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
    const [activeTab, setActiveTab] = useState<"submissions" | "subscribers">("submissions");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [subRes, newsRes] = await Promise.all([
                    fetch("/api/contact"),
                    fetch("/api/newsletter"),
                ]);
                const subs = await subRes.json();
                const news = await newsRes.json();
                setSubmissions(Array.isArray(subs) ? subs : []);
                setSubscribers(Array.isArray(news) ? news : []);
            } catch (e) {
                console.error("Failed to fetch admin data:", e);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    const stats = [
        { icon: MessageSquare, label: "Total Submissions", value: submissions.length, color: "from-cyan-500 to-blue-500" },
        { icon: Mail, label: "Subscribers", value: subscribers.length, color: "from-violet-500 to-purple-500" },
        { icon: Eye, label: "Unread", value: submissions.filter((s) => !s.read).length, color: "from-amber-500 to-orange-500" },
    ];

    return (
        <div className="pt-28 pb-16 px-6 min-h-screen">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
                            <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Admin Dashboard
                        </h1>
                    </div>
                    <p className="text-[var(--text-secondary)] text-sm">
                        Manage contact submissions and newsletter subscribers.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-3 gap-4 mb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className="p-6 rounded-xl glass">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold">{loading ? "..." : stat.value}</div>
                                    <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    {(["submissions", "subscribers"] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                                    ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white"
                                    : "glass text-[var(--text-secondary)] hover:text-white"
                                }`}
                        >
                            {tab === "submissions" ? "Contact Submissions" : "Newsletter Subscribers"}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {loading ? (
                    <div className="text-center py-20 text-[var(--text-secondary)]">Loading...</div>
                ) : activeTab === "submissions" ? (
                    <div className="space-y-3">
                        {submissions.length === 0 ? (
                            <div className="text-center py-16 glass rounded-xl">
                                <MessageSquare className="w-10 h-10 text-[var(--text-secondary)] mx-auto mb-3" />
                                <p className="text-[var(--text-secondary)]">No submissions yet.</p>
                            </div>
                        ) : (
                            submissions.map((sub) => (
                                <div key={sub.id} className="p-5 rounded-xl glass">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="font-semibold">{sub.name}</span>
                                                {!sub.read && (
                                                    <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-full">New</span>
                                                )}
                                            </div>
                                            <div className="text-sm text-[var(--text-secondary)] space-y-1">
                                                <p>📧 {sub.email}</p>
                                                {sub.website && <p>🌐 {sub.website}</p>}
                                                {sub.budget && <p>💰 {sub.budget}</p>}
                                                <p className="mt-2 text-[var(--text-primary)]">{sub.message}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs text-[var(--text-secondary)] whitespace-nowrap">
                                            {new Date(sub.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {subscribers.length === 0 ? (
                            <div className="text-center py-16 glass rounded-xl">
                                <Mail className="w-10 h-10 text-[var(--text-secondary)] mx-auto mb-3" />
                                <p className="text-[var(--text-secondary)]">No subscribers yet.</p>
                            </div>
                        ) : (
                            <div className="glass rounded-xl overflow-hidden">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-[var(--glass-border)]">
                                            <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase">#</th>
                                            <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase">Email</th>
                                            <th className="px-5 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {subscribers.map((sub, i) => (
                                            <tr key={sub.id} className="border-b border-[var(--glass-border)] last:border-0">
                                                <td className="px-5 py-3 text-sm">{i + 1}</td>
                                                <td className="px-5 py-3 text-sm">{sub.email}</td>
                                                <td className="px-5 py-3 text-sm text-[var(--text-secondary)]">
                                                    {new Date(sub.subscribedAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
