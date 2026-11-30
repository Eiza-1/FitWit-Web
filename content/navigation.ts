export const productLinks = [
  { href: "/train", label: "Train", note: "Workouts, routines, history" },
  { href: "/nutrition", label: "Nutrition", note: "Meals, macros, local food" },
  { href: "/coach", label: "AI Coach", note: "Guidance and movement" },
  { href: "/progress", label: "Progress", note: "Records and consistency" },
  { href: "/community", label: "Community", note: "Buddies and challenges" },
] as const;

export const sitemapPaths = [
  "/",
  "/product",
  ...productLinks.map((link) => link.href),
  "/about",
  "/waitlist",
  "/contact",
] as const;
