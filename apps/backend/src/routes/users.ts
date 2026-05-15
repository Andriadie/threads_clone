import { Elysia, t } from "elysia";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const userRoutes = new Elysia({ prefix: "/api/users" })
  // GET /api/users/:username
  .get("/:username", async ({ params, error }) => {
    const user = await prisma.user.findUnique({
      where: { username: params.username },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatarUrl: true,
        bio: true,
        isVerified: true,
        createdAt: true,
        _count: {
          select: { followers: true, following: true, threads: true },
        },
      },
    });

    if (!user) return error(404, { error: "Pengguna tidak ditemukan" });

    return {
      ...user,
      followersCount: user._count.followers,
      followingCount: user._count.following,
      threadsCount: user._count.threads,
    };
  })

  // GET /api/users/:username/threads
  .get("/:username/threads", async ({ params, query, error }) => {
    const user = await prisma.user.findUnique({
      where: { username: params.username },
    });

    if (!user) return error(404, { error: "Pengguna tidak ditemukan" });

    const { cursor, limit = "20" } = query;
    const take = Math.min(parseInt(limit), 50);

    const threads = await prisma.thread.findMany({
      take,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      where: { authorId: user.id, replyToId: null },
      include: {
        author: true,
        media: { orderBy: { order: "asc" } },
        _count: { select: { likes: true, replies: true, reposts: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return {
      threads: threads.map((t) => ({
        ...t,
        likesCount: t._count.likes,
        repliesCount: t._count.replies,
        repostsCount: t._count.reposts,
      })),
      nextCursor:
        threads.length === take
          ? threads[threads.length - 1]?.id
          : undefined,
      hasMore: threads.length === take,
    };
  }, {
    query: t.Object({
      cursor: t.Optional(t.String()),
      limit: t.Optional(t.String()),
    }),
  });
