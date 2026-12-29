import Link from "next/link";
import Image from "next/image";
export default function Page() {
  return (
    <section className="wrap split">
      <div className="shot">
        <Image fill src="/shop/551-0.jpg" alt="Amber Square" />
      </div>
      <article>
        <small>Avior Store</small>
        <h1>From Kharas.</h1>
        <p dir="rtl">أفيور، خاراس، فلسطين. ساعات ونظارات وإكسسوارات وهدايا.</p>
        <p>
          Browse our sunglasses by frame and colour, or choose a watch directly
          from the tray. Send us the photo and we’ll check the exact piece for
          you.
        </p>
        <Link className="pill" href="/collections">
          Explore collection ↗
        </Link>
        <Link href="/contact">Talk to Avior ↗</Link>
      </article>
    </section>
  );
}
