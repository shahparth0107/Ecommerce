import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'customer' | 'admin' | 'super-admin';
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (token: string, user: User) => void;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hydrate user state if token exists
        const initAuth = async () => {
            if (token) {
                try {
                    // Ideally we should have a /auth/me endpoint.
                    // For now, we decode or trust the frontend state persistence if we had it.
                    // But since we don't have persistent user data in local storage (only token), 
                    // we might need to fetch user details.
                    // For MVP, we will assume if token exists, we are somewhat logged in, 
                    // but better to fetch profile.

                    // IMPORTANT: We need an endpoint to get user details! 
                    // But currently we don't have one. 
                    // I will check if I can decode the token or if I should add /auth/me.
                    // The token contains { userId, role }.

                    // Let's rely on login setting the user state for now. 
                    // If page refresh happens, we lose 'user' object but keep 'token'.
                    // This is a known limitation. I should probably persist user to localStorage too or implement /auth/me.

                    const storedUser = localStorage.getItem('user');
                    if (storedUser) {
                        setUser(JSON.parse(storedUser));
                    }
                } catch (error) {
                    logout();
                }
            }
            setIsLoading(false);
        };
        initAuth();
    }, []);

    const login = (newToken: string, newUser: User) => {
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
