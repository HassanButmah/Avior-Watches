"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
export const price = (p: Product) =>
  !p.inStock ? "Unavailable" : p.price ? "₪" + p.price : "Ask for price";
export function Hero({ items }: { items: Product[] }) {
  const [index, pick] = useState(0),
    p = items[index] || items[0];
  if (!p)
    return (
      <section className="wrap">
        <Link href="/contact">Contact Avior ↗</Link>
      </section>
    );
  return (
    <section className="hero" data-slide={index}>
      <Image
        className="scene"
        priority
        key={p.id}
        fill
        src={p.image}
        alt={p.name}
      />
      <div className="copy">
        <small>KHARAS &nbsp; / &nbsp; PALESTINE</small>
        <h1>
          {p.category === "watches" ? (
            <>
              Keep your
              <br />
              <i>own time.</i>
            </>
          ) : (
            <>
              Frame the
              <br />
              <i>everyday.</i>
            </>
          )}
        </h1>
        <Link className="pill" href="/collections">
          Shop the collection <span>↗</span>
        </Link>
      </div>
      <div className="glass between">
        <Link href={"/collections/" + p.id}>
          <small>
            0{index + 1} &nbsp; / &nbsp; {p.category}
          </small>
          <strong>
            {p.name} · {price(p)} ↗
          </strong>
        </Link>
        <div className="row">
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d === 1 ? "Next slide" : "Previous slide"}
              onClick={() => pick((index + d + items.length) % items.length)}
            >
              {d === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Cards({ items }: { items: Product[] }) {
  return (
    <div className="catalog">
      {items.map((p) => (
        <Link key={p.id} href={"/collections/" + p.id}>
          <div className="shot">
            <Image fill src={p.image} alt={p.nameAr} />
          </div>
          <div className="between">
            <b>{p.name}</b>
            <span>{price(p)}</span>
          </div>
          <span lang="ar">{p.nameAr}</span>
        </Link>
      ))}
    </div>
  );
}
export function Collection({ items }: { items: Product[] }) {
  const [q, search] = useState(""),
    [cat, filter] = useState("all");
  const result = items.filter(
    (p) =>
      (cat === "all" || cat === p.category) &&
      [p.name, p.nameAr, p.category, p.id]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <section className="wrap">
      <h1>Collection</h1>
      <div className="between filters">
        <div className="row">
          {Array.from(new Set(["all", ...items.map((p) => p.category)])).map(
            (c) => (
              <button
                aria-pressed={cat === c}
                key={c}
                onClick={() => filter(c)}
              >
                {c}
              </button>
            ),
          )}
        </div>
        <input
          type="search"
          aria-label="Search"
          placeholder="Search  /  بحث"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      {result.length ? (
        <Cards items={result} />
      ) : (
        <button
          onClick={() => {
            search("");
            filter("all");
          }}
        >
          No matches. Clear filters ↗
        </button>
      )}
    </section>
  );
}
