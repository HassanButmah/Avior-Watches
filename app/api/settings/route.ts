import { getSettings, save } from "@/lib/data";
import { authorized, failure } from "@/lib/admin";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(await getSettings());
}
export async function PUT(req: Request) {
  if (!authorized()) return failure("Sign in first", 401);
  const s = await req.json().catch(() => null);
  if (
    !s ||
    typeof s.whatsappNumber !== "string" ||
    !/^\d{8,15}$/.test(s.whatsappNumber) ||
    typeof s.instagramHandle !== "string" ||
    !/^\w[.\w]{0,29}$/.test(s.instagramHandle) ||
    typeof s.announcementBar?.text !== "string" ||
    typeof s.announcementBar.enabled !== "boolean"
  )
    return failure("Check phone digits and Instagram username.", 400);
  try {
    await save(0, s);
    return Response.json({ ok: true });
  } catch {
    return failure();
  }
}
