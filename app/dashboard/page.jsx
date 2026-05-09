"use client";

import { useState } from "react";
import { useUrls, useCreateUrl, useDeleteUrl, useUpdateUrl, useUrlQR } from "../hooks/useUrls";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";

// ── Icons ────────────────────────────────────────────────────────────────────

const CopyIcon = () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path strokeLinecap="round" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
);

const EditIcon = () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const QRIcon = () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <path strokeLinecap="round" d="M14 14h3v3h-3zm3 3h3v3h-3zm0-6h3v3h-3z" />
    </svg>
);

const ChainIcon = () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
);

const XIcon = () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const StatsIcon = () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

// ── QR Modal ─────────────────────────────────────────────────────────────────

const QRModal = ({ id, onClose }) => {
    const { data, isLoading } = useUrlQR(id);
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={onClose}>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-xs flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between w-full">
                    <p className="text-white text-sm font-medium">QR Code</p>
                    <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors"><XIcon /></button>
                </div>
                {isLoading ? (
                    <div className="w-8 h-8 rounded-full border-2 border-neutral-700 border-t-white animate-spin my-8" />
                ) : data?.qrCode ? (
                    <img src={data.qrCode} alt="QR Code" className="w-48 h-48 rounded-lg" />
                ) : (
                    <p className="text-neutral-500 text-sm">QR not available</p>
                )}
            </div>
        </div>
    );
};

// ── Edit Modal ────────────────────────────────────────────────────────────────

const EditModal = ({ url, onClose }) => {
    const { mutateAsync: updateUrl, isPending } = useUpdateUrl();
    const [form, setForm] = useState({ alias: url.alias || "", isActive: url.isActive ?? true });
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await updateUrl({ id: url._id, updates: form });
            onClose();
        } catch (err) {
            setError(err?.response?.data?.message || "Update failed.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={onClose}>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                    <p className="text-white font-medium">Edit Link</p>
                    <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors"><XIcon /></button>
                </div>
                {error && <div className="mb-4 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-neutral-400 text-xs font-medium uppercase tracking-wider">Alias</label>
                        <input
                            type="text"
                            value={form.alias}
                            onChange={(e) => setForm((p) => ({ ...p, alias: e.target.value }))}
                            className="bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-700 outline-none focus:border-neutral-600 transition-all"
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="text-neutral-400 text-sm">Active</label>
                        <button
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, isActive: !p.isActive }))}
                            className={`w-10 h-5 rounded-full transition-colors relative ${form.isActive ? "bg-white" : "bg-neutral-700"}`}
                        >
                            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-neutral-950 transition-all ${form.isActive ? "left-5" : "left-0.5"}`} />
                        </button>
                    </div>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="mt-1 w-full bg-white text-neutral-950 text-sm font-semibold py-2.5 rounded-lg hover:bg-neutral-200 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isPending ? <span className="w-4 h-4 rounded-full border-2 border-neutral-400 border-t-neutral-900 animate-spin" /> : "Save changes"}
                    </button>
                </form>
            </div>
        </div>
    );
};

// ── Add Link Modal ────────────────────────────────────────────────────────────

const AddLinkModal = ({ onClose }) => {
    const { mutateAsync: createUrl, isPending } = useCreateUrl();
    const [form, setForm] = useState({ alias: "", originalURL: "", expTime: "" });
    const [error, setError] = useState("");

    const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const payload = {
                alias: form.alias,
                originalURL: form.originalURL,
                ...(form.expTime && { expTime: new Date(form.expTime).getTime() }),
            };
            await createUrl(payload);
            onClose();
        } catch (err) {
            setError(err?.response?.data?.message || "Could not create link.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={onClose}>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                    <p className="text-white font-medium">Add New Link</p>
                    <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors"><XIcon /></button>
                </div>
                {error && <div className="mb-4 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-neutral-400 text-xs font-medium uppercase tracking-wider">Original URL</label>
                        <input name="originalURL" type="url" value={form.originalURL} onChange={handleChange} placeholder="https://example.com/long-url" required
                            className="bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-700 outline-none focus:border-neutral-600 transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-neutral-400 text-xs font-medium uppercase tracking-wider">Alias</label>
                        <input name="alias" type="text" value={form.alias} onChange={handleChange} placeholder="my-link" required
                            className="bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-700 outline-none focus:border-neutral-600 transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-neutral-400 text-xs font-medium uppercase tracking-wider">Expiry <span className="text-neutral-600 normal-case">(optional)</span></label>
                        <input name="expTime" type="datetime-local" value={form.expTime} onChange={handleChange}
                            className="bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-200 outline-none focus:border-neutral-600 transition-all" />
                    </div>
                    <button type="submit" disabled={isPending}
                        className="mt-1 w-full bg-white text-neutral-950 text-sm font-semibold py-2.5 rounded-lg hover:bg-neutral-200 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                        {isPending ? <span className="w-4 h-4 rounded-full border-2 border-neutral-400 border-t-neutral-900 animate-spin" /> : "Create link"}
                    </button>
                </form>
            </div>
        </div>
    );
};

// ── URL Card ──────────────────────────────────────────────────────────────────

const UrlCard = ({ url }) => {
    const { mutate: updateUrl } = useUpdateUrl();
    const [copied, setCopied] = useState(false);
    const [showQR, setShowQR] = useState(false);
    const [showEdit, setShowEdit] = useState(false);

    const shortUrl = `localhost:4000/${url.shortID}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(`http://${shortUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleToggle = () => {
        updateUrl({ id: url.shortID, updates: { isActive: !url.isActive } });
    };

    return (
        <>
            <div className={`bg-neutral-900 border rounded-xl p-4 flex flex-col gap-3 transition-all hover:border-neutral-700 ${url.isActive ? "border-neutral-800" : "border-neutral-800/50 opacity-60"}`}>

                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <ChainIcon />
                        <span className="text-white text-sm font-medium truncate">{url.shortID}</span>
                    </div>
                    {/* Toggle */}
                    <button onClick={handleToggle}
                        className={`shrink-0 w-9 h-5 rounded-full transition-colors relative ${url.isActive ? "bg-white" : "bg-neutral-700"}`}>
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-neutral-950 transition-all ${url.isActive ? "left-4" : "left-0.5"}`} />
                    </button>
                </div>

                {/* Original URL */}
                <p className="text-neutral-500 text-xs truncate">{url.originalURL}</p>

                {/* Short URL + copy */}
                <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2">
                    <span className="text-neutral-400 text-xs truncate flex-1">{shortUrl}</span>
                    <button onClick={handleCopy} className={`shrink-0 text-xs transition-colors ${copied ? "text-green-400" : "text-neutral-500 hover:text-white"}`}>
                        {copied ? "Copied!" : <CopyIcon />}
                    </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-1 border-t border-neutral-800">
                    <Link href={`/dashboard/${url.shortID}/stats`}
                        className="flex items-center gap-1.5 text-neutral-500 hover:text-white text-xs transition-colors px-2 py-1 rounded hover:bg-neutral-800">
                        <StatsIcon /> Stats
                    </Link>
                    <button onClick={() => setShowEdit(true)}
                        className="flex items-center gap-1.5 text-neutral-500 hover:text-white text-xs transition-colors px-2 py-1 rounded hover:bg-neutral-800">
                        <EditIcon /> Edit
                    </button>
                    <button onClick={() => setShowQR(true)}
                        className="flex items-center gap-1.5 text-neutral-500 hover:text-white text-xs transition-colors px-2 py-1 rounded hover:bg-neutral-800">
                        <QRIcon /> QR
                    </button>
                </div>
            </div>

            {showQR && <QRModal id={url._id} onClose={() => setShowQR(false)} />}
            {showEdit && <EditModal url={url} onClose={() => setShowEdit(false)} />}
        </>
    );
};

// ── Dashboard ─────────────────────────────────────────────────────────────────

export default function DashboardPage() {
    const [showAddModal, setShowAddModal] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useUrls({ page, limit: 20 });
    const urls = data?.urls || [];
    const totalPages = data?.totalPages || 1;

    const filtered = urls.filter(
        (u) =>
            u.alias?.toLowerCase().includes(search.toLowerCase()) ||
            u.originalURL?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-neutral-950">
                <Navbar onSearch={setSearch} onAddLink={() => setShowAddModal(true)} />

                <main className="max-w-6xl mx-auto px-6 py-8">

                    {/* Header */}
                    <div className="mb-6">
                        <h2 className="text-white text-xl font-semibold">Your Links</h2>
                        <p className="text-neutral-500 text-sm mt-1">
                            {filtered.length} link{filtered.length !== 1 ? "s" : ""}
                            {search ? ` matching "${search}"` : ""}
                        </p>
                    </div>

                    {/* States */}
                    {isLoading && (
                        <div className="flex items-center justify-center py-24">
                            <div className="w-6 h-6 rounded-full border-2 border-neutral-700 border-t-white animate-spin" />
                        </div>
                    )}

                    {isError && (
                        <div className="text-center py-24 text-neutral-500 text-sm">
                            Failed to load links. Try refreshing.
                        </div>
                    )}

                    {!isLoading && !isError && filtered.length === 0 && (
                        <div className="text-center py-24">
                            <p className="text-neutral-500 text-sm">
                                {search ? "No links match your search." : "No links yet. Create your first one!"}
                            </p>
                        </div>
                    )}

                    {/* Grid */}
                    {!isLoading && filtered.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((url) => (
                                <UrlCard key={url._id} url={url} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-3 mt-10">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="px-4 py-2 text-sm text-neutral-400 border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <span className="text-neutral-500 text-sm">{page} / {totalPages}</span>
                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="px-4 py-2 text-sm text-neutral-400 border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </main>

                {showAddModal && <AddLinkModal onClose={() => setShowAddModal(false)} />}
            </div>
        </ProtectedRoute>
    );
}