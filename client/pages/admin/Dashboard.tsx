import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, Boxes, LogOut } from "lucide-react";
import { AuthProvider, useAuth } from "@/admin/auth";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Metrics() {
  const { data } = useQuery({ queryKey:["admin-metrics"], queryFn: ()=> apiGet(`/api/admin/metrics`) });
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="glass"><CardHeader className="pb-2"><CardTitle className="text-sm">Users</CardTitle></CardHeader><CardContent className="text-3xl font-bold flex items-center gap-2"><Users/><span>{data?.users ?? 0}</span></CardContent></Card>
      <Card className="glass"><CardHeader className="pb-2"><CardTitle className="text-sm">Categories</CardTitle></CardHeader><CardContent className="text-3xl font-bold flex items-center gap-2"><Boxes/><span>{data?.categories ?? 0}</span></CardContent></Card>
      <Card className="glass"><CardHeader className="pb-2"><CardTitle className="text-sm">Orders</CardTitle></CardHeader><CardContent className="text-3xl font-bold flex items-center gap-2"><BarChart3/><span>{data?.orders ?? 0}</span></CardContent></Card>
      <Card className="glass"><CardHeader className="pb-2"><CardTitle className="text-sm">Sales</CardTitle></CardHeader><CardContent className="text-3xl font-bold">₹{data?.sales ?? 0}</CardContent></Card>
    </div>
  );
}

function Content() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "ADMIN")) navigate("/admin/login", { replace: true });
  }, [isLoading, user, navigate]);
  if (isLoading || !user) return <div className="p-6">Loading...</div>;

  async function onLogout() {
    await apiGet("/api/auth/logout", { method: "POST" } as any);
    qc.invalidateQueries({ queryKey: ["me"] });
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button variant="outline" onClick={onLogout}><LogOut className="h-4 w-4 mr-2"/>Logout</Button>
      </div>
      <Metrics />
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AuthProvider>
      <Content />
    </AuthProvider>
  );
}
