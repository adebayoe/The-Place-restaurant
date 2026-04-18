export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  slug: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}

export interface SiteSettings {
  theme: {
    primary: string;
    accent: string;
    text: string;
  };
  sections: {
    hero: boolean;
    menu: boolean;
    about: boolean;
    blog: boolean;
    testimonials: boolean;
  };
}

export interface AppData {
  menu: MenuItem[];
  reservations: Reservation[];
  blog: BlogPost[];
  settings: SiteSettings;
  testimonials: Testimonial[];
  contactSubmissions: any[];
}
