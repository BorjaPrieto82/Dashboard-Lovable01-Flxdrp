import { AppLayout } from "@/components/AppLayout";
import { KpiCard } from "@/components/KpiCard";
import { kpis, revenueData, userGrowthData, recentActivity } from "@/data/mockData";
import { Users, Car, MapPin, DollarSign, Activity, PieChart } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const statusColors: Record<string, string> = {
  booking: "bg-primary/20 text-primary",
  registration: "bg-success/20 text-success",
  completion: "bg-success/20 text-success",
  cancellation: "bg-destructive/20 text-destructive",
};

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard" subtitle="Resumen de la plataforma">
      <div className="space-y-6 max-w-7xl">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <KpiCard title="Usuarios" value={kpis.totalUsers.toLocaleString()} trend={kpis.usersTrend} icon={Users} delay={0} />
          <KpiCard title="Conductores" value={kpis.activeDrivers.toString()} trend={kpis.driversTrend} icon={Car} delay={50} />
          <KpiCard title="Publicados" value={kpis.publishedTrips.toLocaleString()} trend={kpis.tripsTrend} icon={MapPin} delay={100} />
          <KpiCard title="Completados" value={kpis.completedTrips.toLocaleString()} trend={kpis.tripsTrend} icon={Activity} delay={150} />
          <KpiCard title="Ingresos" value={`€${(kpis.totalRevenue / 1000).toFixed(1)}k`} trend={kpis.revenueTrend} icon={DollarSign} delay={200} />
          <KpiCard title="Ocupación" value={`${kpis.occupancyRate}%`} trend={kpis.occupancyTrend} icon={PieChart} delay={250} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <h3 className="text-sm font-semibold text-foreground mb-1">Ingresos mensuales</h3>
            <p className="text-xs text-muted-foreground mb-4">Evolución de ingresos en los últimos 12 meses</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 14%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "hsl(220, 14%, 7%)", border: "1px solid hsl(220, 13%, 14%)", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "hsl(210, 20%, 95%)" }}
                  formatter={(value: number) => [`€${value.toLocaleString()}`, "Ingresos"]}
                />
                <Area type="monotone" dataKey="ingresos" stroke="hsl(217, 91%, 60%)" fillOpacity={1} fill="url(#colorIngresos)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "350ms" }}>
            <h3 className="text-sm font-semibold text-foreground mb-1">Crecimiento de usuarios</h3>
            <p className="text-xs text-muted-foreground mb-4">Usuarios totales y nuevos registros</p>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 14%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(220, 14%, 7%)", border: "1px solid hsl(220, 13%, 14%)", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "hsl(210, 20%, 95%)" }}
                />
                <Bar dataKey="nuevos" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="usuarios" fill="hsl(220, 14%, 18%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity */}
        <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "400ms" }}>
          <h3 className="text-sm font-semibold text-foreground mb-4">Actividad reciente</h3>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${statusColors[item.type]?.split(" ")[0] || "bg-muted"}`} />
                  <span className="text-sm text-foreground">{item.message}</span>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
