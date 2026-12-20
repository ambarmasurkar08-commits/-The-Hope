// ========================================
// THE HOPE 2.0 — AUTHENTICATION
// Frontend-only demo auth using localStorage.
// Passwords are SHA-256 hashed before storage.
// NOTE: For production, replace this with a real
// backend (e.g. PHP/MySQL or Node + JWT).
// ========================================

const HopeAuth = (() => {
    const USERS_KEY = "thehope_users";
    const SESSION_KEY = "thehope_session";

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    // Hash a password with SHA-256 so plain text
    // passwords are never stored in the browser.
    async function hashPassword(password) {
        if (window.crypto && crypto.subtle) {
            const data = new TextEncoder().encode(password);
            const buffer = await crypto.subtle.digest("SHA-256", data);
            return Array.from(new Uint8Array(buffer))
                .map(byte => byte.toString(16).padStart(2, "0"))
                .join("");
        }
        // Fallback for very old browsers (demo only)
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            hash = (hash << 5) - hash + password.charCodeAt(i);
            hash |= 0;
        }
        return "fallback-" + hash;
    }

    async function signUp(name, email, password) {
        email = email.trim().toLowerCase();
        const users = getUsers();

        if (users.some(user => user.email === email)) {
            throw new Error("An account with this email already exists. Try signing in.");
        }

        const user = {
            name: name.trim(),
            email,
            passwordHash: await hashPassword(password),
            createdAt: new Date().toISOString()
        };

        users.push(user);
        saveUsers(users);
        startSession(user);
        return user;
    }

    async function signIn(email, password) {
        email = email.trim().toLowerCase();
        const user = getUsers().find(u => u.email === email);

        if (!user || user.passwordHash !== await hashPassword(password)) {
            throw new Error("Email or password is incorrect. Please try again.");
        }

        startSession(user);
        return user;
    }

    function startSession(user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
            name: user.name,
            email: user.email,
            signedInAt: new Date().toISOString()
        }));
    }

    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem(SESSION_KEY));
        } catch {
            return null;
        }
    }

    function logout() {
        localStorage.removeItem(SESSION_KEY);
    }

    // Check-in history is stored per user, so each
    // account sees only its own mood history.
    function historyKey() {
        const user = getCurrentUser();
        return "thehope_history_" + (user ? user.email : "guest");
    }

    function getHistory() {
        try {
            return JSON.parse(localStorage.getItem(historyKey())) || [];
        } catch {
            return [];
        }
    }

    function saveCheckIn(entry) {
        const history = getHistory();
        history.push(entry);
        localStorage.setItem(historyKey(), JSON.stringify(history));
        return history;
    }

    return { signUp, signIn, getCurrentUser, logout, getHistory, saveCheckIn };
})();
