export interface AppState {
  isLoading: boolean;
  user: User | null;
  navigationLinks: NavigationLink[];
  serviceItems: ServiceItem[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: 'admin' | 'user';
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
}
