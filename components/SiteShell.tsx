"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAdminStore } from "@/store/adminStore";
import type { Settings } from "@/lib/types";
import AdminLoginModal from "./AdminLoginModal";
import { Bag } from "./Bag";
export default function SiteShell({
  children,
  settings: s,
}: {
  children: React.ReactNode;
  settings: Settings;
}) {
  const path = usePathname(),
    [menu, setMenu] = useState(false),
    cart = useCartStore();
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);
  useEffect(() => {
    setMenu(false);
    useCartStore.getState().closeDrawer();
  }, [path]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        useCartStore.getState().closeDrawer();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  if (path.startsWith("/admin"))
    return <main className="min-h-screen bg-carbon">{children}</main>;
  function theme() {
    const el = document.documentElement;
    const dark = getComputedStyle(el).colorScheme === "dark";
    el.dataset.mode = dark ? "light" : "dark";
    try {
      localStorage.setItem("avior-mode", el.dataset.mode);
    } catch {}
  }
  return (
    <>
      <div className="store">
        <header>
          <Link className="logo" href="/">
            AVIOR
          </Link>
          <nav data-open={menu}>
            {[
              ["/", "Home"],
              ["/collections", "Collection"],
              ["/instagram", "Instagram"],
              ["/about", "Our story"],
              ["/contact", "Contact"],
            ].map(([href, name]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                aria-current={path === href ? "page" : undefined}
              >
                {name}
              </Link>
            ))}
          </nav>
          <div className="row tools">
            <button aria-label="Toggle dark mode" onClick={theme}>
              ◐
            </button>
            <button
              className="row"
              aria-label="Shopping bag"
              onClick={() => {
                setMenu(false);
                cart.openDrawer();
              }}
            >
              <svg
                width="22"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M4 7H20L21 22H3Z M8 10V6a4 4 0 0 1 8 0v4" />
              </svg>
              {cart.itemCount()}
            </button>
            <button
              className="menu"
              aria-expanded={menu}
              aria-label="Menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? "×" : "☰"}
            </button>
          </div>
        </header>
        {s.announcementBar.enabled && (
          <p className="notice">{s.announcementBar.text}</p>
        )}
        <main>{children}</main>
        <footer>
          <button
            className="logo"
            onClick={useAdminStore.getState().incrementClick}
          >
            AVIOR
          </button>
          <span>خاراس، فلسطين</span>
          <a href={"https://instagram.com/" + s.instagramHandle}>Instagram ↗</a>
          <a href="https://t.me/aviorluxury">Telegram ↗</a>
          <a href={"https://wa.me/" + s.whatsappNumber}>WhatsApp ↗</a>
        </footer>
        {cart.isDrawerOpen && <Bag drawer />}
      </div>
      <AdminLoginModal />
    </>
  );
}
