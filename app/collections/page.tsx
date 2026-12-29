import { getProducts } from "@/lib/data";
import { Cards } from "@/components/Shop";
import { Highlights } from "@/components/Highlights";
import Link from "next/link";
const names: Record<string, string> = {
  all: "الكل",
  watches: "ساعات",
  bags: "شنط حقائب شناتي",
  accessories: "إكسسوارات اكسسوارات أساور مجوهرات",
  gifts: "هدايا بكجات",
  eyewear: "نظارات",
};
export default async function Page({
  searchParams: s,
}: {
  searchParams: { category?: string; q?: string; page?: string };
}) {
  const all = await getProducts(),
    cats = Array.from(
      new Set(["all", ...Object.keys(names), ...all.map((p) => p.category)]),
    );
  const cat = s.category && cats.includes(s.category) ? s.category : "all";
  const q = String(s.q || "")
    .trim()
    .toLowerCase()
    .slice(0, 80);
  const result = all.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      [p.name, p.nameAr, p.id, p.category, names[p.category]]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  const size = 24,
    pages = Math.max(1, Math.ceil(result.length / size)),
    page = Math.min(pages, Math.max(1, parseInt(s.page || "1") || 1));
  const href = (category: string, page = 1) =>
    "/collections?" + new URLSearchParams({ category, q, page: String(page) });
  return (
    <section className="wrap">
      <h1>Collection</h1>
      <div className="categories">
        {cats.map((c) => (
          <Link
            key={c}
            href={href(c)}
            aria-current={cat === c ? "page" : undefined}
          >
            {names[c]?.split(" ")[0]} · {c}
          </Link>
        ))}
      </div>
      <div className="between filters">
        <form className="row" action="/collections">
          <input type="hidden" name="category" value={cat} />
          <input
            key={q}
            name="q"
            aria-label="Search"
            type="search"
            defaultValue={q}
            placeholder="Search / بحث"
          />
          <button>Search</button>
        </form>
        <span>
          {result.length} items{" "}
          {q && <Link href={"/collections?category=" + cat}> · Clear ×</Link>}
        </span>
      </div>
      <Highlights category={cat} />
      {result.length ? (
        <Cards items={result.slice((page - 1) * size, page * size)} />
      ) : (
        <Link href="/collections">No matches. Clear filters ↗</Link>
      )}
      {pages > 1 && (
        <div className="categories">
          {page > 1 && <Link href={href(cat, page - 1)}>← Previous</Link>}
          {Array.from({ length: pages }, (_, i) => i + 1)
            .filter((n) => Math.abs(n - page) < 2 || n === 1 || n === pages)
            .map((n) => (
              <Link
                key={n}
                aria-current={page === n ? "page" : undefined}
                href={href(cat, n)}
              >
                {n}
              </Link>
            ))}
          {page < pages && <Link href={href(cat, page + 1)}>Next →</Link>}
        </div>
      )}
    </section>
  );
}
