import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";

export type CurrentUser = { id: string; name: string; email: string; role: string } | null;

const AuthContext = createContext<{ user: CurrentUser; isLoading: boolean }>({ user: null, isLoading: true });

export function useAuth() { return useContext(AuthContext); }

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const q = useQuery({ queryKey: ["me"], queryFn: () => apiGet<CurrentUser>("/api/me"), retry: false });
  return <AuthContext.Provider value={{ user: q.data ?? null, isLoading: q.isLoading }}>{children}</AuthContext.Provider>;
}
