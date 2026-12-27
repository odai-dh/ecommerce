export const CATEGORIES = ['electronics', 'clothing', 'personal care', 'home', 'books'];

// The departments linked from the header and footer.
export const DEPARTMENTS = CATEGORIES.slice(0, 3);

export const categoryHref = (category: string) =>
  `/products?category=${encodeURIComponent(category)}`;
