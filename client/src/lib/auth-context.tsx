import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  provider?: "google" | "facebook" | "email";
  role: "customer" | "chef" | "admin";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  oauthLogin: (provider: "google" | "facebook") => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("neon_bites_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Mock login
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    let role: "customer" | "chef" | "admin" = "customer";
    if (email.includes("chef")) role = "chef";
    if (email.includes("admin")) role = "admin";

    const mockUser: User = {
      id: Math.random().toString(),
      email,
      name: email.split("@")[0],
      provider: "email",
      role,
    };
    setUser(mockUser);
    localStorage.setItem("neon_bites_user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    // Mock signup
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockUser: User = {
      id: Math.random().toString(),
      email,
      name,
      provider: "email",
      role: "customer",
    };
    setUser(mockUser);
    localStorage.setItem("neon_bites_user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const oauthLogin = async (provider: "google" | "facebook") => {
    setIsLoading(true);
    // Mock OAuth login
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockUser: User = {
      id: Math.random().toString(),
      email: `user${Math.random().toString().slice(2, 6)}@${provider}.com`,
      name: provider === "google" ? "Google User" : "Facebook User",
      provider,
      avatar: `https://i.pravatar.cc/150?img=${Math.random() * 70 | 0}`,
      role: "customer",
    };
    setUser(mockUser);
    localStorage.setItem("neon_bites_user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("neon_bites_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        oauthLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
