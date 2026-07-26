import React, { useState } from 'react';
import { Award, Flame, ShieldCheck, Trophy, Crown, Sparkles, Lock, CheckCircle2, Share2, Printer, Star, Bookmark, BookOpen, Compass } from 'lucide-react';
import { JournalEntry } from '../types';

export interface BadgeItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconEmoji: string;
  reqType: 'streak' | 'totalEntries' | 'overthinkingEntries';
  reqValue: number;
  color: string;
  bgGradient: string;
}

export const BADGES: BadgeItem[] = [
  {
    id: 'b-1',
    title: 'Langkah Pertama Sakinaa',
    subtitle: 'Awal Perjalanan Refleksi',
    description: 'Menulis jurnal pertama untuk menyapa ketenangan hati.',
    iconEmoji: '🌸',
    reqType: 'totalEntries',
    reqValue: 1,
    color: '#D4A373',
    bgGradient: 'from-[#FDF6E3] to-[#FFF9F0]',
  },
  {
    id: 'b-2',
    title: 'Istiqomah 3 Hari',
    subtitle: 'Tunas Ketenangan Hati',
    description: '3 hari berturut-turut menulis jurnal & menjaga refleksi.',
    iconEmoji: '🌱',
    reqType: 'streak',
    reqValue: 3,
    color: '#88B04B',
    bgGradient: 'from-[#E8F5E9] to-[#F1F8E9]',
  },
  {
    id: 'b-3',
    title: 'Pejuang Istiqomah',
    subtitle: '1 Minggu Peta Tawakkal',
    description: 'Genap 7 hari berturut-turut memisahkan hal di luar & dalam kendali.',
    iconEmoji: '🏅',
    reqType: 'streak',
    reqValue: 7,
    color: '#E0A96D',
    bgGradient: 'from-[#FFF8E1] to-[#FFF3E0]',
  },
  {
    id: 'b-4',
    title: 'Jiwa Sakinah',
    subtitle: '2 Minggu Kebiasaan Baik',
    description: '14 hari konsisten menjaga kesehatan jiwa & melatih kesabaran.',
    iconEmoji: '🕌',
    reqType: 'streak',
    reqValue: 14,
    color: '#4B3621',
    bgGradient: 'from-[#F4EDE4] to-[#FAF6F0]',
  },
  {
    id: 'b-5',
    title: 'Duta Tawakkal',
    subtitle: '1 Bulan Penuh Berkah',
    description: '30 hari konsisten! Hati semakin lapang dan terbiasa berserah pada Allah.',
    iconEmoji: '👑',
    reqType: 'streak',
    reqValue: 30,
    color: '#C38D9E',
    bgGradient: 'from-[#FCE4EC] to-[#F8BBD0]',
  },
  {
    id: 'b-6',
    title: 'Kolektor Berkah',
    subtitle: '10 Catatan Reframing',
    description: 'Telah menyimpan minimal 10 catatan jurnal di dalam aplikasi.',
    iconEmoji: '📜',
    reqType: 'totalEntries',
    reqValue: 10,
    color: '#7D5A50',
    bgGradient: 'from-[#EFEBE9] to-[#D7CCC8]',
  },
  {
    id: 'b-7',
    title: 'Penenang Overthinking',
    subtitle: '5 Peta Kendali Diri',
    description: 'Berhasil membuat 5 Peta Tawakkal (Kontrol vs Pasrah) untuk overthinking.',
    iconEmoji: '🧭',
    reqType: 'overthinkingEntries',
    reqValue: 5,
    color: '#6B5B95',
    bgGradient: 'from-[#EDE7F6] to-[#D1C4E9]',
  },
];

/**
 * Calculates current consecutive journaling streak from ISO date strings
 */
export function calculateJournalStreak(entries: JournalEntry[]): {
  currentStreak: number;
  totalDays: number;
  totalEntries: number;
  overthinkingEntriesCount: number;
} {
  if (!entries || entries.length === 0) {
    return { currentStreak: 0, totalDays: 0, totalEntries: 0, overthinkingEntriesCount: 0 };
  }

  // Get unique YYYY-MM-DD dates
  const dateSet = new Set<string>();
  let overthinkingCount = 0;

  entries.forEach((e) => {
    try {
      const d = new Date(e.createdAt);
      if (!isNaN(d.getTime())) {
        const isoDate = d.toISOString().split('T')[0];
        dateSet.add(isoDate);
      }
    } catch {}

    if (e.category === 'overthinking' || e.uncontrollableThoughts || e.controllableActions) {
      overthinkingCount++;
    }
  });

  const sortedDates = Array.from(dateSet).sort((a, b) => (a > b ? -1 : 1)); // descending

  if (sortedDates.length === 0) {
    return { currentStreak: 0, totalDays: 0, totalEntries: entries.length, overthinkingEntriesCount: overthinkingCount };
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = yesterdayDate.toISOString().split('T')[0];

  let streak = 0;
  let checkDate = new Date();

  // If today has entry, start from today. If not, check if yesterday has entry
  if (sortedDates.includes(todayStr)) {
    checkDate = new Date();
  } else if (sortedDates.includes(yesterdayStr)) {
    checkDate = yesterdayDate;
  } else {
    // Streak broken
    return {
      currentStreak: 0,
      totalDays: sortedDates.length,
      totalEntries: entries.length,
      overthinkingEntriesCount: overthinkingCount,
    };
  }

  while (true) {
    const curIso = checkDate.toISOString().split('T')[0];
    if (sortedDates.includes(curIso)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return {
    currentStreak: streak,
    totalDays: sortedDates.length,
    totalEntries: entries.length,
    overthinkingEntriesCount: overthinkingCount,
  };
}

interface ConsistencyMedalsProps {
  entries: JournalEntry[];
  onNavigateJournal?: () => void;
}

export const ConsistencyMedals: React.FC<ConsistencyMedalsProps> = ({ entries, onNavigateJournal }) => {
  const [selectedBadgeModal, setSelectedBadgeModal] = useState<BadgeItem | null>(null);

  const stats = calculateJournalStreak(entries);

  // Check which badges are unlocked
  const isBadgeUnlocked = (badge: BadgeItem): boolean => {
    if (badge.reqType === 'streak') {
      return stats.currentStreak >= badge.reqValue;
    }
    if (badge.reqType === 'totalEntries') {
      return stats.totalEntries >= badge.reqValue;
    }
    if (badge.reqType === 'overthinkingEntries') {
      return stats.overthinkingEntriesCount >= badge.reqValue;
    }
    return false;
  };

  const unlockedCount = BADGES.filter(isBadgeUnlocked).length;

  // Find next milestone badge
  const nextBadge = BADGES.find((b) => !isBadgeUnlocked(b));

  const getProgressForBadge = (badge: BadgeItem): { current: number; total: number; percent: number } => {
    let current = 0;
    if (badge.reqType === 'streak') current = stats.currentStreak;
    if (badge.reqType === 'totalEntries') current = stats.totalEntries;
    if (badge.reqType === 'overthinkingEntries') current = stats.overthinkingEntriesCount;

    const total = badge.reqValue;
    const percent = Math.min(Math.round((current / total) * 100), 100);
    return { current, total, percent };
  };

  return (
    <div className="bg-[#FAF6F0] dark:bg-[#1E1813] border border-[#E6D5B8] dark:border-[#382B21] rounded-[36px] p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6D5B8] dark:border-[#382B21] pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 bg-[#FFF9F0] dark:bg-[#2A2019] border border-[#D4A373] px-3.5 py-1 rounded-full text-xs font-bold text-[#D4A373] shadow-2xs">
            <Trophy className="w-3.5 h-3.5" />
            <span>Sistem Lencana Istiqomah</span>
          </div>
          <h3 className="font-serif-title font-bold text-2xl text-[#4B3621] dark:text-[#FDF6E3]">
            Medal Consistency & Lencana Berkah 🏅
          </h3>
          <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            Penghargaan visual untuk merayakan setiap hari yang kamu lalui dengan istiqomah menulis & berserah diri.
          </p>
        </div>

        {/* Counter Summary Pill */}
        <div className="bg-[#4B3621] text-[#FDF6E3] px-4 py-2.5 rounded-2xl border border-[#D4A373] flex items-center gap-3 shrink-0 self-start sm:self-auto shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-[#D4A373] text-[#4B3621] font-bold flex items-center justify-center text-sm">
            🏆
          </div>
          <div>
            <div className="text-[10px] text-[#D4A373] font-bold uppercase tracking-wider">Lencana Terbuka</div>
            <div className="text-sm font-bold font-serif-title">
              {unlockedCount} dari {BADGES.length} Medal
            </div>
          </div>
        </div>
      </div>

      {/* Streak Dashboard Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Streak Counter Box */}
        <div className="bg-[#4B3621] text-[#FDF6E3] p-5 rounded-3xl border border-[#D4A373] shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-[#D4A373]/20 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center justify-between text-xs font-bold text-[#D4A373]">
            <span className="uppercase tracking-wider">Streak Istiqomah</span>
            <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
          </div>

          <div className="py-2">
            <span className="text-4xl sm:text-5xl font-bold font-serif-title text-[#FDF6E3]">
              {stats.currentStreak}
            </span>
            <span className="text-xs text-[#D4A373] font-bold ml-2">Hari Berturut-turut</span>
          </div>

          <p className="text-[11px] text-[#FDF6E3]/80 font-cute">
            {stats.currentStreak > 0 
              ? 'Maa syaa Allah! Pertahankan ritme tulisanmu hari ini~ 🌸' 
              : 'Yuk buat 1 catatan hari ini untuk menyalakan streak-mu! 🔥'}
          </p>
        </div>

        {/* Total Days & Entries */}
        <div className="bg-white/80 dark:bg-[#251D16] p-5 rounded-3xl border border-[#E6D5B8] dark:border-[#382B21] shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold text-[#7D5A50] dark:text-[#C9B39B]">
            <span>Total Hari Refleksi</span>
            <BookOpen className="w-4 h-4 text-[#D4A373]" />
          </div>

          <div className="py-2">
            <span className="text-3xl font-bold font-serif-title text-[#4B3621] dark:text-[#FDF6E3]">
              {stats.totalDays}
            </span>
            <span className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-bold ml-1.5">Hari Unik</span>
          </div>

          <div className="text-[11px] text-[#7D5A50] dark:text-[#C9B39B] font-cute border-t border-[#E6D5B8] dark:border-[#382B21] pt-2 flex items-center justify-between">
            <span>Total Catatan:</span>
            <strong className="text-[#4B3621] dark:text-[#FDF6E3]">{stats.totalEntries} Jurnal</strong>
          </div>
        </div>

        {/* Next Milestone Goal */}
        <div className="bg-[#FFF9F0] dark:bg-[#2A2019] p-5 rounded-3xl border border-[#D4A373]/60 shadow-2xs flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#D4A373]">
            <span>Target Medal Berikutnya</span>
            <Sparkles className="w-4 h-4" />
          </div>

          {nextBadge ? (
            (() => {
              const prog = getProgressForBadge(nextBadge);
              return (
                <div className="space-y-2 py-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{nextBadge.iconEmoji}</span>
                    <div>
                      <h4 className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3] line-clamp-1">{nextBadge.title}</h4>
                      <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B]">Butuh {nextBadge.reqValue - prog.current} lagi</p>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#D4A373] h-full rounded-full transition-all duration-500" style={{ width: `${prog.percent}%` }} />
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="py-2 text-center text-xs font-bold text-[#2E7D32]">
              🎉 Semua Medal Istiqomah Telah Terbuka!
            </div>
          )}

          {onNavigateJournal && (
            <button
              onClick={onNavigateJournal}
              className="w-full bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] hover:bg-[#382818] font-bold py-2 rounded-xl text-xs transition-all active:scale-95 text-center shadow-2xs"
            >
              + Tulis Jurnal Hari Ini
            </button>
          )}
        </div>

      </div>

      {/* Badges Grid */}
      <div className="space-y-3">
        <h4 className="font-bold text-sm text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-2">
          <Award className="w-4 h-4 text-[#D4A373]" />
          <span>Galeri Lencana & Medal Istiqomah:</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BADGES.map((badge) => {
            const unlocked = isBadgeUnlocked(badge);
            const prog = getProgressForBadge(badge);

            return (
              <div
                key={badge.id}
                onClick={() => unlocked && setSelectedBadgeModal(badge)}
                className={`p-4 rounded-2xl border transition-all relative overflow-hidden flex items-start gap-3.5 group ${
                  unlocked
                    ? 'bg-white dark:bg-[#251D16] border-[#D4A373] shadow-xs cursor-pointer hover:shadow-md hover:-translate-y-0.5'
                    : 'bg-[#F4EDE4]/50 dark:bg-[#201812]/50 border-[#E6D5B8] dark:border-[#382B21] opacity-75'
                }`}
              >
                {/* Badge Emoji / Icon Circle */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 border shadow-2xs ${
                  unlocked
                    ? 'bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373]'
                    : 'bg-[#FAF6F0] dark:bg-[#1E1813] border-[#E6D5B8] grayscale'
                }`}>
                  {unlocked ? badge.iconEmoji : <Lock className="w-5 h-5 text-[#7D5A50]" />}
                </div>

                {/* Badge Info */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-xs sm:text-sm text-[#4B3621] dark:text-[#FDF6E3] line-clamp-1">
                      {badge.title}
                    </h5>
                    {unlocked ? (
                      <span className="text-[10px] font-bold bg-[#E8F5E9] text-[#2E7D32] px-2 py-0.5 rounded-full border border-[#A5D6A7]">
                        Terbuka ✨
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-[#7D5A50] dark:text-[#C9B39B]">
                        {prog.current}/{prog.total}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-bold text-[#D4A373] line-clamp-1">
                    {badge.subtitle}
                  </p>

                  <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute line-clamp-2 leading-tight">
                    {badge.description}
                  </p>

                  {!unlocked && (
                    <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-[#D4A373] h-full rounded-full" style={{ width: `${prog.percent}%` }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Unlocked Badge Detail Modal */}
      {selectedBadgeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#FDF6E3] dark:bg-[#231B15] border-2 border-[#D4A373] max-w-sm w-full rounded-[32px] p-6 text-center space-y-4 shadow-2xl relative">
            
            <button
              onClick={() => setSelectedBadgeModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4EDE4] dark:bg-[#34271E] text-[#4B3621] dark:text-[#FDF6E3] font-bold text-sm flex items-center justify-center hover:bg-[#E6D5B8]"
            >
              ✕
            </button>

            <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FFF9F0] dark:bg-[#2C2118] border-2 border-[#D4A373] flex items-center justify-center text-4xl shadow-md animate-bounce">
              {selectedBadgeModal.iconEmoji}
            </div>

            <div>
              <span className="bg-[#4B3621] text-[#FDF6E3] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Lencana Terbuka ✨
              </span>
              <h3 className="font-serif-title font-bold text-xl text-[#4B3621] dark:text-[#FDF6E3] mt-2">
                {selectedBadgeModal.title}
              </h3>
              <p className="text-xs font-bold text-[#D4A373]">
                {selectedBadgeModal.subtitle}
              </p>
            </div>

            <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-cute leading-relaxed bg-white/70 dark:bg-[#1A1410] p-3 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21]">
              {selectedBadgeModal.description}
            </p>

            <div className="pt-2 flex justify-center gap-2">
              <button
                onClick={() => setSelectedBadgeModal(null)}
                className="bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] font-bold px-6 py-2.5 rounded-full text-xs hover:bg-[#382818] transition-all"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
