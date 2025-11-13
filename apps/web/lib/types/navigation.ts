export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
  badge?: "new" | "hot" | "exclusive";
};

export type NavigationColumn = {
  heading: string;
  links: NavigationLink[];
};

export type NavigationFeatured = {
  label: string;
  href: string;
  image: {
    src: string;
    alt: string;
  };
  eyebrow?: string;
};

export type NavigationMegaItem = {
  id: string;
  label: string;
  href?: string;
  columns: NavigationColumn[];
  featured?: NavigationFeatured[];
};

export type UtilityNavLink = {
  label: string;
  href: string;
};

