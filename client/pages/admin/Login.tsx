import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { apiGet } from "@/lib/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Login failed");
      await apiGet("/api/auth/refresh", { method: "POST", credentials: "include" } as any);
      toast.success("Welcome back");
      navigate("/admin");
    } catch (e: any) {
      toast.error(e.message || "Login failed");
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="text-center mb-4 sr-only">Admin Login</div>
      <form onSubmit={onSubmit} className="rounded-2xl p-8 w-full max-w-sm bg-white shadow-[0_20px_50px_-20px_rgba(30,27,75,.3)] border border-gray-200">
        <h1 className="text-2xl font-bold mb-1">Admin Login</h1>
        <p className="text-sm text-muted-foreground mb-6">Use your admin credentials</p>
        <div className="space-y-3">
          <Input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <Input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          <Button type="submit" disabled={loading} className="w-full">{loading? "Signing in...":"Sign in"}</Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Default: admin@giftnova.app / admin123</p>
      </form>
    </div>
  );
}
