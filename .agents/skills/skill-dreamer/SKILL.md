---
name: skill-dreamer
version: 2.0.0
description: >
  Universal meta-skill untuk mengaudit, menyaring pelajaran (BetterLesson), dan meng-upgrade
  `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, serta `.agents/skills/*/SKILL.md` berdasarkan
  riwayat `git log`, `git diff`, dan bug berulang. Kompatibel lintas agen (Muse WA, Claude Code,
  GPT/Codex CLI, Cursor, Aider, Gemini). JANGAN aktifkan saat user hanya meminta build fitur baru,
  redesign UI, atau perbaikan bug aplikasi biasa.
---

# Skill Dreamer v2 — Universal Multi-Agent Edition

Gunakan skill ini untuk menyuling pengalaman kerja nyata (*bug*, revisi berulang, konflik aturan, dan koreksi user) menjadi pembaruan instruksi yang tajam, ringkas, dan tahan lama di atas **model AI apa pun** (Muse WA, Claude, GPT/Codex, Gemini, DeepSeek).

---

## 0. Pagar Keamanan Wajib (Safety & Approval Guardrails)

1. **Read-Only pada Kode Aplikasi:** **DILARANG** mengubah kode sumber aplikasi (`src/`, `app/`, `components/`, `package.json`, `prisma/`, `.env*`). Ruang lingkup tulis HANYA file dokumentasi agen & skill (`AGENTS.md`, `CLAUDE.md`, `.agents/skills/*/SKILL.md`, `references/*.md`).
2. **Human-in-the-Loop Approval Gate:** **DILARANG** langsung menimpa file skill atau melakukan `git commit` sebelum menampilkan **Dream Digest** dan menerima persetujuan eksplisit dari user.
3. **Anti-Duplicate Rule:** Selalu timpa (*overwrite*) file aktif (`SKILL.md` / `AGENTS.md`). **DILARANG** membuat salinan aktif seperti `SKILL_v2.md`, `SKILL_copy.md`, atau `AGENTS_new.md` di folder yang dibaca agen (pindahkan arsip lama ke `_archive/` lokal jika diminta).
4. **Branch Safety (Jika di Git Repo):** Saat memperbarui proyek *existing* yang terhubung ke CI/CD (seperti Vercel), selalu sarankan atau kerjakan di branch terpisah (`chore/skill-dreamer-<tanggal>`) agar tidak memicu *redeploy* otomatis sebelum user setuju.

---

## 1. Adaptasi Lingkungan Agen (Auto-Detect Mode)

Deteksi kemampuan lingkungan tempat kamu dijalankan—jangan memanggil perintah yang tidak tersedia:
- **Mode A — Cloud / Chat Agent (mis. Muse WA, Web Chat):** Baca `git log` / `git diff` lewat integrasi repo GitHub atau *prompt* yang ditempel user. Kirim **Dream Digest** dalam format teks ringkas (ramah layar HP) dan tunggu balasan singkat (*"Gas update"*).
- **Mode B — Local CLI / IDE Agent (mis. Claude Code, Codex CLI, Cursor, Aider):** Jalankan `git log -n 15 --stat` dan `git diff HEAD~5..HEAD` langsung di terminal (read-only), hitung jumlah baris tiap `SKILL.md` (`wc -l`), lalu tampilkan ringkasan *diff* di terminal sebelum menulis file.

---

## 2. Siklus Eksekusi 4 Fase (Closed-Loop Distillation)

### Fase 1 — Forensics (Cari Pola, Bukan *One-Off Hotfix*)
1. Pindai `AGENTS.md` / `CLAUDE.md`, semua file di `.agents/skills/*/SKILL.md`, dan riwayat **10–15 commit terakhir**.
2. Identifikasi **pola berulang** (muncul $\ge 2$ kali atau berdampak fatal):
   - Kegagalan `npm run build` / TypeScript / *case-sensitivity* Linux.
   - *Hydration mismatch*, *layout overflow* di `360px`, atau tabrakan CSS/animasi.
   - *Trigger bleed* (skill yang tidak relevan ikut aktif).
   - Koreksi manual yang berulang kali diminta user.
3. **Abaikan** perbaikan darurat sekali pakai (*one-off hotfix*) agar aturan tidak membengkak oleh kasus langka.

### Fase 2 — Deduplikasi & Anti-Bloat (`< 450` Baris)
1. **Single Source of Truth:** Jika satu aturan muncul di dua file berbeda (misal di `AGENTS.md` dan `SKILL.md`), sisakan di **1 tempat paling relevan** dan hapus duplikatnya.
2. **Progressive Disclosure (`references/`):** Jika sebuah `SKILL.md` melebihi **450 baris**, pindahkan templat statis panjang (misal contoh `robots.ts`, `sitemap.ts`, `vercel.json`, atau skema JSON) ke subfolder `references/` dan cukup sisakan tautan pendek di file utama.
3. **Hapus Aturan Usang:** Pangkas instruksi yang merujuk ke library, folder, atau konvensi yang sudah tidak ada di `package.json` / struktur repo.

### Fase 3 — Kalibrasi Portabilitas & *BetterLesson*
1. **Model-Agnostic Phrasing:** Tulis semua aturan secara eksplisit dan netral—hindari instruksi yang hanya dipahami satu vendor/model tertentu agar tetap patuh saat dijalankan di Claude, GPT, Gemini, maupun model *open-weight*.
2. **Kalibrasi YAML `description`:** Pastikan setiap `SKILL.md` mengikuti format:
   `[Fungsi Utama] + [Kata Kunci Pemicu Eksplisit] + JANGAN gunakan untuk [domain skill tetangga].`
3. **Sertakan Alasan ("Why"):** Setiap pelajaran baru wajib menyertakan 1 kalimat alasan teknis (contoh: *"Wajib `min-w-0` pada anak grid karena angka panjang memiliki `min-width: auto` yang mendorong kolom melebihi `360px`."*).
4. **Versioning & Changelog:** Naikkan `version:` di YAML frontmatter dan catat 1–2 baris ringkas di bagian `## Changelog` bawah file.

### Fase 4 — Laporan *Dream Digest* (Wajib Sebelum Menulis)
Keluarkan laporan ringkas dalam format standar berikut, lalu **berhenti dan tunggu konfirmasi user**:

```markdown
## Dream Digest — [Nama Repo / Workspace]
- **Scope Scanned:** [jumlah commit & file skill yang diaudit]
- **Lessons Learned (Max 3):**
  1. [Aturan baru] — *Why:* [alasan teknis singkat]
- **Conflicts / Bloat Resolved:**
  - [Aturan duplikat / trigger bleed / baris berlebih yang dipangkas]
- **Proposed Updates:**
  - `[path/file]` (`vX.Y.Z` → `vX.Y.Z+1`): [ringkasan perubahan 1 baris]

Balas **"Gas update"** untuk menerapkan perubahan ini (atau sebutkan nomor yang ingin dibatalkan).
```

---

## 3. Cara Pemasangan Universal (Copy ke Agen Mana Pun)

| Agen / Platform | Lokasi File |
| :--- | :--- |
| **Muse (WhatsApp) / Multi-Agent Repo** | `.agents/skills/skill-dreamer/SKILL.md` |
| **Claude Code** | `.claude/skills/skill-dreamer/SKILL.md` atau `~/.claude/skills/skill-dreamer/SKILL.md` |
| **GPT / Codex CLI** | `.codex/skills/skill-dreamer/SKILL.md` atau `~/.codex/skills/skill-dreamer/SKILL.md` |
| **Cursor** | `.cursor/rules/skill-dreamer.mdc` |
| **Aider / Model Lain** | `aider --read "path/to/SKILL.md"` atau tempel isi file di awal sesi |

---

## Changelog
- **`v2.0.0`:**
  - Menyatukan edisi lokal dan cloud (**Muse WA**) menjadi satu spesifikasi **Universal Multi-Agent** (`Auto-Detect Mode A/B`).
  - Menambahkan aturan **Read-Only pada kode aplikasi**, **Human-in-the-Loop Approval Gate**, **Branch Safety**, serta **Anti-Duplicate Rule**.
  - Menstandarkan **Model-Agnostic Phrasing**, batas maksimal **3 pelajaran per siklus** (filter *one-off hotfix*), dan format **Dream Digest** yang ringkas di layar HP maupun terminal.