export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgGradient: string;
  description: string;
  questions: Question[];
}

export const categories: Category[] = [
  {
    id: 'pengetahuan-umum',
    name: 'Pengetahuan Umum',
    emoji: '🌍',
    color: '#3B82F6',
    bgGradient: 'from-blue-400 to-blue-600',
    description: 'Wawasan dunia dan fakta menarik',
    questions: [
      { id: 'pu-01', question: 'Ibu kota negara Indonesia adalah...', options: ['Surabaya', 'Jakarta', 'Bandung', 'Medan'], correct: 1 },
      { id: 'pu-02', question: 'Bendera Indonesia terdiri dari warna...', options: ['Merah, Putih, Biru', 'Merah dan Putih', 'Hijau dan Putih', 'Merah dan Kuning'], correct: 1 },
      { id: 'pu-03', question: 'Presiden pertama Indonesia adalah...', options: ['Soeharto', 'Habibie', 'Soekarno', 'Megawati'], correct: 2 },
      { id: 'pu-04', question: 'Planet terbesar di tata surya kita adalah...', options: ['Saturnus', 'Bumi', 'Jupiter', 'Neptunus'], correct: 2 },
      { id: 'pu-05', question: 'Hewan apakah yang merupakan mamalia terbesar di darat?', options: ['Kuda Nil', 'Gajah Afrika', 'Badak', 'Jerapah'], correct: 1 },
      { id: 'pu-06', question: 'Berapa jumlah provinsi di Indonesia saat ini?', options: ['34', '36', '38', '32'], correct: 2 },
      { id: 'pu-07', question: 'Laut terluas di dunia adalah...', options: ['Samudra Atlantik', 'Samudra Hindia', 'Samudra Pasifik', 'Samudra Arktik'], correct: 2 },
      { id: 'pu-08', question: 'Hari Kemerdekaan Indonesia diperingati setiap tanggal...', options: ['17 Agustus', '1 Juni', '20 Mei', '28 Oktober'], correct: 0 },
      { id: 'pu-09', question: 'Gunung tertinggi di Indonesia adalah...', options: ['Gunung Merapi', 'Gunung Rinjani', 'Puncak Jaya', 'Gunung Semeru'], correct: 2 },
      { id: 'pu-10', question: 'Bahasa resmi di negara Brazil adalah...', options: ['Spanyol', 'Portugis', 'Inggris', 'Prancis'], correct: 1 },
      { id: 'pu-11', question: 'Siapakah penemu bola lampu?', options: ['Albert Einstein', 'Thomas Edison', 'Isaac Newton', 'Nikola Tesla'], correct: 1 },
      { id: 'pu-12', question: 'Berapa banyak sisi pada bangun datar segi enam?', options: ['5', '7', '6', '8'], correct: 2 },
    ],
  },
  {
    id: 'matematika',
    name: 'Matematika',
    emoji: '🔢',
    color: '#8B5CF6',
    bgGradient: 'from-violet-400 to-violet-600',
    description: 'Angka, hitung, dan logika',
    questions: [
      { id: 'mt-01', question: '125 × 8 = ...', options: ['900', '1000', '1100', '950'], correct: 1 },
      { id: 'mt-02', question: 'Hasil dari 2.500 ÷ 25 adalah...', options: ['100', '10', '1000', '250'], correct: 0 },
      { id: 'mt-03', question: 'Kelipatan Persekutuan Terkecil (KPK) dari 12 dan 18 adalah...', options: ['6', '24', '36', '72'], correct: 2 },
      { id: 'mt-04', question: 'Berapa luas persegi dengan sisi 9 cm?', options: ['18 cm²', '36 cm²', '81 cm²', '72 cm²'], correct: 2 },
      { id: 'mt-05', question: '³√216 = ...', options: ['4', '5', '7', '6'], correct: 3 },
      { id: 'mt-06', question: 'Nilai dari 3² + 4² adalah...', options: ['25', '49', '14', '7'], correct: 0 },
      { id: 'mt-07', question: 'Sebuah lingkaran memiliki diameter 14 cm. Kelilingnya adalah... (π = 22/7)', options: ['22 cm', '44 cm', '88 cm', '154 cm'], correct: 1 },
      { id: 'mt-08', question: 'Jika 3x + 7 = 22, maka x = ...', options: ['3', '4', '5', '6'], correct: 2 },
      { id: 'mt-09', question: 'Pecahan 3/4 dalam bentuk persen adalah...', options: ['34%', '43%', '75%', '80%'], correct: 2 },
      { id: 'mt-10', question: 'Rata-rata dari 60, 75, 80, 85 adalah...', options: ['72', '75', '80', '76.25'], correct: 1 },
      { id: 'mt-11', question: 'Volume balok dengan p=10, l=5, t=4 cm adalah...', options: ['200 cm³', '190 cm³', '150 cm³', '220 cm³'], correct: 0 },
      { id: 'mt-12', question: 'FPB dari 48 dan 36 adalah...', options: ['6', '9', '12', '18'], correct: 2 },
    ],
  },
  {
    id: 'ipa',
    name: 'IPA',
    emoji: '🔬',
    color: '#10B981',
    bgGradient: 'from-emerald-400 to-emerald-600',
    description: 'Sains dan alam sekitar kita',
    questions: [
      { id: 'ipa-01', question: 'Proses tumbuhan membuat makanan sendiri disebut...', options: ['Respirasi', 'Fotosintesis', 'Transpirasi', 'Fermentasi'], correct: 1 },
      { id: 'ipa-02', question: 'Zat yang diperlukan tumbuhan untuk fotosintesis selain air adalah...', options: ['Oksigen', 'Nitrogen', 'Karbon dioksida', 'Hidrogen'], correct: 2 },
      { id: 'ipa-03', question: 'Hewan yang berkembang biak dengan cara bertelur disebut...', options: ['Vivipar', 'Ovipar', 'Ovovivipar', 'Vegetatif'], correct: 1 },
      { id: 'ipa-04', question: 'Organ pernapasan utama manusia adalah...', options: ['Jantung', 'Hati', 'Paru-paru', 'Ginjal'], correct: 2 },
      { id: 'ipa-05', question: 'Gaya yang menyebabkan benda jatuh ke bumi disebut...', options: ['Gaya Magnet', 'Gaya Gravitasi', 'Gaya Gesek', 'Gaya Pegas'], correct: 1 },
      { id: 'ipa-06', question: 'Energi panas matahari diubah menjadi listrik menggunakan...', options: ['Kincir angin', 'Panel surya', 'Generator', 'Turbin'], correct: 1 },
      { id: 'ipa-07', question: 'Lapisan bumi paling luar disebut...', options: ['Mantel', 'Inti', 'Kerak', 'Astenosfer'], correct: 2 },
      { id: 'ipa-08', question: 'Hewan yang termasuk dalam kelompok amfibi adalah...', options: ['Ular', 'Buaya', 'Katak', 'Kadal'], correct: 2 },
      { id: 'ipa-09', question: 'Perubahan air menjadi uap air disebut...', options: ['Kondensasi', 'Evaporasi', 'Presipitasi', 'Infiltrasi'], correct: 1 },
      { id: 'ipa-10', question: 'Benda yang dapat menarik benda logam disebut...', options: ['Konduktor', 'Isolator', 'Magnet', 'Elektroda'], correct: 2 },
      { id: 'ipa-11', question: 'Vitamin C banyak terdapat pada...', options: ['Ikan', 'Jeruk', 'Nasi', 'Daging'], correct: 1 },
      { id: 'ipa-12', question: 'Perputaran bumi pada porosnya disebut...', options: ['Revolusi', 'Rotasi', 'Translasi', 'Presesi'], correct: 1 },
    ],
  },
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    emoji: '📚',
    color: '#F59E0B',
    bgGradient: 'from-amber-400 to-amber-600',
    description: 'Tata bahasa dan sastra',
    questions: [
      { id: 'bi-01', question: 'Kalimat yang menyatakan perintah disebut kalimat...', options: ['Berita', 'Tanya', 'Perintah', 'Seru'], correct: 2 },
      { id: 'bi-02', question: 'Imbuhan "me-" pada kata "membaca" berfungsi sebagai...', options: ['Kata benda', 'Kata kerja aktif', 'Kata sifat', 'Kata keterangan'], correct: 1 },
      { id: 'bi-03', question: 'Antonim dari kata "hemat" adalah...', options: ['Rajin', 'Malas', 'Boros', 'Kikir'], correct: 2 },
      { id: 'bi-04', question: 'Sinonim dari kata "bagus" adalah...', options: ['Jelek', 'Indah', 'Buruk', 'Kotor'], correct: 1 },
      { id: 'bi-05', question: 'Tanda baca yang digunakan di akhir kalimat tanya adalah...', options: ['Titik (.)', 'Koma (,)', 'Tanda seru (!)', 'Tanda tanya (?)'], correct: 3 },
      { id: 'bi-06', question: 'Paragraf yang kalimat utamanya berada di awal disebut paragraf...', options: ['Induktif', 'Deduktif', 'Campuran', 'Naratif'], correct: 1 },
      { id: 'bi-07', question: '"Bagai air di daun talas" adalah contoh dari...', options: ['Pantun', 'Peribahasa', 'Puisi', 'Syair'], correct: 1 },
      { id: 'bi-08', question: 'Kata "berlari" memiliki imbuhan...', options: ['ber-', 'me-', 'ter-', 'di-'], correct: 0 },
      { id: 'bi-09', question: 'Jenis karangan yang menceritakan urutan kejadian disebut...', options: ['Deskripsi', 'Argumentasi', 'Narasi', 'Eksposisi'], correct: 2 },
      { id: 'bi-10', question: 'Kata benda yang dibentuk dari kata kerja "belajar" adalah...', options: ['Pelajar', 'Terpelajar', 'Dipelajari', 'Mempelajari'], correct: 0 },
      { id: 'bi-11', question: 'Pantun terdiri dari berapa baris?', options: ['2 baris', '3 baris', '4 baris', '6 baris'], correct: 2 },
      { id: 'bi-12', question: 'Makna dari peribahasa "Tong kosong nyaring bunyinya" adalah...', options: ['Orang rajin selalu berhasil', 'Orang yang banyak bicara biasanya sedikit ilmunya', 'Orang yang pendiam biasanya pintar', 'Orang kaya suka pamer'], correct: 1 },
    ],
  },
  {
    id: 'tebak-gambar',
    name: 'Tebak Gambar',
    emoji: '🎨',
    color: '#EC4899',
    bgGradient: 'from-pink-400 to-pink-600',
    description: 'Tebak dari petunjuk visual',
    questions: [
      { id: 'tg-01', question: '🌋 Gambar ini menunjukkan fenomena alam berupa...', options: ['Gempa bumi', 'Gunung meletus', 'Tsunami', 'Banjir'], correct: 1 },
      { id: 'tg-02', question: '🦅 Hewan ini termasuk dalam kelompok...', options: ['Mamalia', 'Reptil', 'Amfibi', 'Aves (Burung)'], correct: 3 },
      { id: 'tg-03', question: '🧲 Benda ini bekerja berdasarkan gaya...', options: ['Gravitasi', 'Gesek', 'Magnet', 'Pegas'], correct: 2 },
      { id: 'tg-04', question: '🌈 Peristiwa optik ini terjadi karena cahaya mengalami...', options: ['Pemantulan', 'Pembiasan dan dispersi', 'Penyerapan', 'Difraksi'], correct: 1 },
      { id: 'tg-05', question: '🏺 Benda ini merupakan hasil kebudayaan zaman...', options: ['Modern', 'Prasejarah/Kuno', 'Renaisans', 'Industri'], correct: 1 },
      { id: 'tg-06', question: '⚗️ Alat laboratorium ini digunakan untuk...', options: ['Mengukur massa', 'Memanaskan zat', 'Menyaring larutan', 'Mengukur volume cairan'], correct: 3 },
      { id: 'tg-07', question: '🌿 Bagian tumbuhan ini berfungsi untuk...', options: ['Menyerap air', 'Fotosintesis', 'Reproduksi', 'Menyangga tubuh'], correct: 1 },
      { id: 'tg-08', question: '🗺️ Garis khatulistiwa membagi bumi menjadi...', options: ['Timur dan Barat', 'Utara dan Selatan', 'Dalam dan Luar', 'Atas dan Bawah'], correct: 1 },
      { id: 'tg-09', question: '🔭 Alat ini digunakan untuk melihat...', options: ['Bakteri', 'Bintang dan planet', 'Sel darah', 'Sidik jari'], correct: 1 },
      { id: 'tg-10', question: '⚡ Simbol ini dalam fisika melambangkan...', options: ['Energi panas', 'Energi listrik/petir', 'Energi kimia', 'Energi mekanik'], correct: 1 },
      { id: 'tg-11', question: '🧬 Gambar ini merupakan struktur dari...', options: ['Sel', 'DNA/Kromosom', 'Protein', 'Virus'], correct: 1 },
      { id: 'tg-12', question: '🌊 Gelombang besar ini disebabkan oleh...', options: ['Angin kencang', 'Gempa bawah laut/Tsunami', 'Pasang surut', 'Badai tropis'], correct: 1 },
    ],
  },
  {
    id: 'logika-anak',
    name: 'Logika Anak',
    emoji: '🧩',
    color: '#06B6D4',
    bgGradient: 'from-cyan-400 to-cyan-600',
    description: 'Asah pikiran dengan teka-teki',
    questions: [
      { id: 'la-01', question: 'Saya punya tangan tapi tidak bisa memegang, punya angka tapi tidak bisa berhitung. Saya adalah...', options: ['Kalkulator', 'Jam dinding', 'Penggaris', 'Buku'], correct: 1 },
      { id: 'la-02', question: 'Jika hari ini Senin, 3 hari lagi adalah hari...', options: ['Rabu', 'Kamis', 'Jumat', 'Sabtu'], correct: 1 },
      { id: 'la-03', question: 'Pola: 2, 4, 8, 16, ... Angka selanjutnya adalah...', options: ['18', '24', '32', '28'], correct: 2 },
      { id: 'la-04', question: 'Ada 5 apel, kamu ambil 3. Berapa apel yang kamu punya?', options: ['2', '3', '5', '8'], correct: 1 },
      { id: 'la-05', question: 'Pola: A, C, E, G, ... Huruf selanjutnya adalah...', options: ['H', 'I', 'J', 'K'], correct: 1 },
      { id: 'la-06', question: 'Sebuah kamar memiliki 4 sudut. Di setiap sudut ada 1 kucing. Setiap kucing melihat 3 kucing lain. Ada berapa kucing?', options: ['3', '4', '12', '16'], correct: 1 },
      { id: 'la-07', question: 'Jika KUCING = 123456 dan KUDA = 1278, maka GADING = ?', options: ['687456', '684356', '687654', '684756'], correct: 0 },
      { id: 'la-08', question: 'Pola: 1, 1, 2, 3, 5, 8, ... Angka selanjutnya adalah...', options: ['11', '12', '13', '14'], correct: 2 },
      { id: 'la-09', question: 'Seorang ayah berusia 30 tahun lebih tua dari anaknya. 5 tahun lagi, ayah 4× lebih tua. Berapa usia anak sekarang?', options: ['5 tahun', '7 tahun', '10 tahun', '8 tahun'], correct: 0 },
      { id: 'la-10', question: 'Benda apa yang semakin diisi semakin ringan?', options: ['Balon', 'Karung', 'Ember', 'Balon udara berisi udara'], correct: 0 },
      { id: 'la-11', question: 'Pola: 3, 6, 12, 24, 48, ... Angka selanjutnya adalah...', options: ['72', '96', '100', '84'], correct: 1 },
      { id: 'la-12', question: 'Jika semua A adalah B, dan semua B adalah C, maka...', options: ['Semua C adalah A', 'Semua A adalah C', 'Semua B adalah A', 'Tidak bisa disimpulkan'], correct: 1 },
    ],
  },
];

export const BADGES = [
  { id: 'badge-first-correct', name: 'Jawaban Pertama', emoji: '⭐', desc: 'Jawab soal pertama dengan benar', color: 'from-yellow-400 to-amber-500' },
  { id: 'badge-anak-pintar', name: 'Anak Pintar', emoji: '🎓', desc: '50 jawaban benar', color: 'from-blue-400 to-blue-600' },
  { id: 'badge-raja-quiz', name: 'Raja Quiz', emoji: '👑', desc: '100 jawaban benar', color: 'from-yellow-400 to-orange-500' },
  { id: 'badge-master-matematika', name: 'Master Matematika', emoji: '🔢', desc: 'Skor 100+ di Matematika', color: 'from-violet-400 to-purple-600' },
  { id: 'badge-streak-7', name: 'Konsisten 7 Hari', emoji: '🔥', desc: 'Streak 7 hari berturut-turut', color: 'from-orange-400 to-red-500' },
  { id: 'badge-rajin-belajar', name: 'Rajin Belajar', emoji: '📖', desc: 'Mainkan 10 kuis', color: 'from-emerald-400 to-green-600' },
  { id: 'badge-cepat-tanggap', name: 'Cepat Tanggap', emoji: '⚡', desc: 'Raih skor 200+ dalam satu sesi', color: 'from-cyan-400 to-blue-500' },
];

export const AVATARS = ['🦁', '🐯', '🦊', '🐸', '🦋', '🐧', '🦄', '🐉', '🦖', '🐺', '🦅', '🐬'];