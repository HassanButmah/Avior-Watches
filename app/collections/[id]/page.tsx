import { notFound } from "next/navigation";
import { getProductById, getSettings } from "@/lib/data";
import { Detail } from "@/components/Bag";
export default async function Page({ params }: { params: { id: string } }) {
  const p = await getProductById(Number(params.id));
  if (!p) notFound();
  return <Detail p={p} phone={(await getSettings()).whatsappNumber} />;
}
