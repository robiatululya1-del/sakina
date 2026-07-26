import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  RefreshCw, 
  Heart, 
  Copy, 
  Check, 
  ShieldCheck, 
  BookOpen, 
  PenTool, 
  Share2, 
  Quote,
  Bookmark,
  BookmarkCheck,
  ChevronRight
} from 'lucide-react';
import { IslamicQuote, JournalEntry } from '../types';
import { ISLAMIC_QUOTES } from '../data/islamicQuotes';

interface DailyIslamicAffirmationProps {
  onSaveJournalEntry?: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  onNavigateToJournal?: () => void;
}

const CATEGORY_LABELS: Record<string, { label: string; emoji: string }> = {
  all: { label: 'Semua', emoji: '✨' },
  peace: { label: 'Kedamaian Hati', emoji: '🌸' },
  hope: { label: 'Harapan & Cita', emoji: '🌱' },
  anxiety: { label: 'Pereda Cemas', emoji: '☁️' },
  overthinking: { label: 'Tawakkal', emoji: '🌪️' },
  patience: { label: 'Kesabaran', emoji: '🍵' },
};

export const DailyIslamicAffirmation: React.FC<DailyIslamicAffirmationProps> = ({
  onSaveJournalEntry,
  onNavigateToJournal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showReflectionInput, setShowReflectionInput] = useState<boolean>(false);
  const [reflectionText, setReflectionText] = useState<string>('');
  const [isSavedSuccess, setIsSavedSuccess] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);

  // Filtered quotes list
  const filteredQuotes = selectedCategory === 'all'
    ? ISLAMIC_QUOTES
    : ISLAMIC_QUOTES.filter(q => q.category === selectedCategory);

  // Determine initial quote on load and trigger smooth fade-in
  useEffect(() => {
    // Pick a new quote index each time dashboard loads
    const sessionSeed = Math.floor(Math.random() * ISLAMIC_QUOTES.length);
    setCurrentIndex(sessionSeed);

    // Trigger smooth fade-in after a short delay
    const animTimer = setTimeout(() => {
      setIsAnimating(false);
    }, 120);

    // Load favorites from localStorage
    try {
      const savedFavs = localStorage.getItem('sakinah_favorite_affirmations');
      if (savedFavs) {
        setFavorites(JSON.parse(savedFavs));
      }
    } catch (e) {}

    return () => clearTimeout(animTimer);
  }, []);

  const currentQuote: IslamicQuote = filteredQuotes[currentIndex % filteredQuotes.length] || ISLAMIC_QUOTES[0];

  // Randomize affirmation with smooth fade transition
  const handleRandomize = () => {
    setIsAnimating(true);
    setTimeout(() => {
      let nextIdx = Math.floor(Math.random() * filteredQuotes.length);
      if (filteredQuotes.length > 1 && nextIdx === currentIndex) {
        nextIdx = (nextIdx + 1) % filteredQuotes.length;
      }
      setCurrentIndex(nextIdx);
      setTimeout(() => {
        setIsAnimating(false);
      }, 50);
    }, 250);
  };

  // Toggle category with smooth fade transition
  const handleSelectCategory = (catKey: string) => {
    if (catKey === selectedCategory) return;
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedCategory(catKey);
      setCurrentIndex(0);
      setTimeout(() => {
        setIsAnimating(false);
      }, 50);
    }, 250);
  };

  // Toggle Favorite
  const handleToggleFavorite = () => {
    let updated: string[];
    if (favorites.includes(currentQuote.id)) {
      updated = favorites.filter(id => id !== currentQuote.id);
    } else {
      updated = [...favorites, currentQuote.id];
    }
    setFavorites(updated);
    try {
      localStorage.setItem('sakinah_favorite_affirmations', JSON.stringify(updated));
    } catch (e) {}
  };

  // Copy to clipboard
  const handleCopy = () => {
    const textToCopy = `"${currentQuote.translationId}"\n— ${currentQuote.surahOrSource}\n\nArabic: ${currentQuote.arabicText}\nTransliteration: ${currentQuote.transliteration}\n\n[Sakinah Journal - Afirmasi Islami Harian]`;
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Save quick reflection
  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionText.trim() || !onSaveJournalEntry) return;

    const today = new Date();
    const dateDisplay = today.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    onSaveJournalEntry({
      category: 'muhasabah',
      title: `Refleksi Afirmasi: ${currentQuote.surahOrSource}`,
      content: `📖 *Ayat / Afirmasi*: "${currentQuote.translationId}" (${currentQuote.surahOrSource})\n\n💭 *Refleksi Diri*: ${reflectionText.trim()}`,
      mood: 'tenang',
      overthinkingLevel: 2,
      dateDisplay,
      cuteSticker: '🌱✨',
      spiritualReflections: reflectionText.trim(),
      tags: ['afirmasi', 'refleksi', currentQuote.category]
    });

    setReflectionText('');
    setShowReflectionInput(false);
    setIsSavedSuccess(true);
    setTimeout(() => setIsSavedSuccess(false), 3000);
  };

  const isFav = favorites.includes(currentQuote.id);

  return (
    <div className="relative bg-[#4B3621] text-[#FDF6E3] p-6 sm:p-10 rounded-[32px] sm:rounded-t-[100px] sm:rounded-b-[32px] shadow-2xl border border-[#E6D5B8] transition-all overflow-hidden">
      
      {/* Decorative subtle background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#D4A373]/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#D4A373]/10 blur-2xl pointer-events-none rounded-full" />

      {/* Header Badge & Category Selection */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        
        {/* Subtle Decorative Arch Line */}
        <div className="w-12 h-1 bg-[#D4A373] rounded-full mb-1"></div>

        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D4A373]" />
          <span className="text-xs uppercase tracking-widest text-[#D4A373] font-bold">
            Afirmasi Islami Harian
          </span>
          <span className="text-xs text-[#FDF6E3]/70 font-semibold bg-white/10 px-2.5 py-0.5 rounded-full border border-[#E6D5B8]/20">
            {currentQuote.surahOrSource}
          </span>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 pt-1 max-w-2xl">
          {Object.entries(CATEGORY_LABELS).map(([key, val]) => (
            <button
              key={key}
              onClick={() => handleSelectCategory(key)}
              className={`text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full transition-all border ${
                selectedCategory === key
                  ? 'bg-[#D4A373] text-[#4B3621] font-bold border-[#D4A373] shadow-xs'
                  : 'bg-white/10 text-[#FDF6E3]/80 border-[#E6D5B8]/20 hover:bg-white/20 hover:text-white'
              }`}
            >
              <span>{val.emoji} {val.label}</span>
            </button>
          ))}
        </div>

        {/* Main Quote Card Content */}
        <div className={`w-full max-w-3xl my-3 transition-all duration-500 ease-out transform ${
          isAnimating 
            ? 'opacity-0 translate-y-3 scale-95 blur-xs' 
            : 'opacity-100 translate-y-0 scale-100 blur-none'
        }`}>
          
          {/* Arabic Text */}
          <div className="py-2">
            <p className="text-2xl sm:text-4xl font-arabic leading-loose text-[#FDF6E3] dir-rtl text-center drop-shadow-xs">
              {currentQuote.arabicText}
            </p>
          </div>

          {/* Transliteration */}
          <p className="text-xs sm:text-sm italic text-[#D4A373] font-serif-title max-w-xl mx-auto my-1">
            "{currentQuote.transliteration}"
          </p>

          {/* Indonesian Translation */}
          <p className="text-sm sm:text-lg font-light leading-relaxed max-w-2xl mx-auto text-[#FDF6E3]/95 my-3 italic">
            "{currentQuote.translationId}"
          </p>

          {/* Mental Health Context & Reflection */}
          <div className="bg-white/10 backdrop-blur-xs p-4 sm:p-5 rounded-2xl border border-[#D4A373]/30 text-xs sm:text-sm text-[#FDF6E3]/90 leading-relaxed max-w-2xl mx-auto text-left flex items-start gap-3 shadow-inner">
            <ShieldCheck className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-[#D4A373] block sm:inline">
                Refleksi Jiwa & Pikiran:{" "}
              </span>
              <span>{currentQuote.mentalHealthContext}</span>
            </div>
          </div>

          {/* Recommended Dua (if present) */}
          {currentQuote.recommendedDua && (
            <div className="mt-2.5 inline-flex items-center gap-2 bg-[#D4A373]/20 border border-[#D4A373]/40 px-3.5 py-1.5 rounded-xl text-xs text-[#FDF6E3]">
              <span className="font-bold text-[#D4A373]">💡 Doa Anjuran:</span>
              <span className="italic">{currentQuote.recommendedDua}</span>
            </div>
          )}

        </div>

        {/* Action Controls Toolbar */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full">
          
          {/* Randomize Button */}
          <button
            onClick={handleRandomize}
            className="bg-[#D4A373] text-[#4B3621] hover:bg-[#c39262] font-bold px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center gap-2 active:scale-95"
            title="Tampilkan Afirmasi Lainnya secara Acak"
          >
            <RefreshCw className={`w-4 h-4 text-[#4B3621] ${isAnimating ? 'animate-spin' : ''}`} />
            <span>Acak Afirmasi Lain</span>
          </button>

          {/* Favorite Bookmark Button */}
          <button
            onClick={handleToggleFavorite}
            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all flex items-center gap-1.5 ${
              isFav 
                ? 'bg-[#E57373] text-white border-[#E57373] shadow-xs' 
                : 'bg-white/10 hover:bg-white/20 text-[#FDF6E3] border-[#E6D5B8]/30'
            }`}
            title={isFav ? "Hapus dari Favorit" : "Simpan ke Afirmasi Favorit"}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current text-white' : 'text-[#D4A373]'}`} />
            <span className="hidden sm:inline">{isFav ? 'Tersimpan' : 'Sukai'}</span>
          </button>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="bg-white/10 hover:bg-white/20 text-[#FDF6E3] font-medium px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-[#E6D5B8]/30 transition-all flex items-center gap-1.5"
            title="Salin Teks Afirmasi"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 text-[#81C784]" />
                <span className="text-[#81C784] font-bold">Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#D4A373]" />
                <span className="hidden sm:inline">Salin Teks</span>
              </>
            )}
          </button>

          {/* Write Reflection Input Toggle */}
          {onSaveJournalEntry && (
            <button
              onClick={() => setShowReflectionInput(!showReflectionInput)}
              className="bg-white/15 hover:bg-white/25 text-[#FDF6E3] font-medium px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-[#D4A373]/40 transition-all flex items-center gap-1.5"
            >
              <PenTool className="w-4 h-4 text-[#D4A373]" />
              <span>{showReflectionInput ? 'Tutup Refleksi' : 'Refleksi Diri'}</span>
            </button>
          )}

        </div>

        {/* Success Toast Banner */}
        {isSavedSuccess && (
          <div className="mt-2 text-xs bg-[#81C784]/20 border border-[#81C784]/40 text-[#81C784] px-4 py-2 rounded-xl animate-fade-in flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Refleksi afirmasi berhasil disimpan ke Jurnal Muhasabah kamu!</span>
          </div>
        )}

        {/* Quick Reflection Form Drawer */}
        {showReflectionInput && onSaveJournalEntry && (
          <form onSubmit={handleSaveReflection} className="mt-4 w-full max-w-2xl bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-[#D4A373]/40 text-left space-y-3 animate-fade-in">
            <div className="flex justify-between items-center text-xs font-bold text-[#D4A373]">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Tulis Refleksi Diri Singkat</span>
              </span>
              <span className="text-[10px] text-[#FDF6E3]/70 font-normal">Akan tersimpan ke Jurnal Muhasabah</span>
            </div>

            <textarea
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="Apa yang kamu rasakan atau pelajari saat meresapi ayat/afirmasi ini hari ini? Tuliskan dengan jujur..."
              rows={3}
              className="w-full bg-[#3E2723]/60 text-[#FDF6E3] placeholder-[#FDF6E3]/40 p-3 rounded-xl border border-[#E6D5B8]/30 focus:outline-none focus:border-[#D4A373] text-xs sm:text-sm font-cute resize-none"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowReflectionInput(false)}
                className="px-3 py-1.5 text-xs text-[#FDF6E3]/70 hover:text-white"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={!reflectionText.trim()}
                className="bg-[#D4A373] text-[#4B3621] hover:bg-[#c39262] disabled:opacity-50 font-bold px-4 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1 shadow-xs"
              >
                <span>Simpan ke Jurnal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
