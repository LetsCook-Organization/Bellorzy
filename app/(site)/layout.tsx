import { CartProvider } from "@/components/site/Cart";
import "./home.css";
import "./site.css";

// Pages with no data of their own are remade once a day, so the year in the footer never goes stale.
export const revalidate = 86400;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <CartProvider><div className="topline" aria-hidden="true" />{children}</CartProvider>;
}
