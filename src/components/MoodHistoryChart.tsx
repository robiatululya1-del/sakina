import React, { useState } from 'react';
import { 
  BarChart3, 
  BookOpen, 
  Search, 
  Trash2, 
  Calendar, 
  Tag,
  Filter,
  Layers,
  Smile
} from 'lucide-react';
import { JournalEntry, JournalCategory } from '../types';
import { MOOD_OPTIONS } from '../data/islamicQuotes';

interface MoodHistoryChartProps {
  entries: JournalEntry[];
  onDeleteEntry: (id: string) => void;
  onOpenEntryDetail: (entry: JournalEntry) => void;
  streakDays: number;
}

export const MoodHistoryChart: React.FC<MoodHistoryChartProps> = ({
  entries,
  onDeleteEntry,
  onOpenEntryDetail,
  streakDays,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Calculate statistics
  const totalEntries = entries.length;
  const overthinkingEntries = entries.filter(e => e.category === 'overthinking');
  const avgOverthinking = overthinkingEntries.length > 0
    ? (overthinkingEntries.reduce((acc, curr) => acc + (curr.overthinkingLevel || 3), 0) / overthinkingEntries.length).toFixed(1)
    : '0';

  const filteredEntries = entries.filter((e) => {
    const matchesCategory = categoryFilter === 'all' || e.category === categoryFilter;
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
            📊
          </div>
          <div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
              Riwayat Perjalanan & Statistik Ketenangan Jiwa
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
              Melihat kembali jejak overthinking yang berhasil kamu lewati dengan bantuan Allah.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Stats Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-white/80 p-5 rounded-[28px] border border-[#E6D5B8] space-y-1">
          <span className="text-xs text-[#7D5A50] font-bold">Total Jurnal:</span>
          <p className="font-serif-title text-2xl sm:text-3xl font-bold text-[#4B3621]">
            {totalEntries} <span className="text-xs font-normal text-[#7D5A50]">catatan</span>
          </p>
        </div>

        <div className="bg-white/80 p-5 rounded-[28px] border border-[#E6D5B8] space-y-1">
          <span className="text-xs text-[#7D5A50] font-bold">Rata-rata Overthinking:</span>
          <p className="font-serif-title text-2xl sm:text-3xl font-bold text-[#D4A373]">
            Level {avgOverthinking} <span className="text-xs font-normal text-[#7D5A50]">/ 5</span>
          </p>
        </div>

        <div className="bg-white/80 p-5 rounded-[28px] border border-[#E6D5B8] space-y-1">
          <span className="text-xs text-[#7D5A50] font-bold">Rutin Menulis:</span>
          <p className="font-serif-title text-2xl sm:text-3xl font-bold text-[#4B3621]">
            {streakDays} <span className="text-xs font-normal text-[#7D5A50]">hari beruntun</span>
          </p>
        </div>

        <div className="bg-white/80 p-5 rounded-[28px] border border-[#E6D5B8] space-y-1">
          <span className="text-xs text-[#7D5A50] font-bold">Pilihan Peta:</span>
          <p className="font-serif-title text-2xl sm:text-3xl font-bold text-[#2E7D32]">
            {overthinkingEntries.length} <span className="text-xs font-normal text-[#7D5A50]">Tawakkal</span>
          </p>
        </div>

      </div>

      {/* Search & Category Filter Controls */}
      <div className="bg-white/80 p-6 rounded-[32px] border border-[#E6D5B8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#7D5A50] absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Cari kata di jurnal..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {[
            { id: 'all', label: 'Semua Kategori' },
            { id: 'overthinking', label: 'Overthinking' },
            { id: 'syukur', label: 'Syukur & Muhasabah' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === cat.id
                  ? 'bg-[#4B3621] text-[#FDF6E3] shadow-xs'
                  : 'bg-[#F4EDE4] text-[#7D5A50] hover:bg-[#E6D5B8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      {/* List of Journal Entries */}
      <div className="space-y-4">
        <h3 className="font-serif-title font-bold text-lg text-[#4B3621]">
          Daftar Catatan ({filteredEntries.length})
        </h3>

        {filteredEntries.length === 0 ? (
          <div className="bg-[#F4EDE4]/60 p-10 rounded-[32px] border border-dashed border-[#E6D5B8] text-center text-xs text-[#7D5A50] font-cute space-y-2">
            <p className="text-3xl">📖</p>
            <p className="font-bold text-[#4B3621]">Tidak ada catatan jurnal ditemukan.</p>
            <p>Cobalah menulis jurnal pertama kamu hari ini di menu Jurnal Overthinking 🌿</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEntries.map((e) => {
              const moodObj = MOOD_OPTIONS.find(m => m.id === e.mood);
              return (
                <div
                  key={e.id}
                  className="bg-white/80 p-6 rounded-[28px] border border-[#E6D5B8] hover:border-[#D4A373] shadow-2xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7D5A50] font-medium flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
                        {e.dateDisplay}
                      </span>
                      <div className="flex items-center gap-2">
                        {moodObj && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8] text-[11px] font-semibold">
                            {moodObj.emoji} {moodObj.label}
                          </span>
                        )}
                        <button
                          onClick={() => onDeleteEntry(e.id)}
                          className="text-[#C62828] p-1 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus Jurnal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h4 className="font-bold text-base text-[#4B3621]">
                      {e.title}
                    </h4>

                    <p className="text-xs text-[#7D5A50] font-cute line-clamp-4 leading-relaxed whitespace-pre-line">
                      {e.content}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6D5B8] flex items-center justify-between text-xs">
                    <span className="text-[11px] bg-[#F4EDE4] px-2.5 py-0.5 rounded-md text-[#7D5A50] font-semibold capitalize">
                      Category: {e.category}
                    </span>
                    <button
                      onClick={() => onOpenEntryDetail(e)}
                      className="text-[#4B3621] font-bold hover:underline"
                    >
                      Buka Detail & Refleksi →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
