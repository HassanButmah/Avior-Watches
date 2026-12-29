export function POST() {
  return Response.json(
    { ok: false, message: "Card payments are unavailable." },
    { status: 503 },
  );
}
