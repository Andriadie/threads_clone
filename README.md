# 🧵 Threads Clone

Monorepo clone tampilan Threads dari Meta, dibangun dengan Bun + TypeScript.

## Stack

| Layer | Teknologi |
|-------|-----------|
| **Frontend** | Vite + React + Tailwind CSS |
| **Backend** | ElysiaJS + Bun |
| **Database ORM** | Prisma |
| **Shared** | TypeScript types & utils |
| **Package Manager** | Bun Workspaces |

## Struktur Monorepo

```
threads-clone/
├── apps/
│   ├── frontend/          # React + Vite app
│   │   └── src/
│   │       ├── components/
│   │       │   ├── layout/    # Sidebar, Header
│   │       │   ├── threads/   # ThreadCard, NewThreadModal, dll
│   │       │   └── ui/        # Komponen umum (Avatar, Icons)
│   │       ├── hooks/         # useNewThread, dll
│   │       ├── lib/           # utils, mock-data
│   │       └── pages/         # HomePage, SearchPage, dll
│   └── backend/           # ElysiaJS API server
│       ├── src/
│       │   ├── routes/        # threads.ts, users.ts
│       │   └── index.ts       # Entry point
│       └── prisma/
│           └── schema.prisma  # Database schema
└── packages/
    └── shared/            # Shared types antara FE & BE
        └── src/index.ts
```

## Setup & Menjalankan

### 1. Install dependencies

```bash
bun install
```

### 2. Setup Backend (opsional, karena FE pakai mock data)

```bash
cd apps/backend
cp .env.example .env
# Edit DATABASE_URL di .env sesuai PostgreSQL kamu

bun run db:push       # Push schema ke database
bun run db:generate   # Generate Prisma client
```

### 3. Jalankan Frontend (UI sudah bisa jalan tanpa backend)

```bash
# Di root monorepo:
bun run dev:fe

# Buka http://localhost:5173
```

### 4. Jalankan Backend (opsional)

```bash
bun run dev:be
# API tersedia di http://localhost:3000
# Swagger docs di http://localhost:3000/swagger
```

### 5. Jalankan semua sekaligus

```bash
bun run dev
```

## Fitur UI yang Sudah Ada

- ✅ Sidebar navigasi (Beranda, Cari, Utas Baru, Aktivitas, Profil)
- ✅ Modal "Utas baru" dengan composer lengkap
- ✅ Multi-draft (tambah utas berantai)
- ✅ Upload media (preview gambar)
- ✅ Selector opsi balasan (Semua / Pengikut / Disebutkan)
- ✅ Feed dengan thread cards
- ✅ Like, reply, repost, share actions
- ✅ Dark mode konsisten seperti Threads asli

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/threads` | Feed utas |
| GET | `/api/threads/:id` | Detail utas |
| POST | `/api/threads` | Buat utas baru |
| DELETE | `/api/threads/:id` | Hapus utas |
| POST | `/api/threads/:id/like` | Toggle like |
| GET | `/api/users/:username` | Profil user |
| GET | `/api/users/:username/threads` | Utas user |

## Rencana Pengembangan

- [ ] Autentikasi JWT
- [ ] Upload gambar ke object storage (S3/R2)
- [ ] Real-time notifikasi (WebSocket)
- [ ] Infinite scroll feed
- [ ] Pencarian
- [ ] Halaman profil lengkap
- [ ] Thread detail & reply chain
