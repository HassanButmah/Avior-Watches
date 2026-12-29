import { getProducts } from "@/lib/data";
import { Hero, Cards } from "@/components/Shop";
import Link from "next/link";
export default async function Home() {
  const all = await getProducts();
  return (
    <>
      <Hero items={all.slice(0, 3)} />
      <section className="wrap">
        <div className="categories">
          {Object.entries({
            watches: "ساعات",
            bags: "شنط",
            accessories: "إكسسوارات",
            gifts: "هدايا",
            eyewear: "نظارات",
          }).map(([key, label]) => (
            <Link href={"/collections?category=" + key} key={key}>
              {label} · {key}
            </Link>
          ))}
        </div>
        <div className="between">
          <h2>The edit</h2>
          <Link href="/collections">View collection ↗</Link>
        </div>
        <Cards
          items={[671, 3001, 2018, 2010, 2001, 2103]
            .map((id) => all.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => !!p)}
        />
      </section>
    </>
  );
}
