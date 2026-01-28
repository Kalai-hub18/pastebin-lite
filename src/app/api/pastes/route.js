
export const runtime = "nodejs";

import { redis } from "../../../lib/redis";
import crypto from "crypto";

export async function POST(req) {
  try {
    const body = await req.json();
    const { content, ttl_seconds, max_views } = body;

    // validation
    if (!content || typeof content !== "string" || content.trim() === "") {
      return Response.json(
        { error: "Content must be a non-empty string" },
        { status: 400 }
      );
    }

    if (ttl_seconds !== undefined) {
      if (!Number.isInteger(ttl_seconds) || ttl_seconds < 1) {
        return Response.json(
          { error: "ttl_seconds must be an integer >= 1" },
          { status: 400 }
        );
      }
    }

    if (max_views !== undefined) {
      if (!Number.isInteger(max_views) || max_views < 1) {
        return Response.json(
          { error: "max_views must be an integer >= 1" },
          { status: 400 }
        );
      }
    }

//   id generation
    const id = crypto.randomUUID();
    const createdAt = Date.now();

//    expiry logic
    const expiresAt =
      ttl_seconds !== undefined
        ? createdAt + ttl_seconds * 1000
        : null;

// paste object
    const paste = {
      id,
      content,
      created_at: createdAt,
      expires_at: expiresAt,
      max_views: max_views ?? null,
      remaining_views: max_views ?? null,
    };

    // Save to Redis
    await redis.set(`paste:${id}`, paste);

    //  Response
    return Response.json(
      {
        id,
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }
}
