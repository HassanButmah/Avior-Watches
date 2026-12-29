import { getSettings } from "@/lib/data";
import Image from "next/image";
export default async function Page() {
  const s = await getSettings();
  return (
    <section className="wrap split">
      <article>
        <small>Kharas · Palestine</small>
        <h1>Contact</h1>
        <p dir="rtl">
          للطلب والاستفسار عن التوصيل، تواصل معنا على واتساب أو إنستغرام.
        </p>
        <a className="pill" href={"https://wa.me/" + s.whatsappNumber}>
          WhatsApp · +{s.whatsappNumber} ↗
        </a>
        <a href={"https://instagram.com/" + s.instagramHandle}>
          Instagram · @{s.instagramHandle} ↗
        </a>
        <a href="https://t.me/aviorluxury">Telegram · @aviorluxury ↗</a>
      </article>
      <div className="shot">
        <Image src="/shop/620-0.jpg" alt="Rose Wire" fill />
      </div>
    </section>
  );
}
