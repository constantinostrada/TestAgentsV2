// Equipment management types
export type EquipmentCategory =
  | 'laptop'
  | 'monitor'
  | 'keyboard'
  | 'mouse'
  | 'headset'
  | 'phone'
  | 'tablet'
  | 'other';

export type EquipmentStatus = 'available' | 'assigned' | 'maintenance' | 'retired';

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  serialNumber: string;
  brand: string;
  model: string;
  status: EquipmentStatus;
  assignedToId: string | null;
  notes?: string;
  purchaseDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  avatar?: string;
}

export interface AssignEquipmentPayload {
  equipmentId: string;
  employeeId: string;
}

// Common utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

// API response types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

// Common component props
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// User-related types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<any>;
  external?: boolean;
  children?: NavItem[];
}

// Form types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox';
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
}

export interface FormState {
  isLoading: boolean;
  errors: Record<string, string>;
  data: Record<string, any>;
}

// Theme types
export type Theme = 'light' | 'dark' | 'system';

export interface ThemeConfig {
  theme: Theme;
  systemTheme?: 'light' | 'dark';
}

// Layout types
export type LayoutType = 'default' | 'centered' | 'sidebar' | 'dashboard';

export interface LayoutProps extends BaseProps {
  type?: LayoutType;
  title?: string;
  description?: string;
}