import Image from "next/image";
import Link from "next/link";
import posts from "@/data/posts.json";
import { Highlights } from "@/components/Highlights";
import { getProducts } from "@/lib/data";
export default async function Instagram() {
  const active = new Set((await getProducts()).map((p) => p.id));
  return (
    <section className="wrap">
      <small>@avior_story1</small>
      <h1>Instagram</h1>
      <Highlights />
      <p dir="rtl">
        من أرشيف أفيور. تواصل معنا لتأكيد الأسعار والتوفّر، فقد تنتهي العروض
        القديمة.
      </p>
      <div className="catalog journal">
        {posts.map((p) => (
          <div key={p.id}>
            <a target="_blank" rel="noopener noreferrer" href={p.source}>
              <div className="shot">
                <Image src={p.image} fill alt={p.nameAr} />
              </div>
              {p.nameAr} ↗
            </a>
            {p.category && active.has(p.id) && (
              <Link prefetch={false} href={"/collections/" + p.id}>
                View item →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
