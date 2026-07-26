import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, RefreshCw, Bookmark, Share2, Check, Volume2, BookOpen, HeartHandshake } from 'lucide-react';

export interface QuranJarMessage {
  id: string;
  category: 'Cemas' | 'Harapan' | 'Kesabaran' | 'Tawakkal' | 'Cinta Allah';
  arabic: string;
  surah: string;
  translation: string;
  spiritBoost: string;
  color: string;
  badgeEmoji: string;
}

const QURAN_JAR_DATA: QuranJarMessage[] = [
  {
    id: 'qj-1',
    category: 'Cemas',
    arabic: 'الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    surah: 'QS. Ar-Ra\'d [13]: 28',
    translation: 'Orang-orang yang beriman dan hati mereka menjadi tenteram dengan mengingat Allah. Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.',
    spiritBoost: 'Pikiranmu yang riuh sedang merindukan jeda. Tarik napas, ingatlah Allah hadir lebih dekat dari urat lehermu.',
    color: '#D4A373',
    badgeEmoji: '🌿'
  },
  {
    id: 'qj-2',
    category: 'Harapan',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    surah: 'QS. Ash-Sharh [94]: 5-6',
    translation: 'Maka sesungguhnya bersama kesulitan ada kemudahan. Sesungguhnya bersama kesulitan ada kemudahan.',
    spiritBoost: 'Kemudahan tidak datang setelah kesulitan, tapi mendampinginya. Percayalah, Allah sudah menyiapkan jalan keluar yang indah.',
    color: '#E0A96D',
    badgeEmoji: '☀️'
  },
  {
    id: 'qj-3',
    category: 'Tawakkal',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    surah: 'QS. At-Talaq [65]: 3',
    translation: 'Dan barangsiapa bertawakal kepada Allah, niscaya Allah akan mencukupkan (keperluan)nya.',
    spiritBoost: 'Tugasmu adalah berusaha sebaik mungkin, selebihnya adalah domain Allah. Lepaskan beban yang bukan kuasamu.',
    color: '#7D5A50',
    badgeEmoji: '🤲'
  },
  {
    id: 'qj-4',
    category: 'Kesabaran',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    surah: 'QS. Al-Baqarah [2]: 153',
    translation: 'Wahai orang-orang yang beriman! Mohonlah pertolongan (kepada Allah) dengan sabar dan salat. Sungguh, Allah beserta orang-orang yang sabar.',
    spiritBoost: 'Kamu tidak pernah berjuang sendirian. Kebersamaan Allah adalah kekuatan terbesar yang kamu miliki hari ini.',
    color: '#4B3621',
    badgeEmoji: '💖'
  },
  {
    id: 'qj-5',
    category: 'Cinta Allah',
    arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ',
    surah: 'QS. Qaf [50]: 16',
    translation: 'Dan Kami lebih dekat kepadanya daripada urat lehernya.',
    spiritBoost: 'Ketika tidak ada manusia yang mengerti isi hatimu, Allah Maha Mendengar bisikan paling pelan dalam dadamu.',
    color: '#C38D9E',
    badgeEmoji: '🌸'
  },
  {
    id: 'qj-6',
    category: 'Harapan',
    arabic: 'لَا تُكَلِّفُ نَفْسًا إِلَّا وُسْعَهَا',
    surah: 'QS. Al-Baqarah [2]: 286',
    translation: 'Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.',
    spiritBoost: 'Ujian ini hadir karena Allah tahu kamu sanggup melewatinya. Kamu lebih kuat dari yang kamu bayangkan!',
    color: '#A89F91',
    badgeEmoji: '✨'
  },
  {
    id: 'qj-7',
    category: 'Cemas',
    arabic: 'قَالَ لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ',
    surah: 'QS. Taha [20]: 46',
    translation: 'Dia (Allah) berfirman: Janganlah kamu takut, sungguh Aku bersama kamu berdua, Aku mendengar dan melihat.',
    spiritBoost: 'Jangan takut pada bayangan masa depan yang belum terjadi. Pertolongan Allah selalu tepat waktu.',
    color: '#6B5B95',
    badgeEmoji: '🛡️'
  },
  {
    id: 'qj-8',
    category: 'Tawakkal',
    arabic: 'فَادْعُوهُ مُخْلِصِينَ لَهُ الدِّينَ',
    surah: 'QS. Ghafir [40]: 65',
    translation: 'Maka sembahlah Dia dengan memurnikan ibadah kepada-Nya.',
    spiritBoost: 'Serahkan setiap kecemasanmu lewat doa tulus. Tidak ada doa yang sia-sia di hadapan Allah SWT.',
    color: '#88B04B',
    badgeEmoji: '🕊️'
  }
];

export const QuranJar: React.FC = () => {
  const [selectedMessage, setSelectedMessage] = useState<QuranJarMessage | null>(null);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [savedFavorites, setSavedFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sakinaa_quran_jar_favs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'jar' | 'favorites'>('jar');

  const handleDrawMessage = () => {
    if (isShaking) return;
    setIsShaking(true);
    setIsOpened(false);

    setTimeout(() => {
      // Pick random message
      const randomIdx = Math.floor(Math.random() * QURAN_JAR_DATA.length);
      setSelectedMessage(QURAN_JAR_DATA[randomIdx]);
      setIsShaking(false);
      setIsOpened(true);
    }, 800);
  };

  const toggleFavorite = (id: string) => {
    setSavedFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('sakinaa_quran_jar_favs', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleCopy = (msg: QuranJarMessage) => {
    const textToCopy = `"${msg.arabic}"\n\nArtinya: ${msg.translation} (${msg.surah})\n\n💡 Spirit Boost: ${msg.spiritBoost}\n\n— Dari Al-Qur'an Jar Sakinaa Space 🌸`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const favoriteMessages = QURAN_JAR_DATA.filter((m) => savedFavorites.includes(m.id));

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto pb-12">
      
      {/* Section Header */}
      <div className="text-center space-y-2 bg-[#FAF6F0] dark:bg-[#1E1813] p-6 sm:p-8 rounded-[36px] border border-[#E6D5B8] dark:border-[#382B21] shadow-xs transition-colors">
        <div className="inline-flex items-center gap-2 bg-[#FFF9F0] dark:bg-[#2A2019] border border-[#D4A373] px-4 py-1.5 rounded-full text-xs font-bold text-[#D4A373] shadow-2xs">
          <span>🫙✨ Ruang Semangat Keberkahan</span>
        </div>
        <h2 className="font-serif-title font-bold text-2xl sm:text-3xl text-[#4B3621] dark:text-[#FDF6E3]">
          Al-Qur'an Jar (Pesan Penenang Random)
        </h2>
        <p className="text-xs sm:text-sm text-[#7D5A50] dark:text-[#C9B39B] max-w-xl mx-auto font-cute leading-relaxed">
          Kocok stoples & ambil pesan ayat atau hadits spesial untuk menyegarkan jiwamu saat cemas atau overthinking. 🌸
        </p>

        {/* Tab Toggle */}
        <div className="pt-2 flex justify-center gap-2">
          <button
            onClick={() => setActiveTab('jar')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeTab === 'jar'
                ? 'bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] shadow-md'
                : 'bg-[#F4EDE4] dark:bg-[#2B2119] text-[#7D5A50] dark:text-[#C9B39B] hover:bg-[#E6D5B8]'
            }`}
          >
            🫙 Kocok Stoples
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'favorites'
                ? 'bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] shadow-md'
                : 'bg-[#F4EDE4] dark:bg-[#2B2119] text-[#7D5A50] dark:text-[#C9B39B] hover:bg-[#E6D5B8]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>Pesan Favorit ({savedFavorites.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'jar' ? (
        <div className="flex flex-col items-center justify-center space-y-6">
          
          {/* Jar Container & Animation */}
          <div className="relative group cursor-pointer" onClick={handleDrawMessage}>
            
            {/* Glowing Aura */}
            <div className={`absolute -inset-4 bg-gradient-to-r from-[#D4A373]/30 to-[#E0A96D]/30 rounded-full blur-xl transition-all duration-500 ${isShaking ? 'scale-110 opacity-100' : 'opacity-60 group-hover:opacity-100'}`} />

            {/* Glass Jar Graphic */}
            <div className={`relative w-48 h-60 sm:w-56 sm:h-68 bg-white/40 dark:bg-[#281F18]/80 backdrop-blur-md rounded-b-[48px] rounded-t-[20px] border-4 border-[#D4A373] shadow-xl flex flex-col items-center justify-between p-4 overflow-hidden transition-transform duration-300 ${
              isShaking ? 'animate-bounce' : 'group-hover:scale-102'
            }`}>
              
              {/* Jar Lid */}
              <div className="absolute top-0 w-36 sm:w-40 h-8 bg-[#4B3621] dark:bg-[#3D2D20] border-2 border-[#D4A373] rounded-t-lg shadow-sm flex items-center justify-center">
                <div className="w-20 h-1.5 bg-[#D4A373] rounded-full" />
              </div>

              {/* Decorative Jar Tag */}
              <div className="mt-8 bg-[#FAF6F0] dark:bg-[#1E1813] border border-[#D4A373] px-3 py-1 rounded-full text-[10px] font-bold text-[#4B3621] dark:text-[#FDF6E3] shadow-xs flex items-center gap-1 z-10">
                <Sparkles className="w-3 h-3 text-[#D4A373]" />
                <span>Sakinaa Qur'an Jar</span>
              </div>

              {/* Rolled Fortune Notes inside Jar */}
              <div className="flex-1 w-full flex flex-wrap items-center justify-center gap-2 p-2 relative">
                <div className={`w-10 h-6 bg-[#D4A373] rounded-full border border-[#4B3621] shadow-2xs transform -rotate-12 transition-transform ${isShaking ? 'translate-y-2 rotate-45' : ''}`} />
                <div className={`w-8 h-5 bg-[#F3C68F] rounded-full border border-[#4B3621] shadow-2xs transform rotate-20 transition-transform ${isShaking ? '-translate-y-2 -rotate-12' : ''}`} />
                <div className={`w-11 h-6 bg-[#C38D9E] rounded-full border border-[#4B3621] shadow-2xs transform -rotate-45 transition-transform ${isShaking ? 'translate-x-2 rotate-90' : ''}`} />
                <div className={`w-9 h-5 bg-[#88B04B] rounded-full border border-[#4B3621] shadow-2xs transform rotate-12 transition-transform ${isShaking ? '-translate-x-2 -rotate-45' : ''}`} />
                <div className={`w-10 h-6 bg-[#E0A96D] rounded-full border border-[#4B3621] shadow-2xs transform -rotate-6 transition-transform ${isShaking ? 'translate-y-1 rotate-12' : ''}`} />
              </div>

              {/* Instruction Label */}
              <div className="text-[11px] font-bold text-[#4B3621] dark:text-[#D4A373] bg-[#FFF9F0] dark:bg-[#2A2019] px-3 py-1 rounded-full border border-[#D4A373]/50 shadow-2xs">
                {isShaking ? 'Mengocok Stoples... 🫙' : 'Ketuk Stoples Ini 🔮'}
              </div>
            </div>
          </div>

          {/* Action Shake Button */}
          <button
            onClick={handleDrawMessage}
            disabled={isShaking}
            className="bg-[#4B3621] hover:bg-[#382818] dark:bg-[#D4A373] dark:hover:bg-[#c39262] text-[#FDF6E3] dark:text-[#2C1A14] font-bold px-8 py-3.5 rounded-full text-sm shadow-md transition-all active:scale-95 flex items-center gap-2.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isShaking ? 'animate-spin text-[#D4A373]' : ''}`} />
            <span>{isShaking ? 'Mengambil Pesan Ayat...' : 'Ambil Pesan Keberkahan 🫙✨'}</span>
          </button>

          {/* Opened Paper Card Message */}
          {isOpened && selectedMessage && (
            <div className="w-full bg-[#FDF6E3] dark:bg-[#231B15] border-2 border-[#D4A373] rounded-[32px] p-6 sm:p-8 shadow-xl space-y-5 animate-fade-in text-center transition-all">
              
              {/* Category & Badge */}
              <div className="flex items-center justify-between border-b border-[#E6D5B8] dark:border-[#382B21] pb-3">
                <div className="flex items-center gap-1.5 bg-[#FFF9F0] dark:bg-[#2C2118] border border-[#D4A373] px-3 py-1 rounded-full text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
                  <span>{selectedMessage.badgeEmoji}</span>
                  <span>Kategori: {selectedMessage.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFavorite(selectedMessage.id)}
                    className={`p-2 rounded-full border transition-all ${
                      savedFavorites.includes(selectedMessage.id)
                        ? 'bg-[#E57373] text-white border-[#C62828]'
                        : 'bg-[#F4EDE4] dark:bg-[#34271E] text-[#7D5A50] dark:text-[#C9B39B] border-[#E6D5B8] hover:bg-[#E6D5B8]'
                    }`}
                    title="Simpan ke Favorit"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleCopy(selectedMessage)}
                    className="p-2 rounded-full bg-[#F4EDE4] dark:bg-[#34271E] text-[#7D5A50] dark:text-[#C9B39B] border border-[#E6D5B8] hover:bg-[#E6D5B8] transition-all"
                    title="Salin Pesan"
                  >
                    {copiedId === selectedMessage.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Arabic Text */}
              <div className="font-arabic text-2xl sm:text-3xl text-[#4B3621] dark:text-[#FDF6E3] leading-loose py-2">
                {selectedMessage.arabic}
              </div>

              {/* Translation & Surah */}
              <div className="space-y-1 bg-white/80 dark:bg-[#1A1410] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21]">
                <p className="text-xs sm:text-sm text-[#4B3621] dark:text-[#EFE5DC] italic leading-relaxed">
                  "{selectedMessage.translation}"
                </p>
                <p className="text-xs font-bold text-[#D4A373] pt-1">
                  — {selectedMessage.surah}
                </p>
              </div>

              {/* Spirit Boost / Explanation */}
              <div className="bg-[#FFF9F0] dark:bg-[#2A2019] p-4 rounded-2xl border border-[#D4A373]/50 text-left flex items-start gap-3">
                <div className="text-xl">💡</div>
                <div>
                  <h4 className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3] mb-0.5">Pesan Penenang untuk Hati</h4>
                  <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] leading-relaxed">
                    {selectedMessage.spiritBoost}
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>
      ) : (
        /* Saved Favorites List */
        <div className="space-y-4">
          {favoriteMessages.length === 0 ? (
            <div className="text-center py-12 bg-[#FAF6F0] dark:bg-[#1E1813] rounded-3xl border border-[#E6D5B8] dark:border-[#382B21] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
              <p className="text-sm">Belum ada pesan favorit yang disimpan dari stoples. 🫙</p>
              <p className="text-xs text-[#D4A373] mt-1">Kocok stoples dan tekan ikon bookmark untuk menyimpan!</p>
            </div>
          ) : (
            favoriteMessages.map((msg) => (
              <div key={msg.id} className="bg-[#FDF6E3] dark:bg-[#231B15] border border-[#D4A373] rounded-2xl p-5 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-bold text-[#D4A373]">
                  <span>{msg.badgeEmoji} {msg.category} • {msg.surah}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(msg)}
                      className="p-1.5 rounded-lg bg-[#F4EDE4] dark:bg-[#34271E] text-[#7D5A50] dark:text-[#C9B39B] hover:bg-[#E6D5B8]"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => toggleFavorite(msg.id)}
                      className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                      title="Hapus dari Favorit"
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
                <p className="font-arabic text-xl text-[#4B3621] dark:text-[#FDF6E3]">{msg.arabic}</p>
                <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] italic">"{msg.translation}"</p>
                <p className="text-xs text-[#4B3621] dark:text-[#EFE5DC] bg-white/70 dark:bg-[#1A1410] p-2.5 rounded-xl border border-[#E6D5B8] dark:border-[#382B21]">
                  💡 <strong>Spirit Boost:</strong> {msg.spiritBoost}
                </p>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
