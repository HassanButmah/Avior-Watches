"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/lib/types";
import { price } from "./Shop";
export function Detail({ p, phone }: { p: Product; phone: string }) {
  const cart = useCartStore();
  const message =
    "مرحبا أفيور، ممكن السعر والتوفر؟ https://avior-watches.vercel.app/collections/" +
    p.id;
  return (
    <section className="wrap split">
      <div
        className={p.image.includes("/instagram/") ? "shot vertical" : "shot"}
      >
        <Image priority fill src={p.image} alt={p.name} />
      </div>
      <article>
        <Link href="/collections">← Collection</Link>
        <small>
          {p.category} / {p.id}
        </small>
        <h1>{p.name}</h1>
        <p dir="rtl">
          {p.nameAr} · {p.descriptionAr}
        </p>
        <p>{p.description}</p>
        {p.features.map((f) => (
          <p key={f}>{f}</p>
        ))}
        <b>
          {price(p)}
          {p.category === "eyewear" && p.price > 0 && p.inStock
            ? " · standard box"
            : ""}
        </b>
        {p.price > 0 && p.inStock && (
          <button
            className="pill"
            onClick={() => {
              cart.addItem({
                id: p.id,
                name: p.name,
                nameAr: p.nameAr,
                price: p.price,
                image: p.image,
              });
              cart.openDrawer();
            }}
          >
            Add to bag ＋
          </button>
        )}
        <a
          href={
            "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
          }
        >
          Ask on WhatsApp ↗
        </a>
        {p.source && (
          <a href={p.source} target="_blank" rel="noopener noreferrer">
            {p.source.includes("instagram.com")
              ? "View on Instagram"
              : "View on Telegram"}{" "}
            ↗
          </a>
        )}
      </article>
    </section>
  );
}
export function Bag({
  drawer = false,
  checkout = false,
  phone = "",
  products = [],
}: {
  drawer?: boolean;
  checkout?: boolean;
  phone?: string;
  products?: Pick<Product, "id" | "category" | "inStock" | "price">[];
}) {
  const c = useCartStore(),
    [gift, choose] = useState(false),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (drawer) dialog.current?.showModal();
  }, [drawer]);
  const lines = c.items.map((item) => {
    const p = products.find((x) => x.id === item.id);
    return {
      ...item,
      price: p?.price ?? item.price,
      box: p?.category === "eyewear",
      valid: p?.inStock && p.price > 0,
    };
  });
  const boxed = lines.filter((i) => i.box).reduce((n, i) => n + i.quantity, 0);
  const total =
    lines.reduce((n, i) => n + i.price * i.quantity, 0) +
    (gift ? boxed * 10 : 0);
  const message = [
    "مرحبا أفيور، حاب أطلب",
    ...lines.map(
      (i) =>
        i.quantity +
        " × " +
        i.name +
        " https://avior-watches.vercel.app/collections/" +
        i.id,
    ),
    boxed ? (gift ? "علب أصلية" : "علب عادية") : "",
    "المجموع قبل التوصيل ₪" + total,
    "ممكن تأكيد التوفر والتوصيل؟",
  ].join("\n");
  const content = (
    <article>
      <div className="between">
        <h2>{checkout ? "Review order" : "Shopping bag"}</h2>
        {drawer && (
          <button aria-label="Close bag" onClick={c.closeDrawer}>
            ✕
          </button>
        )}
      </div>
      {lines.length === 0 ? (
        <>
          <p>Your bag is empty.</p>
          <Link onClick={c.closeDrawer} className="pill" href="/collections">
            Explore collection ↗
          </Link>
        </>
      ) : (
        <>
          {lines.map((i) => (
            <div className="line row" key={i.id}>
              <Image src={i.image} width={80} height={80} alt="" />
              <div>
                <Link onClick={c.closeDrawer} href={"/collections/" + i.id}>
                  {i.name}
                </Link>
                <div className="row">
                  <button
                    aria-label="Decrease"
                    disabled={i.quantity <= 1}
                    onClick={() => c.updateQuantity(i.id, i.quantity - 1)}
                  >
                    −
                  </button>
                  {i.quantity}
                  <button
                    aria-label="Increase"
                    onClick={() => c.updateQuantity(i.id, i.quantity + 1)}
                  >
                    ＋
                  </button>
                  <button onClick={() => c.removeItem(i.id)}>Remove</button>
                </div>
              </div>
              <b>
                {checkout && !i.valid
                  ? "Unavailable"
                  : "₪" + i.price * i.quantity}
              </b>
            </div>
          ))}
          {checkout && boxed > 0 && (
            <label>
              Eyewear packaging
              <select
                value={gift ? "original" : "standard"}
                onChange={(e) => choose(e.target.value === "original")}
              >
                <option value="standard">Standard box · included</option>
                <option value="original">Original box · +₪10 each</option>
              </select>
            </label>
          )}
          <div className="between">
            <b>Subtotal</b>
            <b>₪{total}</b>
          </div>
          <p>
            Avior confirms availability, delivery fees and payment on WhatsApp.
          </p>
          {checkout ? (
            <>
              <p dir="rtl">
                راجع الطلب في واتساب واضغط إرسال. يتم تأكيد الطلب عند رد المتجر.
              </p>
              {lines.every((i) => i.valid) ? (
                <a
                  className="pill"
                  href={
                    "https://wa.me/" +
                    phone +
                    "?text=" +
                    encodeURIComponent(message)
                  }
                >
                  Review in WhatsApp ↗
                </a>
              ) : (
                <p>Remove unavailable items to continue.</p>
              )}
            </>
          ) : (
            <Link onClick={c.closeDrawer} className="pill" href="/checkout">
              Checkout →
            </Link>
          )}
          {drawer && (
            <Link href="/cart" onClick={c.closeDrawer}>
              View bag
            </Link>
          )}
        </>
      )}
    </article>
  );
  return drawer ? (
    <dialog ref={dialog} onCancel={c.closeDrawer}>
      {content}
    </dialog>
  ) : (
    <section className="wrap narrow">{content}</section>
  );
}
