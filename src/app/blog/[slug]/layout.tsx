const blogSlugs = [
  "free-hair-donation-camp",
  "muliya-jewels-founders-day-social-responsibility-on-the-path-of-excellence",
  "why-purchasing-gold-on-akshaya-tritiya-is-considered-as-a-good-fortune",
  "enhance-your-beauty-with-traditional-jewellery",
];

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export default function BlogSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
