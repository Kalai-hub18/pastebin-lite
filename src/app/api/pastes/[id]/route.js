export const runtime = "nodejs";


import { redis } from "../../../../lib/redis";

function getNow(req) {
  if (process.env.TEST_MODE === "1") {
    const testNow = req.headers.get("x-test-now-ms");
    if (testNow) {
      return Number(testNow);
    }
  }
  return Date.now();
}

export async function GET(req, { params }) {
  const { id } = await params;
  const key = `paste:${id}`;

  const paste = await redis.get(key);

  // Missing paste
  if (!paste) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const now = getNow(req);

  //  Expired paste
  if (paste.expires_at !== null && now >= paste.expires_at) {
    return Response.json({ error: "Expired" }, { status: 404 });
  }

  // View limit exceeded
  if (paste.remaining_views !== null && paste.remaining_views <= 0) {
    return Response.json({ error: "No views left" }, { status: 404 });
  }

  // Decrement view count
  if (paste.remaining_views !== null) {
    paste.remaining_views -= 1;
    await redis.set(key, paste);
  }

  //  Response
  return Response.json(
    {
      content: paste.content,
      remaining_views: paste.remaining_views,
      expires_at:
        paste.expires_at !== null
          ? new Date(paste.expires_at).toISOString()
          : null,
    },
    { status: 200 }
  );
}
