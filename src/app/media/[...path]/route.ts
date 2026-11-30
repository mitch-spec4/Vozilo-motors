import { getBytes } from "@/lib/storage";

/** Only uploaded listing photographs are ever served from here, never any other stored document. */
const PATTERN = /^uploads\/[a-z0-9]{5,32}\/[a-f0-9]{32}\.(?:jpg|png|webp)$/;

export async function GET(_req: Request, ctx: RouteContext<"/media/[...path]">) {
  const { path } = await ctx.params;
  const pathname = path.join("/");
  if (!PATTERN.test(pathname)) return new Response("Not found", { status: 404 });

  const file = await getBytes(pathname);
  if (!file) return new Response("Not found", { status: 404 });

  return new Response(file.body, {
    headers: {
      "Content-Type": file.contentType,
      // File names are random and never reused, so they can be cached for a year.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
