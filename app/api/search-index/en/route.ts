import { buildSearchIndex } from "@/lib/search";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    items: buildSearchIndex("en"),
    generatedAt: new Date().toISOString(),
  });
}
