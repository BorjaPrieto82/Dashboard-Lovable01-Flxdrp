export interface User {
  id: string;
  name: string;
  email: string;
  role: "pasajero" | "conductor";
  status: "activo" | "inactivo";
  registeredAt: string;
  avatar: string;
  trips: number;
  city: string;
}

export interface Trip {
  id: string;
  origin: string;
  destination: string;
  date: string;
  price: number;
  seats: number;
  seatsAvailable: number;
  driverName: string;
  driverId: string;
  status: "activo" | "completado" | "cancelado";
}

export interface Activity {
  id: string;
  message: string;
  time: string;
  type: "booking" | "registration" | "completion" | "cancellation";
}

export const users: User[] = [
  { id: "u1", name: "Carlos García López", email: "carlos.garcia@gmail.com", role: "conductor", status: "activo", registeredAt: "2024-01-15", avatar: "CG", trips: 47, city: "Oviedo" },
  { id: "u2", name: "María Fernández Díaz", email: "maria.fdez@hotmail.com", role: "pasajero", status: "activo", registeredAt: "2024-02-03", avatar: "MF", trips: 12, city: "Gijón" },
  { id: "u3", name: "Alejandro Rodríguez Suárez", email: "alex.rod@gmail.com", role: "conductor", status: "activo", registeredAt: "2024-01-28", avatar: "AR", trips: 63, city: "Madrid" },
  { id: "u4", name: "Laura Martínez Pérez", email: "laura.mp@outlook.com", role: "pasajero", status: "activo", registeredAt: "2024-03-12", avatar: "LM", trips: 8, city: "Barcelona" },
  { id: "u5", name: "Pablo Sánchez Álvarez", email: "pablo.sa@gmail.com", role: "conductor", status: "inactivo", registeredAt: "2024-02-19", avatar: "PS", trips: 31, city: "Avilés" },
  { id: "u6", name: "Ana Torres Blanco", email: "ana.torres@yahoo.es", role: "pasajero", status: "activo", registeredAt: "2024-04-01", avatar: "AT", trips: 5, city: "Oviedo" },
  { id: "u7", name: "Javier López Menéndez", email: "javi.lm@gmail.com", role: "conductor", status: "activo", registeredAt: "2024-01-10", avatar: "JL", trips: 89, city: "Gijón" },
  { id: "u8", name: "Sofía Ruiz Cuesta", email: "sofia.rc@hotmail.com", role: "pasajero", status: "activo", registeredAt: "2024-05-14", avatar: "SR", trips: 3, city: "Madrid" },
  { id: "u9", name: "Diego Álvarez Noval", email: "diego.an@gmail.com", role: "conductor", status: "activo", registeredAt: "2024-03-22", avatar: "DA", trips: 42, city: "Oviedo" },
  { id: "u10", name: "Elena Castro Vega", email: "elena.cv@outlook.com", role: "pasajero", status: "inactivo", registeredAt: "2024-02-28", avatar: "EC", trips: 15, city: "Barcelona" },
  { id: "u11", name: "Raúl Menéndez Prieto", email: "raul.mp@gmail.com", role: "pasajero", status: "activo", registeredAt: "2024-06-05", avatar: "RM", trips: 7, city: "Avilés" },
  { id: "u12", name: "Isabel Pérez Suárez", email: "isa.ps@hotmail.com", role: "conductor", status: "activo", registeredAt: "2024-04-18", avatar: "IP", trips: 28, city: "Gijón" },
];

export const trips: Trip[] = [
  { id: "t1", origin: "Oviedo", destination: "Gijón", date: "2025-04-09", price: 4.50, seats: 4, seatsAvailable: 2, driverName: "Carlos García", driverId: "u1", status: "activo" },
  { id: "t2", origin: "Madrid", destination: "Barcelona", date: "2025-04-08", price: 28.00, seats: 3, seatsAvailable: 0, driverName: "Alejandro Rodríguez", driverId: "u3", status: "completado" },
  { id: "t3", origin: "Gijón", destination: "Avilés", date: "2025-04-09", price: 3.00, seats: 4, seatsAvailable: 3, driverName: "Javier López", driverId: "u7", status: "activo" },
  { id: "t4", origin: "Oviedo", destination: "Madrid", date: "2025-04-07", price: 22.00, seats: 3, seatsAvailable: 1, driverName: "Diego Álvarez", driverId: "u9", status: "activo" },
  { id: "t5", origin: "Barcelona", destination: "Madrid", date: "2025-04-06", price: 26.00, seats: 4, seatsAvailable: 0, driverName: "Alejandro Rodríguez", driverId: "u3", status: "completado" },
  { id: "t6", origin: "Avilés", destination: "Oviedo", date: "2025-04-05", price: 3.50, seats: 4, seatsAvailable: 4, driverName: "Pablo Sánchez", driverId: "u5", status: "cancelado" },
  { id: "t7", origin: "Gijón", destination: "Oviedo", date: "2025-04-09", price: 4.50, seats: 3, seatsAvailable: 1, driverName: "Isabel Pérez", driverId: "u12", status: "activo" },
  { id: "t8", origin: "Madrid", destination: "Oviedo", date: "2025-04-04", price: 24.00, seats: 4, seatsAvailable: 0, driverName: "Carlos García", driverId: "u1", status: "completado" },
  { id: "t9", origin: "Oviedo", destination: "Avilés", date: "2025-04-10", price: 3.00, seats: 4, seatsAvailable: 2, driverName: "Diego Álvarez", driverId: "u9", status: "activo" },
  { id: "t10", origin: "Barcelona", destination: "Gijón", date: "2025-04-03", price: 35.00, seats: 3, seatsAvailable: 0, driverName: "Javier López", driverId: "u7", status: "completado" },
  { id: "t11", origin: "Gijón", destination: "Madrid", date: "2025-04-11", price: 25.00, seats: 4, seatsAvailable: 3, driverName: "Javier López", driverId: "u7", status: "activo" },
  { id: "t12", origin: "Oviedo", destination: "Barcelona", date: "2025-04-02", price: 32.00, seats: 3, seatsAvailable: 0, driverName: "Carlos García", driverId: "u1", status: "completado" },
];

export const recentActivity: Activity[] = [
  { id: "a1", message: "María Fernández reservó Oviedo → Gijón", time: "Hace 5 min", type: "booking" },
  { id: "a2", message: "Alejandro Rodríguez completó Madrid → Barcelona", time: "Hace 12 min", type: "completion" },
  { id: "a3", message: "Raúl Menéndez se registró como pasajero", time: "Hace 25 min", type: "registration" },
  { id: "a4", message: "Pablo Sánchez canceló Avilés → Oviedo", time: "Hace 1 hora", type: "cancellation" },
  { id: "a5", message: "Sofía Ruiz reservó Madrid → Oviedo", time: "Hace 1 hora", type: "booking" },
  { id: "a6", message: "Javier López completó Barcelona → Gijón", time: "Hace 2 horas", type: "completion" },
  { id: "a7", message: "Elena Castro reservó Oviedo → Barcelona", time: "Hace 3 horas", type: "booking" },
];

export const revenueData = [
  { month: "Ene", ingresos: 4200, viajes: 120 },
  { month: "Feb", ingresos: 5800, viajes: 165 },
  { month: "Mar", ingresos: 7100, viajes: 198 },
  { month: "Abr", ingresos: 6400, viajes: 180 },
  { month: "May", ingresos: 8900, viajes: 245 },
  { month: "Jun", ingresos: 10200, viajes: 290 },
  { month: "Jul", ingresos: 12500, viajes: 340 },
  { month: "Ago", ingresos: 11800, viajes: 320 },
  { month: "Sep", ingresos: 9600, viajes: 270 },
  { month: "Oct", ingresos: 8200, viajes: 230 },
  { month: "Nov", ingresos: 7400, viajes: 210 },
  { month: "Dic", ingresos: 6900, viajes: 195 },
];

export const userGrowthData = [
  { month: "Ene", usuarios: 180, nuevos: 45 },
  { month: "Feb", usuarios: 260, nuevos: 80 },
  { month: "Mar", usuarios: 380, nuevos: 120 },
  { month: "Abr", usuarios: 470, nuevos: 90 },
  { month: "May", usuarios: 620, nuevos: 150 },
  { month: "Jun", usuarios: 780, nuevos: 160 },
  { month: "Jul", usuarios: 950, nuevos: 170 },
  { month: "Ago", usuarios: 1080, nuevos: 130 },
  { month: "Sep", usuarios: 1200, nuevos: 120 },
  { month: "Oct", usuarios: 1350, nuevos: 150 },
  { month: "Nov", usuarios: 1480, nuevos: 130 },
  { month: "Dic", usuarios: 1580, nuevos: 100 },
];

export const cityData = [
  { city: "Madrid", viajes: 420, ingresos: 12600 },
  { city: "Barcelona", viajes: 380, ingresos: 11400 },
  { city: "Oviedo", viajes: 310, ingresos: 5580 },
  { city: "Gijón", viajes: 280, ingresos: 4760 },
  { city: "Avilés", viajes: 145, ingresos: 2175 },
];

export const roleDistribution = [
  { name: "Pasajeros", value: 68, fill: "hsl(217, 91%, 60%)" },
  { name: "Conductores", value: 32, fill: "hsl(142, 71%, 45%)" },
];

export const dailyRevenue = [
  { day: "Lun", ingresos: 340 },
  { day: "Mar", ingresos: 420 },
  { day: "Mié", ingresos: 380 },
  { day: "Jue", ingresos: 510 },
  { day: "Vie", ingresos: 680 },
  { day: "Sáb", ingresos: 720 },
  { day: "Dom", ingresos: 590 },
];

export const kpis = {
  totalUsers: 1580,
  activeDrivers: 42,
  publishedTrips: 3563,
  completedTrips: 2847,
  totalRevenue: 99100,
  occupancyRate: 73,
  usersTrend: 12.4,
  driversTrend: 8.2,
  tripsTrend: 15.1,
  revenueTrend: 18.7,
  occupancyTrend: 3.5,
};
