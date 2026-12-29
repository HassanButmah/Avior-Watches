import { getProducts } from "@/lib/data";
import { Hero, Cards } from "@/components/Shop";
import Link from "next/link";
export default async function Home() {
  const all = await getProducts();
  return (
    <>
      <Hero items={all.slice(0, 3)} />
      <section className="wrap">
        <div className="between">
          <h2>The edit</h2>
          <Link href="/collections">View collection ↗</Link>
        </div>
        <Cards items={all.slice(0, 6)} />
      </section>
    </>
  );
}
