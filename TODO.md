# BrainBuzz Kids — Gamifikasi Upgrade TODO

## Step 1 — Analisis & persiapan
- [x] Memahami struktur repo: localStorage, quiz flow, dashboard.
- [ ] Membuat implementasi tier level dari XP.

## Step 2 — Sistem Level (berdasarkan XP tiers)
- [ ] Update perhitungan level di `src/lib/localStorage.ts` (tier: 0-100 Pemula, 101-250 Pintar, 251-500 Jenius Muda, 501+ Master BrainBuzz).
- [ ] Pastikan level yang ditampilkan di dashboard dan raport konsisten.

## Step 3 — Progress kategori per kategori (target 10)
- [ ] Tambahkan field progress kategori di `PlayerData` (aggregate answered/correct/wrong per kategori) dengan cap 10.
- [ ] Update `QuizClient` untuk menginkrementasi progress saat soal dijawab.
- [ ] Update UI kategori di dashboard: progress bar + teks “X/10 selesai” per kategori (tanpa mengubah layout utama).

## Step 4 — Feedback edukatif setelah jawab soal
- [ ] Tambah `explanation` pada setiap question di `src/lib/quizData.ts`.
- [ ] Update `QuizQuestion` untuk menampilkan: benar/salah + jawaban benar + penjelasan singkat.
- [ ] Pastikan feedback muncul pada banner card header saat `answerState`.

## Step 5 — Streak harian + bonus XP
- [ ] Panggil `checkAndUpdateStreak` saat memulai sesi quiz.
- [ ] Tambahkan bonus XP berdasarkan milestones streak (mis. 3, 5, 7 hari) dan tampilkan toast.

## Step 6 — Halaman Raport / Hasil Belajar
- [ ] Buat page `src/app/raport/page.tsx`.
- [ ] Tambahkan nav link “Raport” tanpa mengubah style utama.
- [ ] Hitung kategori terkuat & perlu dilatih dari progress kategori.

## Step 7 — Syarat badge yang lebih jelas
- [ ] Tambah metadata “syarat” pada badge di `src/lib/quizData.ts`.
- [ ] Update `BadgeShowcase` dan section badge unlock di `QuizResult` untuk menampilkan syarat.

## Step 8 — Tingkat kesulitan soal (Mudah/Sedang/Sulit)
- [ ] Tambah UI pemilihan difficulty pada `CategorySelector`.
- [ ] Update `QuizClient` untuk mengalikan XP benar sesuai difficulty (10/20/30).
- [ ] Opsional: sesuaikan timer bila diperlukan (default tetap 15 detik supaya UX tidak berubah).

## Step 9 — Animasi ringan gamifikasi
- [ ] Tambahkan animasi saat XP/level/badge unlock terjadi (gunakan class yang sudah ada semaksimal mungkin).

## Step 10 — Penyimpanan data & migrasi aman
- [ ] Update `defaultPlayer` dan tipe `PlayerData` agar aman untuk data lama (fallback default field baru).
- [ ] Simpan tambahan field dari progress & riwayat ringkas.

## Step 11 — Testing & build
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Manual test: main quiz, cek XP tiers/level, progress kategori, feedback, streak, raport, badge syarat, difficulty.

