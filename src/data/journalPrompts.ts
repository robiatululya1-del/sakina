export interface PromptTemplate {
  id: string;
  title: string;
  category: 'overthinking' | 'syukur' | 'muhasabah' | 'bebas';
  subtitle: string;
  description: string;
  icon: string;
  prompts: string[];
}

export const JOURNAL_TEMPLATES: PromptTemplate[] = [
  {
    id: 'tawakkal-map',
    title: 'Peta Tawakkal (Anxiety Relief)',
    category: 'overthinking',
    subtitle: 'Memisahkan mana yang BISA dikontrol vs TIDAK BISA dikontrol',
    description: 'Sangat cocok saat pikiranmu merasa overwhelmed oleh ketakutan masa depan.',
    icon: '🧭',
    prompts: [
      'Apa yang sedang membuat pikiranmu sangat berisik saat ini?',
      'Hal apa yang berada DI LUAR KENDALIKU (Tindakan orang lain, masa depan, ketetapan Allah)?',
      'Hal kecil apa yang BISA AKU LAKUKAN HARI INI (Usaha kecil, doa, napas dalam)?',
      'Ayat / Pengingat apa yang ingin kamu bisikkan ke hatimu untuk pasrah (Tawakkal)?'
    ]
  },
  {
    id: 'reframing-overthinking',
    title: 'Meruntuhkan Asumsi Badai',
    category: 'overthinking',
    subtitle: 'Memeriksa bukti atas pikiran buruk yang membayangi',
    description: 'Latihan CBT untuk menenangkan asumsi terburuk yang belum tentu terjadi.',
    icon: '☁️',
    prompts: [
      'Skenario terburuk apa yang dibayangkan oleh otakmu saat ini?',
      'Seberapa besar kemungkinan itu TERJADI secara nyata (1-10)?',
      'Apakah pernah ada masalah berat di masa lalu yang akhirnya Allah bantu selesaikan?',
      'Jika situasi buruk itu terjadi, siapa yang akan membantumu dan bagaimana kamu akan bertahan?'
    ]
  },
  {
    id: 'pohon-syukur',
    title: 'Taman Syukur (Alhamdulillah)',
    category: 'syukur',
    subtitle: 'Menatap berkah kecil di tengah hari yang melelahkan',
    description: 'Mengubah fokus otak dari rasa kurang menjadi kehangatan nikmat yang ada.',
    icon: '🌱',
    prompts: [
      '3 Hal kecil hari ini yang membuatmu menghembuskan napas lega atau tersenyum...',
      'Seseorang yang kehadirannya/kebaikannya membuat hatimu lebih hangat...',
      'Nikmat tubuh/kesehatan sederhana yang sering lupa kita syukuri hari ini...'
    ]
  },
  {
    id: 'muhasabah-lembut',
    title: 'Muhasabah Lembut Tanpa Menghakimi',
    category: 'muhasabah',
    subtitle: 'Melihat perjalanan diri dengan kasih sayang dan maaf',
    description: 'Refleksi harian untuk belajar dari kesalahan tanpa menyiksa diri sendiri.',
    icon: '🕊️',
    prompts: [
      'Bagaimana perasaanku sepanjang hari ini secara jujur?',
      'Pelajaran berharga apa yang Allah titipkan lewat kejadian hari ini?',
      'Maafkan dirimu atas kesalahan kecil hari ini. Apa doa/harapan untuk esok pagi?'
    ]
  }
];
