import { useState, useEffect } from "react";

/**
 * Global user state (persistent)
 * This mimics a lightweight auth system
 */
export function useUserStore() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("levelup_user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (name) => {
        const userData = {
            name,
            joinedAt: new Date().toISOString(),
        };
        localStorage.setItem("levelup_user", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("levelup_user");
        setUser(null);
    };

    return { user, login, logout };
}