import type { Metadata } from "next";

const siteUrl = "https://muliyagoldanddiamonds.com";
const siteName = "Muliya Gold & Diamonds";

type SeoEntry = {
  title: string;
  description: string;
  h1: string;
  keywords: string[];
};

export const seo: Record<string, SeoEntry> = {
  "/": {
    title: "Gold Jewellery Bangalore | Muliya Gold & Diamonds",
    description:
      "Explore exquisite gold jewellery in Bangalore at Muliya Gold & Diamonds. Discover necklaces, bangles, earrings, rings, and bridal collections.",
    h1: "Gold Jewellery in Bangalore",
    keywords: ["Gold Jewellery Bangalore", "Muliya Gold & Diamonds"],
  },
  "/about/": {
    title: "About Muliya Gold & Diamonds | Diamond Ring Bangalore",
    description:
      "Learn about Muliya Gold & Diamonds, a trusted destination for diamond rings and fine jewellery in Bangalore.",
    h1: "About Muliya Gold & Diamonds",
    keywords: ["Diamond Ring Bangalore"],
  },
  "/blog/": {
    title: "Jewellery Blog | Jewellery Showroom in Bangalore",
    description:
      "Explore jewellery trends, buying guides, gold offers, and expert insights from one of the trusted jewellery showrooms in Bangalore.",
    h1: "Jewellery Blog - Jewellery Showroom in Bangalore",
    keywords: ["Jewellery Showroom in Bangalore"],
  },
  "/blog/akshaya-tritiya-gold-offers-bangalore/": {
    title: "Akshaya Tritiya Gold Offers Bangalore | Festive Jewellery",
    description:
      "Celebrate Akshaya Tritiya with exclusive gold jewellery offers, festive collections, and special savings.",
    h1: "Akshaya Tritiya Gold Offers Bangalore",
    keywords: ["Akshaya Tritiya Gold Offers Bangalore"],
  },
  "/blog/enhance-your-beauty-with-traditional-jewellery/": {
    title: "Traditional Jewellery Designs | Muliya Gold & Diamonds",
    description:
      "Explore timeless traditional jewellery designs and styling inspiration for weddings, festivals, and celebrations.",
    h1: "Enhance Your Beauty with Traditional Jewellery",
    keywords: ["Traditional Jewellery Designs", "Muliya Gold & Diamonds"],
  },
  "/blog/free-hair-donation-camp/": {
    title: "Free Hair Donation Camp | Muliya Gold & Diamonds",
    description:
      "Learn about the free hair donation initiative and community support activities organized by Muliya Gold & Diamonds.",
    h1: "Free Hair Donation Camp",
    keywords: ["Free Hair Donation Camp"],
  },
  "/blog/gold-savings-scheme-bangalore/": {
    title: "Gold Savings Scheme Bangalore | Smart Jewellery Planning",
    description:
      "Join a trusted gold savings scheme in Bangalore and enjoy flexible monthly contributions toward jewellery purchases.",
    h1: "Gold Savings Scheme Bangalore",
    keywords: ["Gold Savings Scheme Bangalore"],
  },
  "/blog/jewellery-offers-bangalore/": {
    title: "Jewellery Offers Bangalore | Gold & Diamond Collections",
    description:
      "Explore exclusive jewellery offers in Bangalore on gold jewellery, diamond jewellery, wedding collections, and more.",
    h1: "Jewellery Offers Bangalore - Gold & Diamond Collections",
    keywords: ["Jewellery Offers Bangalore"],
  },
  "/blog/lightweight-gold-diamond-jewellery/": {
    title: "Lightweight Gold & Diamond Jewellery Bangalore",
    description:
      "Discover lightweight gold and diamond jewellery designed for comfort, elegance, and everyday luxury.",
    h1: "Lightweight Gold and Diamond Jewellery",
    keywords: ["Lightweight Gold and Diamond Jewellery"],
  },
  "/blog/muliya-jewels-founders-day-social-responsibility-on-the-path-of-excellence/": {
    title: "Muliya Jewels Founders Day | Excellence & Responsibility",
    description:
      "Learn about Muliya Jewels' commitment to social responsibility, customer trust, and excellence in jewellery craftsmanship.",
    h1: "Founders Day Social Responsibility",
    keywords: ["Muliya Jewels Founders Day"],
  },
  "/blog/why-purchasing-gold-on-akshaya-tritiya-is-considered-as-a-good-fortune/": {
    title: "Why Buy Gold on Akshaya Tritiya | Gold Buying Guide",
    description:
      "Discover why purchasing gold on Akshaya Tritiya is considered auspicious and explore its cultural significance.",
    h1: "Why Purchasing Gold on Akshaya Tritiya Is Considered Good Fortune",
    keywords: ["Akshaya Tritiya"],
  },
  "/collections/": {
    title: "Collections | Bridal Diamond Jewellery Bangalore",
    description:
      "Explore bridal diamond jewellery collections featuring necklaces, earrings, rings, and wedding sets.",
    h1: "Jewellery Collections | Bridal Diamond Jewellery Bangalore",
    keywords: ["Bridal Diamond Jewellery Bangalore"],
  },
  "/collections/amuliya/": {
    title: "Gold Jewellery Collection Bangalore | Amuliya",
    description:
      "Explore the Amuliya collection featuring premium gold jewellery designs crafted for every celebration.",
    h1: "Amuliya Collection - Gold Jewellery Collection Bangalore",
    keywords: ["Gold Jewellery Collection Bangalore"],
  },
  "/collections/amuliya/products/MJ-007/": {
    title: "Lightweight Gold Jewellery | Modern Gold Designs",
    description:
      "Explore lightweight gold jewellery crafted for everyday elegance, comfort, and contemporary style.",
    h1: "Lightweight Gold Jewellery",
    keywords: ["Lightweight Gold Jewellery"],
  },
  "/collections/amuliya/products/MJ-008/": {
    title: "Gold Bracelets for Men | Premium Jewellery",
    description:
      "Shop premium gold bracelets for men designed with modern styling and exceptional craftsmanship.",
    h1: "Gold Bracelets for Men",
    keywords: ["Gold Bracelets for Men"],
  },
  "/collections/amuliya/products/MJ-009/": {
    title: "Gold Bangles for Women | Stylish Jewellery Designs",
    description:
      "Explore beautifully crafted gold bangles for women featuring timeless styles and premium craftsmanship.",
    h1: "Gold Bangles for Women",
    keywords: ["Gold Bangles for Women"],
  },
  "/collections/amuliya/products/MJ-010/": {
    title: "Diamond Jewellery MG Road Bangalore | Elegant Designs",
    description:
      "Discover exquisite diamond jewellery near MG Road Bangalore featuring rings, necklaces, earrings, and bridal collections.",
    h1: "Diamond Jewellery MG Road Bangalore",
    keywords: ["Diamond Jewellery MG Road Bangalore"],
  },
  "/collections/amuliya/products/MJ-011/": {
    title: "Wedding Jewellery in Central Bangalore | Bridal Designs",
    description:
      "Shop elegant wedding jewellery in Central Bangalore featuring bridal necklaces, earrings, bangles, and complete wedding sets.",
    h1: "Wedding Jewellery in Central Bangalore",
    keywords: ["Wedding Jewellery in Central Bangalore"],
  },
  "/collections/amuliya/products/MJ-012/": {
    title: "Designer Jewellery | Jewellery Showroom MG Road Bangalore |",
    description:
      "Visit a trusted jewellery showroom near MG Road Bangalore and explore premium gold and diamond jewellery collections.",
    h1: "Designer Jewellery Collection",
    keywords: ["Jewellery Showroom MG Road Bangalore"],
  },
  "/collections/apsara/": {
    title: "Apsara Collection | Gold Shop in Central Bangalore",
    description:
      "Discover premium gold jewellery collections from one of the trusted gold shops in Central Bangalore.",
    h1: "Apsara Jewellery Collection",
    keywords: ["Gold Shop in Central Bangalore"],
  },
  "/collections/bridal-wedding-jewellery-bangalore/": {
    title: "Bridal Collection | Gold Jewellery in Central Bangalore",
    description:
      "Explore bridal gold jewellery in Central Bangalore featuring wedding necklaces, earrings, bangles, and complete bridal sets.",
    h1: "Bridal Wedding Jewellery Bangalore",
    keywords: ["Bridal Wedding Jewellery Bangalore"],
  },
  "/collections/indian-ethnic/": {
    title: "Indian Ethnic Collection | Lightweight Diamond Jewellery",
    description:
      "Discover lightweight diamond jewellery inspired by traditional Indian craftsmanship and modern elegance.",
    h1: "Indian Ethnic Jewellery Collection",
    keywords: ["Lightweight Diamond Jewellery"],
  },
  "/collections/mahathi/": {
    title: "Diamond Jewellery Online Bangalore | Mahathi Collection",
    description:
      "Browse the Mahathi collection featuring premium diamond jewellery designs crafted for modern elegance and celebrations.",
    h1: "Mahathi Diamond Jewellery Collection",
    keywords: ["Diamond Jewellery Online Bangalore"],
  },
  "/collections/mahathi/products/MJ-001/": {
    title: "Jewellery Monthly Scheme Bangalore | Gold Savings Plan",
    description:
      "Save every month with our jewellery monthly scheme and plan your future gold and diamond purchases.",
    h1: "Jewellery Monthly Scheme Bangalore",
    keywords: ["Jewellery Monthly Scheme"],
  },
  "/collections/mahathi/products/MJ-002/": {
    title: "Wedding Jewellery Offers Bangalore | Bridal Collection",
    description:
      "Discover exclusive wedding jewellery offers in Bangalore with elegant bridal gold and diamond designs.",
    h1: "Wedding Jewellery Offers Bangalore - Bridal Collection",
    keywords: ["Wedding Jewellery Offers Bangalore", "Bridal Collection"],
  },
  "/collections/mahathi/products/MJ-003/": {
    title: "Akshaya Tritiya Gold Offers Bangalore | Diamond Jewellery",
    description:
      "Celebrate Akshaya Tritiya with exclusive gold and diamond jewellery offers from Muliya Gold & Diamonds.",
    h1: "Akshaya Tritiya Jewellery Offers",
    keywords: ["Akshaya Tritiya Jewellery", "Diamond Jewellery"],
  },
  "/collections/mahathi/products/MJ-004/": {
    title: "24K Gold Coin Bangalore | Certified Gold Coins",
    description:
      "Purchase certified 24K gold coins in Bangalore with assured purity and premium quality.",
    h1: "24K Gold Coins in Bangalore",
    keywords: ["24K Gold Coins in Bangalore"],
  },
  "/collections/mahathi/products/MJ-005/": {
    title: "Gold Savings Scheme Jewellery | Exclusive Benefits",
    description:
      "Join a trusted gold savings scheme and enjoy flexible jewellery purchase plans with exclusive rewards.",
    h1: "Gold Savings Scheme Jewellery",
    keywords: ["Gold Savings Scheme Jewellery"],
  },
  "/collections/mahathi/products/MJ-006/": {
    title: "Buy Gold Coins Online Bangalore | Trusted Gold Store",
    description:
      "Buy certified gold coins online in Bangalore from a trusted jewellery destination offering purity and value.",
    h1: "Buy Gold Coins Online Bangalore",
    keywords: ["Buy Gold Coins Online Bangalore"],
  },
  "/collections/ruby-and-emerald/": {
    title: "Ruby & Emerald Collection | Gold Chain for Women",
    description:
      "Discover elegant jewellery collections featuring gold chains for women with ruby and emerald accents.",
    h1: "Ruby & Emerald Collection",
    keywords: ["Gold Chain for Women"],
  },
  "/contact/": {
    title: "Contact Muliya | Jewellery Showroom in Bangalore",
    description:
      "Visit Muliya Gold & Diamonds, a trusted jewellery showroom in Bangalore. Contact us for enquiries, collections, and store information.",
    h1: "Contact Muliya Gold & Diamonds",
    keywords: ["Jewellery Showroom in Bangalore"],
  },
  "/gallery/": {
    title: "Best Jewellery Shop in Bangalore | Gallery",
    description:
      "Explore the exclusive jewellery gallery from Muliya Gold & Diamonds, showcasing gold, diamond, bridal, and designer collections.",
    h1: "Jewellery Gallery - Best Jewellery Shop in Bangalore",
    keywords: ["Best Jewellery Shop in Bangalore"],
  },
  "/jewellery-showroom-bangalore/": {
    title: "Engagement Rings Bangalore | Jewellery Showroom",
    description:
      "Visit our jewellery showroom in Bangalore and explore engagement rings, diamond collections, and bridal jewellery.",
    h1: "Jewellery Showroom Bangalore",
    keywords: ["Engagement Rings Bangalore", "Jewellery Showroom"],
  },
  "/login/": {
    title: "Customer Login | Muliya Gold & Diamonds",
    description:
      "Access your Muliya Gold & Diamonds account to manage orders, wishlist items, and jewellery purchases.",
    h1: "Customer Login - Muliya Gold & Diamonds",
    keywords: ["Muliya Gold & Diamonds"],
  },
  "/policy/gold-scheme/": {
    title: "Gold Savings Scheme Bangalore | Muliya Gold & Diamonds",
    description:
      "Join the Muliya Gold Savings Scheme and plan your jewellery purchases with flexible monthly contributions.",
    h1: "Gold Savings Scheme Bangalore",
    keywords: ["Gold Savings Scheme Bangalore"],
  },
  "/policy/pip/": {
    title: "Privacy Information Policy | Muliya Gold & Diamonds",
    description:
      "Understand our privacy information practices and how customer information is protected.",
    h1: "Privacy Information Policy",
    keywords: ["Privacy Policy"],
  },
  "/policy/privacy/": {
    title: "Privacy Policy | Muliya Gold & Diamonds",
    description:
      "Read the privacy policy of Muliya Gold & Diamonds and learn how we collect, use, and protect your personal information.",
    h1: "Privacy Policy",
    keywords: ["Muliya Gold & Diamonds"],
  },
  "/policy/return/": {
    title: "Return Policy | Muliya Gold & Diamonds",
    description:
      "Review our return policy for jewellery purchases, exchanges, and customer service guidelines.",
    h1: "Return Policy - Muliya Gold & Diamonds",
    keywords: ["Return Policy", "Muliya Gold & Diamonds"],
  },
  "/policy/return-refund/": {
    title: "Return & Refund Policy | Muliya Gold & Diamonds",
    description:
      "Learn about our return and refund policy for jewellery purchases, exchanges, and customer satisfaction.",
    h1: "Return & Refund Policy",
    keywords: ["Muliya Gold & Diamonds"],
  },
  "/policy/terms/": {
    title: "Terms & Conditions | Muliya Gold & Diamonds",
    description:
      "Read the terms and conditions governing the use of Muliya Gold & Diamonds products and services.",
    h1: "Terms & Conditions - Muliya Gold & Diamonds",
    keywords: ["Muliya Gold & Diamonds"],
  },
  "/products/diamond-rings-bangalore/": {
    title: "Diamond Rings Bangalore | Elegant Bridal Jewellery",
    description:
      "Discover exquisite diamond rings in Bangalore crafted for engagements, weddings, and special occasions.",
    h1: "Diamond Rings in Bangalore",
    keywords: ["Diamond Rings Bangalore"],
  },
  "/products/diamond-rings-banglore/": {
    title: "Diamond Rings Bangalore | Gold Jewellery Showroom",
    description:
      "Explore premium diamond rings in Bangalore crafted for engagements, weddings, and special celebrations.",
    h1: "Diamond Rings in Bangalore",
    keywords: ["Diamond Rings in Bangalore"],
  },
  "/products/gold-bangles-bangalore/": {
    title: "Gold Bangles Price in Bangalore | Latest Designs",
    description:
      "Browse gold bangles in Bangalore featuring traditional and contemporary designs with exceptional craftsmanship.",
    h1: "Gold Bangles Price in Bangalore",
    keywords: ["Gold Bangles Price in Bangalore"],
  },
  "/products/gold-bangles-banglore/": {
    title: "Gold Bangles Bangalore | Traditional & Modern Styles",
    description:
      "Explore elegant gold bangles in Bangalore crafted with premium quality and timeless designs.",
    h1: "Gold Bangles in Bangalore",
    keywords: ["Gold Bangles in Bangalore"],
  },
  "/products/gold-bracelets-bangalore/": {
    title: "Gold Bracelets Bangalore | Designer Collections",
    description:
      "Discover stylish gold bracelets in Bangalore crafted with exceptional quality and contemporary elegance.",
    h1: "Gold Bracelets in Bangalore",
    keywords: ["Gold Bracelets in Bangalore"],
  },
  "/products/gold-bracelets-banglore/": {
    title: "Gold Bracelets Bangalore | Elegant Bridal Jewellery",
    description:
      "Explore beautifully crafted gold bracelets in Bangalore, perfect for bridal wear, gifting, and special occasions.",
    h1: "Gold Bracelets in Bangalore",
    keywords: ["Gold Bracelets in Bangalore"],
  },
  "/products/gold-chain-bangalore/": {
    title: "Gold Chain Bangalore | Stylish Gold Chains",
    description:
      "Discover lightweight and designer gold chains in Bangalore with timeless craftsmanship and modern styling.",
    h1: "Gold Chains in Bangalore",
    keywords: ["Gold Chains in Bangalore"],
  },
  "/products/gold-chain-banglore/": {
    title: "Gold Chain Bangalore | Elegant Gold Chains",
    description:
      "Discover premium gold chains in Bangalore crafted with timeless elegance and exceptional craftsmanship.",
    h1: "Gold Chains in Bangalore",
    keywords: ["Gold Chains Bangalore"],
  },
  "/products/gold-earrings-bangalore/": {
    title: "Gold Jewellery Online Bangalore | Gold Earrings",
    description:
      "Shop gold jewellery online in Bangalore. Explore elegant gold earrings designed with exceptional craftsmanship and style.",
    h1: "Gold Earrings in Bangalore",
    keywords: ["Gold Earrings in Bangalore", "Gold Jewellery Online Bangalore"],
  },
  "/products/gold-earrings-banglore/": {
    title: "Gold Earrings Bangalore | Elegant Jewellery Designs",
    description:
      "Shop premium gold earrings in Bangalore featuring traditional and contemporary styles for every occasion.",
    h1: "Gold Earrings in Bangalore",
    keywords: ["Gold Earrings in Bangalore"],
  },
  "/products/gold-mangalsutra-bangalore/": {
    title: "Gold Mangalsutra Bangalore | Elegant Bridal Designs",
    description:
      "Explore beautifully crafted gold mangalsutras in Bangalore featuring timeless designs for weddings and special occasions.",
    h1: "Gold Mangalsutra in Bangalore",
    keywords: ["Gold Mangalsutra in Bangalore"],
  },
  "/products/gold-mangalsutra-banglore/": {
    title: "Gold Mangalsutra Bangalore | Traditional Jewellery",
    description:
      "Explore beautifully crafted gold mangalsutras in Bangalore designed for weddings and everyday elegance.",
    h1: "Gold Mangalsutra Bangalore - Traditional Jewellery",
    keywords: ["Gold Mangalsutra Bangalore"],
  },
  "/products/gold-necklaces-bangalore/": {
    title: "Gold Necklaces Bangalore | Exclusive Jewellery Offers",
    description:
      "Discover stunning gold necklaces in Bangalore with exclusive jewellery offers and contemporary designs.",
    h1: "Gold Necklaces in Bangalore",
    keywords: ["Gold Necklaces in Bangalore"],
  },
  "/products/gold-necklaces-banglore/": {
    title: "Gold Necklaces Bangalore | Exclusive Gold Offers",
    description:
      "Explore designer gold necklaces in Bangalore with premium craftsmanship and attractive festive offers.",
    h1: "Gold Necklaces Bangalore - Exclusive Gold Offers",
    keywords: ["Gold Necklaces Bangalore"],
  },
  "/products/gold-pendants-bangalore/": {
    title: "Gold Pendants in Bangalore | Jewellery Shop in Bangalore",
    description:
      "Shop elegant gold pendants in Bangalore from Muliya Gold & Diamonds. Discover timeless designs crafted for every occasion.",
    h1: "Gold Pendants in Bangalore",
    keywords: ["Jewellery Shop in Bangalore", "Gold Pendants in Bangalore"],
  },
  "/products/gold-pendants-banglore/": {
    title: "Gold Pendants Bangalore | Elegant Pendant Designs",
    description:
      "Shop beautiful gold pendants in Bangalore crafted with premium quality and timeless elegance.",
    h1: "Gold Pendants in Bangalore",
    keywords: ["Gold Pendants in Bangalore"],
  },
  "/products/gold-rings-bangalore/": {
    title: "Gold Rings Bangalore | Elegant Gold Jewellery",
    description:
      "Shop beautifully crafted gold rings in Bangalore designed for weddings, engagements, and everyday elegance.",
    h1: "Gold Rings in Bangalore",
    keywords: ["Gold Rings in Bangalore", "Elegant Gold Jewellery"],
  },
  "/products/gold-rings-banglore/": {
    title: "Gold Rings for Women | Designer Rings Bangalore",
    description:
      "Shop elegant gold rings for women in Bangalore featuring modern, bridal, and traditional jewellery designs.",
    h1: "Gold Rings for Women",
    keywords: ["Gold Rings for Women"],
  },
  "/products/silver-jewellery-bangalore/": {
    title: "Silver Jewellery in Bangalore | Muliya Gold & Diamonds",
    description:
      "Discover premium silver jewellery in Bangalore featuring rings, bracelets, chains, and gifting collections at Muliya Gold & Diamonds.",
    h1: "Silver Jewellery in Bangalore",
    keywords: ["Silver Jewellery in Bangalore", "Muliya Gold & Diamonds"],
  },
  "/register/": {
    title: "Create Account | Muliya Gold & Diamonds",
    description:
      "Register your account to enjoy seamless shopping, exclusive offers, and jewellery updates.",
    h1: "Create Account - Muliya Gold & Diamonds",
    keywords: ["Muliya Gold & Diamonds"],
  },
};

export function metadataForPath(path: string): Metadata {
  const entry = seo[path];

  if (!entry) {
    return {};
  }

  const canonicalPath = path === "/" ? "/" : path;
  const canonicalUrl = new URL(canonicalPath, siteUrl).toString();

  return {
    metadataBase: new URL(siteUrl),
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: canonicalUrl,
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
    },
    other: {
      author: siteName,
      publisher: siteName,
    },
  };
}
