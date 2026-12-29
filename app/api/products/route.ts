import { getProductById, getProducts, save } from "@/lib/data";
import { authorized, failure } from "@/lib/admin";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(await getProducts());
}
async function change(req: Request) {
  if (!authorized()) return failure("Sign in first", 401);
  const p = await req.json().catch(() => null);
  if (!Number.isSafeInteger(p?.id) || p.id < 1 || p.id > 2147483647)
    return failure("Invalid ID", 400);
  if (req.method !== "DELETE") {
    if (
      ![
        p.name,
        p.nameAr,
        p.category,
        p.image,
        p.description,
        p.descriptionAr,
      ].every((x) => typeof x === "string" && x.length < 3000) ||
      !p.name.trim() ||
      !Array.isArray(p.features) ||
      !p.features.every((v: unknown) => typeof v === "string") ||
      !Number.isFinite(p.price) ||
      p.price < 0 ||
      typeof p.inStock !== "boolean" ||
      !/^([/](shop|images)[/]|https:[/][/])/.test(p.image)
    )
      return failure("Check product details, price and image URL.", 400);
    if (req.method === "POST" && (await getProductById(p.id)))
      return failure("Product already exists", 409);
  }
  try {
    await save(p.id, req.method === "DELETE" ? null : p);
    return Response.json({ ok: true });
  } catch {
    return failure();
  }
}
export { change as POST, change as PUT, change as DELETE };
