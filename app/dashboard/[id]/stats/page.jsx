"use client";

import { useState } from "react";
import { use } from "react";
import Link from "next/link";
import { useUrlStats } from "@/app/hooks/useUrls";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";


// ── Icons ─────────────────────────────────────────────────────────────────────

const CopyIcon = () => (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="9" y="9" width="13" height="13" rx="2" /><path strokeLinecap="round" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
);

const BackIcon = () => (
    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M19 12H5m7-7l-7 7 7 7" />
    </svg>
);

const ExternalIcon = () => (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6m4-3h6m0 0v6m0-6L10 14" />
    </svg>
);

// ── Helpers ───────────────────────────────────────────────────────────────────

const fmt = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const isExpired = (dateStr) => dateStr && new Date(dateStr) < new Date();

// ── Bar Chart (no dependency) ─────────────────────────────────────────────────

const ClicksChart = ({ data }) => {
    if (!data || data.length === 0) {
        return <p className="text-neutral-600 text-sm text-center py-8">No click data yet.</p>;
    }

    const max = Math.max(...data.map((d) => d.count), 1);

    return (
        <div className="flex items-end gap-1.5 h-32 w-full">
            {data.map((d) => {
                const height = Math.max((d.count / max) * 100, 4);
                return (
                    <div key={d._id} className="flex-1 flex flex-col items-center gap-1 group relative">
                        {/* Tooltip */}
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-neutral-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                            {d.count} click{d.count !== 1 ? "s" : ""}
                        </div>
                        <div
                            className="w-full bg-white/20 hover:bg-white/40 rounded-sm transition-colors"
                            style={{ height: `${height}%` }}
                        />
                        <span className="text-neutral-600 text-[10px] truncate w-full text-center">
                            {d._id?.slice(5)}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

// ── Stat Card ─────────────────────────────────────────────────────────────────

const StatCard = ({ label, value, sub }) => (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex flex-col gap-1">
        <p className="text-neutral-500 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-white text-2xl font-semibold">{value}</p>
        {sub && <p className="text-neutral-600 text-xs">{sub}</p>}
    </div>
);

// ── Referrer / Country Row ────────────────────────────────────────────────────

const BarRow = ({ label, count, max }) => {
    const pct = max > 0 ? Math.round((count / max) * 100) : 0;
    return (
        <div className="flex items-center gap-3">
            <span className="text-neutral-400 text-sm w-28 truncate shrink-0">{label || "Unknown"}</span>
            <div className="flex-1 bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-white h-full rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-neutral-400 text-sm w-8 text-right shrink-0">{count}</span>
        </div>
    );
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function StatsPage({ params }) {
    const { id } = use(params);
    const { data: stats, isLoading, isError } = useUrlStats(id);
    const [copied, setCopied] = useState(false);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-neutral-950">
                <Navbar />

                <main className="max-w-5xl mx-auto px-6 py-8">

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 mb-6">
                        <Link href="/dashboard" className="flex items-center gap-1.5 text-neutral-500 hover:text-white text-sm transition-colors">
                            <BackIcon /> Dashboard
                        </Link>
                        <span className="text-neutral-700">/</span>
                        <span className="text-neutral-400 text-sm truncate">{stats?.shortID || id}</span>
                    </div>

                    {isLoading && (
                        <div className="flex items-center justify-center py-32">
                            <div className="w-6 h-6 rounded-full border-2 border-neutral-700 border-t-white animate-spin" />
                        </div>
                    )}

                    {isError && (
                        <div className="text-center py-32 text-neutral-500 text-sm">Failed to load stats.</div>
                    )}

                    {stats && !isLoading && (
                        <div className="flex flex-col gap-6">

                            {/* Hero card */}
                            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
                                <div className="flex flex-col lg:flex-row gap-6">

                                    {/* Left — link info */}
                                    <div className="flex-1 flex flex-col gap-3">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h1 className="text-white text-xl font-semibold">
                                                {stats.alias || stats.shortID}
                                            </h1>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${stats.isActive
                                                    ? "bg-green-500/10 text-green-400 border-green-500/20"
                                                    : "bg-neutral-800 text-neutral-500 border-neutral-700"
                                                }`}>
                                                {stats.isActive ? "Active" : "Inactive"}
                                            </span>
                                            {isExpired(stats.expiresAt) && (
                                                <span className="text-xs px-2 py-0.5 rounded-full font-medium border bg-red-500/10 text-red-400 border-red-500/20">
                                                    Expired
                                                </span>
                                            )}
                                        </div>

                                        {/* Original URL */}
                                        <a href={stats.originalURL} target="_blank" rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-neutral-400 hover:text-white text-sm transition-colors group w-fit">
                                            <span className="truncate max-w-xs">{stats.originalURL}</span>
                                            <ExternalIcon />
                                        </a>

                                        {/* Short URL + copy */}
                                        <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 w-fit">
                                            <span className="text-neutral-300 text-sm">{stats.shortURL}</span>
                                            <button onClick={() => handleCopy(stats.shortURL)}
                                                className={`text-xs transition-colors shrink-0 ${copied ? "text-green-400" : "text-neutral-500 hover:text-white"}`}>
                                                {copied ? "Copied!" : <CopyIcon />}
                                            </button>
                                        </div>

                                        {/* Meta row */}
                                        <div className="flex items-center gap-4 flex-wrap mt-1">
                                            <span className="text-neutral-600 text-xs">Created {fmt(stats.createdAt)}</span>
                                            <span className="text-neutral-700 text-xs">•</span>
                                            <span className="text-neutral-600 text-xs">
                                                {stats.expiresAt ? `Expires ${fmt(stats.expiresAt)}` : "No expiration"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Right — QR */}
                                    {stats.qr && (
                                        <div className="flex flex-col items-center gap-2 shrink-0">
                                            <img src={stats.qr} alt="QR Code" className="w-28 h-28 rounded-lg border border-neutral-800" />
                                            <a href={stats.qr} download={`qr-${stats.shortID}.png`}
                                                className="text-xs text-neutral-500 hover:text-white transition-colors">
                                                Download QR
                                            </a>
                                        </div>
                                    )}

                                </div>
                            </div>

                            {/* Stat cards */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <StatCard label="Total Clicks" value={stats.totalClicks ?? 0} />
                                <StatCard label="Status" value={stats.isActive ? "Active" : "Inactive"} />
                                <StatCard label="Created" value={fmt(stats.createdAt)} />
                                <StatCard
                                    label="Expires"
                                    value={stats.expiresAt ? fmt(stats.expiresAt) : "Never"}
                                    sub={isExpired(stats.expiresAt) ? "Already expired" : undefined}
                                />
                            </div>

                            {/* Clicks chart + Referrers */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                                {/* Clicks over time */}
                                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
                                    <p className="text-white text-sm font-medium">Clicks over time</p>
                                    <ClicksChart data={stats.clicksPerDay} />
                                </div>

                                {/* Top Referrers */}
                                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
                                    <p className="text-white text-sm font-medium">Top Referrers</p>
                                    {stats.topReferrers?.length > 0 ? (
                                        <div className="flex flex-col gap-3">
                                            {stats.topReferrers.map((r) => (
                                                <BarRow
                                                    key={r._id}
                                                    label={r._id}
                                                    count={r.count}
                                                    max={stats.topReferrers[0].count}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-neutral-600 text-sm">No referrer data yet.</p>
                                    )}
                                </div>

                            </div>

                            {/* Top Countries */}
                            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
                                <p className="text-white text-sm font-medium">Top Countries</p>
                                {stats.topCountries?.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {stats.topCountries.map((c) => (
                                            <BarRow
                                                key={c._id}
                                                label={c._id}
                                                count={c.count}
                                                max={stats.topCountries[0].count}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-neutral-600 text-sm">No country data yet.</p>
                                )}
                            </div>

                        </div>
                    )}
                </main>
            </div>
        </ProtectedRoute>
    );
}