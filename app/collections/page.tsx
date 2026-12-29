import { getProducts } from "@/lib/data";
import { Collection } from "@/components/Shop";
export default async function Page() {
  return <Collection items={await getProducts()} />;
}
