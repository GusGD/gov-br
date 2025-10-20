export interface NavigationLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}
