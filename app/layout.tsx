import "./globals.css";
import "./shop.css";
import SiteShell from "@/components/SiteShell";
import { getSettings } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = {
  metadataBase: new URL("https://avior-watches.vercel.app"),
  title: "Avior Store · Watches, Eyewear, Bags & Gifts",
  description:
    "Shop watches, sunglasses, bags, accessories and gifts in Kharas, Palestine. متجر أفيور، خاراس",
  openGraph: { images: ["/shop/671-0.jpg"] },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.mode=localStorage.getItem('avior-mode')||'auto'}catch{}",
          }}
        />
      </head>
      <body>
        <SiteShell settings={await getSettings()}>{children}</SiteShell>
      </body>
    </html>
  );
}
