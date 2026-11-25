
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;

  category: 'Infrastructure' | 'Data' | 'AI & Automation' | 'Support';
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface NavItem {
  label: string;
  href: string;
}
