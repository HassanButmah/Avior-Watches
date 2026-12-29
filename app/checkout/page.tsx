import { Bag } from "@/components/Bag";
import { getSettings, getProducts } from "@/lib/data";
export default async function Page() {
  return (
    <Bag
      checkout
      products={(await getProducts()).map(
        ({ id, category, inStock, price }) => ({
          id,
          category,
          inStock,
          price,
        }),
      )}
      phone={(await getSettings()).whatsappNumber}
    />
  );
}
