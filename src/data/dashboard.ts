import type { DashboardData } from '@/types/dashboard';

export const DASHBOARD_DATA: DashboardData = {
  monthlySales: {
    totalAmount: 284_750,
    currency: 'USD',
    month: 'Enero',
    year: 2025,
    previousAmount: 241_300,
    changePercent: 18.0,
    trend: 'up',
  },
  kpis: [
    {
      id: 'revenue',
      label: 'Ingresos Netos',
      value: 198_320,
      formattedValue: '$198,320',
      changePercent: 12.4,
      trend: 'up',
      icon: '💰',
      description: 'vs. mes anterior',
      prefix: '$',
    },
    {
      id: 'orders',
      label: 'Órdenes',
      value: 1_847,
      formattedValue: '1,847',
      changePercent: -3.2,
      trend: 'down',
      icon: '📦',
      description: 'vs. mes anterior',
    },
    {
      id: 'new-customers',
      label: 'Clientes Nuevos',
      value: 342,
      formattedValue: '342',
      changePercent: 27.6,
      trend: 'up',
      icon: '👤',
      description: 'vs. mes anterior',
    },
  ],
  lastUpdated: 'Hoy, 09:41 AM',
};
