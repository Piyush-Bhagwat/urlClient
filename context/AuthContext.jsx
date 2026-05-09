"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, registerUser } from "../app/api/auth.api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const router = useRouter();
    const [user, setUser] = useState(null);     // { _id, userName, email, displayName }
    const [loading, setLoading] = useState(true); // true while hydrating from localStorage

    // Hydrate user from localStorage on first load
    useEffect(() => {
        try {
            const token = localStorage.getItem("token");
            const storedUser = localStorage.getItem("user");
            if (token && storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        } finally {
            setLoading(false);
        }
    }, []);

    const login = async ({ userName, password }) => {
        const res = await loginUser({ userName, password });
        const { token, _id, email, displayName } = res.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({ _id, userName, email, displayName }));
        setUser({ _id, userName, email, displayName });

        router.push("/dashboard");
    };

    const register = async ({ displayName, userName, email, password }) => {
        const res = await registerUser({ displayName, userName, email, password });
        const { token, _id } = res.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({ _id, userName, email, displayName }));
        setUser({ _id, userName, email, displayName });

        router.push("/dashboard");
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        router.push("/login");
    };

    const data = { user, loading, login, register, logout };
    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}; 