import { Bag } from "@/components/Bag";
import { getSettings, getProducts } from "@/lib/data";
export default async function Page() {
  return (
    <Bag
      checkout
      products={await getProducts()}
      phone={(await getSettings()).whatsappNumber}
    />
  );
}
