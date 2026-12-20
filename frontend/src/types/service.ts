export type LaravelService = {
  slug: string;
  title: string;
  excerpt?: string;
  description?: string;
  sort_order?: number;
  cover_image?: string;
  keywords?: string[];
  capabilities?: unknown;
  benefits?: unknown;
  overview?: string;
  subtitle?: string;
};

export type ServiceCard = {
  number: string;
  title: string;
  description: string;
  tag: string;
  href: string;
  icon: string;
};
