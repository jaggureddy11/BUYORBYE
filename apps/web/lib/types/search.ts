export type SearchSuggestion = {
  id: string;
  title: string;
  href: string;
  thumbnail?: string;
  price?: string;
  badge?: "new" | "trending" | "reviewed";
  category?: string;
};

export type SearchResponse = {
  suggestions: SearchSuggestion[];
};

