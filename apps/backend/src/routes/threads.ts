import { Elysia, t } from "elysia";
import { PrismaClient } from "@prisma/client";
import type { CreateThreadPayload } from "@threads-clone/shared";

const prisma = new PrismaClient();

export const threadRoutes = new Elysia({ prefix: "/api/threads" })
  // GET /api/threads - list feed
  .get(
    "/",
    async ({ query }) => {
      const { cursor, limit = "20" } = query;
      const take = Math.min(parseInt(limit), 50);

      const threads = await prisma.thread.findMany({
        take,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
        where: { visibility: "PUBLIC", replyToId: null },
        include: {
          author: true,
          media: { orderBy: { order: "asc" } },
          _count: { select: { likes: true, replies: true, reposts: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      const lastThread = threads[threads.length - 1];

      return {
        threads: threads.map((t) => ({
          ...t,
          likesCount: t._count.likes,
          repliesCount: t._count.replies,
          repostsCount: t._count.reposts,
        })),
        nextCursor: threads.length === take ? lastThread?.id : undefined,
        hasMore: threads.length === take,
      };
    },
    {
      query: t.Object({
        cursor: t.Optional(t.String()),
        limit: t.Optional(t.String()),
      }),
    }
  )

  // GET /api/threads/:id
  .get("/:id", async ({ params, error }) => {
    const thread = await prisma.thread.findUnique({
      where: { id: params.id },
      include: {
        author: true,
        media: { orderBy: { order: "asc" } },
        _count: { select: { likes: true, replies: true, reposts: true } },
      },
    });

    if (!thread) return error(404, { error: "Thread tidak ditemukan" });

    return {
      ...thread,
      likesCount: thread._count.likes,
      repliesCount: thread._count.replies,
      repostsCount: thread._count.reposts,
    };
  })

  // POST /api/threads
  .post(
    "/",
    async ({ body, error }) => {
      // TODO: Get authorId from JWT auth middleware
      const TEMP_USER_ID = "placeholder-user-id";

      const { content, visibility = "public", media = [], replyTo } = body;

      if (!content.trim() && media.length === 0) {
        return error(400, { error: "Konten utas tidak boleh kosong" });
      }

      const thread = await prisma.thread.create({
        data: {
          content: content.trim(),
          visibility:
            visibility === "followers"
              ? "FOLLOWERS"
              : visibility === "mentioned"
              ? "MENTIONED"
              : "PUBLIC",
          authorId: TEMP_USER_ID,
          replyToId: replyTo,
          media: {
            create: media.map((m, i) => ({
              type: m.type,
              url: m.url,
              altText: m.altText,
              order: i,
            })),
          },
        },
        include: {
          author: true,
          media: true,
          _count: { select: { likes: true, replies: true, reposts: true } },
        },
      });

      return {
        success: true,
        thread: {
          ...thread,
          likesCount: thread._count.likes,
          repliesCount: thread._count.replies,
          repostsCount: thread._count.reposts,
        },
      };
    },
    {
      body: t.Object({
        content: t.String(),
        visibility: t.Optional(
          t.Union([
            t.Literal("public"),
            t.Literal("followers"),
            t.Literal("mentioned"),
          ])
        ),
        replyTo: t.Optional(t.String()),
        media: t.Optional(
          t.Array(
            t.Object({
              type: t.Union([
                t.Literal("image"),
                t.Literal("video"),
                t.Literal("gif"),
              ]),
              url: t.String(),
              altText: t.Optional(t.String()),
            })
          )
        ),
      }),
    }
  )

  // DELETE /api/threads/:id
  .delete("/:id", async ({ params, error }) => {
    try {
      await prisma.thread.delete({ where: { id: params.id } });
      return { success: true };
    } catch {
      return error(404, { error: "Thread tidak ditemukan" });
    }
  })

  // POST /api/threads/:id/like
  .post("/:id/like", async ({ params }) => {
    // TODO: Get userId from JWT
    const TEMP_USER_ID = "placeholder-user-id";

    const existing = await prisma.like.findUnique({
      where: { userId_threadId: { userId: TEMP_USER_ID, threadId: params.id } },
    });

    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      return { liked: false };
    }

    await prisma.like.create({
      data: { userId: TEMP_USER_ID, threadId: params.id },
    });
    return { liked: true };
  });
