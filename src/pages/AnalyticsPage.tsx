import { AppLayout } from "@/components/AppLayout";
import { revenueData, userGrowthData, cityData, roleDistribution, dailyRevenue } from "@/data/mockData";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";

const chartTooltipStyle = {
  background: "hsl(220, 14%, 7%)",
  border: "1px solid hsl(220, 13%, 14%)",
  borderRadius: 8,
  fontSize: 12,
};

export default function AnalyticsPage() {
  return (
    <AppLayout title="Analítica" subtitle="Métricas detalladas de la plataforma">
      <div className="max-w-7xl space-y-6">
        {/* Revenue charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in">
            <h3 className="text-sm font-semibold text-foreground mb-1">Ingresos por mes</h3>
            <p className="text-xs text-muted-foreground mb-4">Tendencia anual de ingresos</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 14%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${v / 1000}k`} />
                <Tooltip contentStyle={chartTooltipStyle} labelStyle={{ color: "hsl(210, 20%, 95%)" }} formatter={(v: number) => [`€${v.toLocaleString()}`, "Ingresos"]} />
                <Area type="monotone" dataKey="ingresos" stroke="hsl(217, 91%, 60%)" fill="url(#gradRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "50ms" }}>
            <h3 className="text-sm font-semibold text-foreground mb-1">Ingresos diarios</h3>
            <p className="text-xs text-muted-foreground mb-4">Esta semana</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 14%)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${v}`} />
                <Tooltip contentStyle={chartTooltipStyle} labelStyle={{ color: "hsl(210, 20%, 95%)" }} formatter={(v: number) => [`€${v}`, "Ingresos"]} />
                <Bar dataKey="ingresos" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Users & Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <h3 className="text-sm font-semibold text-foreground mb-1">Usuarios activos vs nuevos</h3>
            <p className="text-xs text-muted-foreground mb-4">Evolución mensual</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={userGrowthData}>
                <defs>
                  <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(280, 67%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(280, 67%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 14%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215, 16%, 50%)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} labelStyle={{ color: "hsl(210, 20%, 95%)" }} />
                <Area type="monotone" dataKey="usuarios" stroke="hsl(280, 67%, 60%)" fill="url(#gradUsers)" strokeWidth={2} />
                <Area type="monotone" dataKey="nuevos" stroke="hsl(217, 91%, 60%)" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "150ms" }}>
            <h3 className="text-sm font-semibold text-foreground mb-1">Distribución de roles</h3>
            <p className="text-xs text-muted-foreground mb-4">Pasajeros vs conductores</p>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={roleDistribution} cx="50%" cy="45%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={4} strokeWidth={0}>
                  {roleDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  formatter={(value) => <span style={{ color: "hsl(210, 20%, 80%)", fontSize: 12 }}>{value}</span>}
                />
                <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`${v}%`, ""]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cities */}
        <div className="card-glow rounded-xl bg-card p-5 opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <h3 className="text-sm font-semibold text-foreground mb-1">Actividad por ciudades</h3>
          <p className="text-xs text-muted-foreground mb-4">Viajes e ingresos por ciudad</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {cityData.map((city) => (
              <div key={city.city} className="rounded-lg bg-secondary/50 p-4 border border-border">
                <div className="text-sm font-semibold text-foreground mb-2">{city.city}</div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Viajes</span>
                    <span className="text-foreground font-medium">{city.viajes}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Ingresos</span>
                    <span className="text-primary font-medium">€{city.ingresos.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
