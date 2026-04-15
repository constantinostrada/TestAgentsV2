export type TrendDirection = 'up' | 'down' | 'neutral';

export interface MonthlySales {
  totalAmount: number;
  currency: string;
  month: string;
  year: number;
  previousAmount: number;
  changePercent: number;
  trend: TrendDirection;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: number | string;
  formattedValue: string;
  changePercent: number;
  trend: TrendDirection;
  icon: string;
  description: string;
  prefix?: string;
  suffix?: string;
}

export interface DashboardData {
  monthlySales: MonthlySales;
  kpis: KpiMetric[];
  lastUpdated: string;
}
