import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Volume2, 
  Copy, 
  Check, 
  Heart, 
  Bookmark,
  BookOpen,
  ShieldCheck
} from 'lucide-react';
import { ISLAMIC_QUOTES } from '../data/islamicQuotes';
import { IslamicQuote } from '../types';

export const SpiritualToolkit: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Penenang' },
    { id: 'anxiety', label: 'Cemas & Anxiety' },
    { id: 'overthinking', label: 'Pikiran Berisik' },
    { id: 'peace', label: 'Kedamaian Hati' },
    { id: 'hope', label: 'Harapan & Kemudahan' },
    { id: 'patience', label: 'Kesabaran' },
  ];

  const filteredQuotes = ISLAMIC_QUOTES.filter((q) => {
    const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
    const matchesSearch = 
      q.surahOrSource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.translationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.mentalHealthContext.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.transliteration.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleCopy = (quote: IslamicQuote) => {
    const textToCopy = `"${quote.arabicText}"\n\n"${quote.translationId}" (${quote.surahOrSource})\n\nCatatan Sakinah: ${quote.mentalHealthContext}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(quote.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (quote: IslamicQuote) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      if (isSpeakingId === quote.id) {
        setIsSpeakingId(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(quote.translationId);
      utterance.lang = 'id-ID';
      utterance.rate = 0.9; // calm reading speed

      utterance.onend = () => setIsSpeakingId(null);
      utterance.onerror = () => setIsSpeakingId(null);

      setIsSpeakingId(quote.id);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
            ✨
          </div>
          <div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
              Perisai Doa & Ayat Penenang Hati
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
              Kumpulan Firman Allah & Doa Rasulullah SAW khusus untuk melapangkan dada dari kecemasan & ketakutan masa depan.
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white/80 p-6 rounded-[32px] border border-[#E6D5B8] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#7D5A50] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Cari emosi (cemas, takut, takdir...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#4B3621] text-[#FDF6E3] shadow-sm'
                    : 'bg-[#F4EDE4] text-[#7D5A50] hover:bg-[#E6D5B8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Quote Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuotes.map((quote) => (
          <div
            key={quote.id}
            className="bg-white/80 p-6 sm:p-7 rounded-[32px] border border-[#E6D5B8] hover:border-[#D4A373] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#4B3621] bg-[#F4EDE4] px-3.5 py-1 rounded-full border border-[#E6D5B8]">
                  {quote.surahOrSource}
                </span>
                <span className="text-[11px] font-semibold text-[#7D5A50] capitalize">
                  # {quote.category}
                </span>
              </div>

              {/* Arabic Text */}
              <div className="text-right py-3 border-b border-[#E6D5B8]">
                <p className="font-arabic text-2xl sm:text-3xl font-bold text-[#4B3621] leading-loose dir-rtl">
                  {quote.arabicText}
                </p>
              </div>

              {/* Transliteration */}
              <p className="text-xs italic text-[#D4A373] font-serif-title">
                "{quote.transliteration}"
              </p>

              {/* Translation */}
              <p className="text-sm font-semibold text-[#4B3621] leading-relaxed bg-[#F4EDE4]/60 p-4 rounded-2xl border border-[#E6D5B8]">
                "{quote.translationId}"
              </p>

              {/* Mental Health Context */}
              <div className="bg-[#4B3621] text-[#FDF6E3] p-4 rounded-2xl border border-[#D4A373]/40 text-xs space-y-1">
                <span className="font-bold flex items-center gap-1 text-[#D4A373]">
                  <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                  Sudut Pandang Kesehatan Mental & Jiwa:
                </span>
                <p className="text-[#FDF6E3]/90 leading-relaxed">{quote.mentalHealthContext}</p>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-3 border-t border-[#E6D5B8] flex items-center justify-between text-xs">
              <button
                onClick={() => handleSpeak(quote)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-colors font-medium ${
                  isSpeakingId === quote.id
                    ? 'bg-[#4B3621] text-[#FDF6E3]'
                    : 'bg-[#F4EDE4] text-[#7D5A50] hover:bg-[#E6D5B8]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isSpeakingId === quote.id ? 'Membaca...' : 'Dengar Arti'}</span>
              </button>

              <button
                onClick={() => handleCopy(quote)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F4EDE4] text-[#7D5A50] hover:bg-[#E6D5B8] rounded-xl transition-colors font-medium"
              >
                {copiedId === quote.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2E7D32]" />
                    <span className="text-[#2E7D32]">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Kutipan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
