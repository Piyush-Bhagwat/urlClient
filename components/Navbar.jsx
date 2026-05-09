"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="8" />
        <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
    </svg>
);

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="8" r="4" />
        <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
);

const LogoutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
    </svg>
);

const Navbar = ({ onSearch, onAddLink }) => {
    const { user, logout } = useAuth();
    const [searchValue, setSearchValue] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleSearch = (e) => {
        setSearchValue(e.target.value);
        onSearch?.(e.target.value);
    };

    return (
        <nav className="w-full border-b border-neutral-800 bg-neutral-950 px-6 py-3">
            <div className="max-w-6xl mx-auto flex items-center gap-4">

                {/* Logo */}
                <Link href="/dashboard" className="text-white font-semibold text-lg tracking-tight mr-2">
                    shorty<span className="text-neutral-500">.</span>
                </Link>

                {/* Search */}
                <div className="flex-1 flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 max-w-sm focus-within:border-neutral-600 transition-colors">
                    <span className="text-neutral-500">
                        <SearchIcon />
                    </span>
                    <input
                        type="text"
                        value={searchValue}
                        onChange={handleSearch}
                        placeholder="Search links..."
                        className="bg-transparent text-sm text-neutral-200 placeholder-neutral-600 outline-none w-full"
                    />
                </div>

                <div className="flex items-center gap-2 ml-auto">
                    {/* Add Link */}
                    <button
                        onClick={onAddLink}
                        className="flex items-center gap-2 bg-white text-neutral-950 text-sm font-medium px-3 py-2 rounded-lg hover:bg-neutral-200 transition-colors"
                    >
                        <PlusIcon />
                        Add Link
                    </button>

                    {/* User profile dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setDropdownOpen((p) => !p)}
                            className="flex items-center gap-2 text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 px-3 py-2 rounded-lg text-sm transition-colors"
                        >
                            <UserIcon />
                            <span className="text-neutral-300 max-w-[100px] truncate">{user?.displayName || user?.userName}</span>
                        </button>

                        {dropdownOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl z-50 overflow-hidden">
                                <div className="px-4 py-3 border-b border-neutral-800">
                                    <p className="text-sm text-white font-medium truncate">{user?.displayName}</p>
                                    <p className="text-xs text-neutral-500 truncate">@{user?.userName}</p>
                                </div>
                                <button
                                    onClick={() => { setDropdownOpen(false); logout(); }}
                                    className="flex items-center gap-2 w-full px-4 py-3 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                                >
                                    <LogoutIcon />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;