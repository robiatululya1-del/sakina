import React, { useMemo } from 'react';
import { 
  Sparkles, 
  Calendar, 
  TrendingDown, 
  TrendingUp, 
  HeartHandshake, 
  BookOpen, 
  BarChart3, 
  Award, 
  CheckCircle2, 
  Feather,
  Smile,
  Zap,
  Tag
} from 'lucide-react';
import { JournalEntry, MoodType } from '../types';
import { MOOD_OPTIONS } from '../data/islamicQuotes';

interface WeeklyMuhasabahSummaryProps {
  entries: JournalEntry[];
  userName?: string;
  onNavigateToJournal?: () => void;
}

export const WeeklyMuhasabahSummary: React.FC<WeeklyMuhasabahSummaryProps> = ({
  entries,
  userName = 'Sahabat',
  onNavigateToJournal,
}) => {
  // Filter entries from the last 7 days
  const past7DaysEntries = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    return entries.filter(e => {
      const entryDate = new Date(e.createdAt);
      return entryDate >= sevenDaysAgo;
    });
  }, [entries]);

  // Calculations
  const totalEntriesWeek = past7DaysEntries.length;

  // Mood counts
  const moodCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    past7DaysEntries.forEach(e => {
      counts[e.mood] = (counts[e.mood] || 0) + 1;
    });
    return counts;
  }, [past7DaysEntries]);

  // Dominant Mood
  const dominantMood = useMemo(() => {
    let topMood: MoodType | null = null;
    let maxCount = 0;
    Object.entries(moodCounts).forEach(([mood, cnt]) => {
      const countNum = Number(cnt);
      if (countNum > maxCount) {
        maxCount = countNum;
        topMood = mood as MoodType;
      }
    });
    return topMood ? MOOD_OPTIONS.find(m => m.id === topMood) : null;
  }, [moodCounts]);

  // Average Overthinking Level
  const avgOverthinking = useMemo(() => {
    if (past7DaysEntries.length === 0) return 0;
    const sum = past7DaysEntries.reduce((acc, curr) => acc + (curr.overthinkingLevel || 3), 0);
    return Math.round((sum / past7DaysEntries.length) * 10) / 10;
  }, [past7DaysEntries]);

  // Top Tags
  const topTags = useMemo(() => {
    const tagMap: Record<string, number> = {};
    past7DaysEntries.forEach(e => {
      if (e.tags && Array.isArray(e.tags)) {
        e.tags.forEach(t => {
          if (t.trim()) {
            tagMap[t.trim()] = (tagMap[t.trim()] || 0) + 1;
          }
        });
      }
      // Also derive category as tag
      if (e.category) {
        const catName = e.category === 'overthinking' ? 'Overthinking' : e.category === 'syukur' ? 'Syukur' : 'Muhasabah';
        tagMap[catName] = (tagMap[catName] || 0) + 1;
      }
    });
    return Object.entries(tagMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [past7DaysEntries]);

  // Category counts
  const syukurCount = past7DaysEntries.filter(e => e.category === 'syukur').length;
  const anxietyCount = past7DaysEntries.filter(e => e.category === 'overthinking').length;

  // Spiritual Reflection Message
  const spiritualInsight = useMemo(() => {
    if (totalEntriesWeek === 0) {
      return {
        title: 'Minggu Ini Belum Ada Refleksi 🌿',
        desc: `Haloo ${userName}, minggu ini belum ada catatan jurnal tersimpan. Menulis 1 kalimat sederhana hari ini bisa bantu melesapkan beban di kepala.`,
        badge: 'Yuk Mulai Refleksi',
        badgeColor: 'bg-[#D4A373]/20 text-[#4B3621]'
      };
    }
    if (syukurCount >= anxietyCount) {
      return {
        title: 'Jiwa Yang Belajar Bersyukur & Pasrah 🌸',
        desc: `Alhamdulillah, minggu ini ${userName} lebih banyak mencatat rasa syukur dan kebaikan kecil. Hatimu sedang belajar memandang takdir Allah dengan husnudzon.`,
        badge: 'Pertumbuhan Positif',
        badgeColor: 'bg-emerald-100 text-emerald-800'
      };
    }
    if (avgOverthinking >= 3.5) {
      return {
        title: 'Minggu Yang Penuh Perjuangan Pikiran 🤍',
        desc: `Minggu ini pikiran ${userName} tergolong cukup berisik dan padat. Tapi hebatnya, kamu mau jujur menuangkannya ke jurnal. Jangan lupa istirahat & pasrahkan hal di luar kendalimu ya.`,
        badge: 'Perlu Self-Care Extra',
        badgeColor: 'bg-amber-100 text-amber-800'
      };
    }
    return {
      title: 'Ketenangan Bertahap & Keseimbangan Hati ✨',
      desc: `Minggu ini ${userName} berhasil menjaga ritme pikiran dengan lebih seimbang. Setiap catatanmu adalah bukti kepedulianmu pada kesehatan mental & spiritualmu.`,
      badge: 'Stabil & Menenangkan',
      badgeColor: 'bg-sky-100 text-sky-800'
    };
  }, [totalEntriesWeek, syukurCount, anxietyCount, avgOverthinking, userName]);

  return (
    <div className="bg-[#FFF9F0] dark:bg-[#231A14] rounded-[32px] p-6 sm:p-8 border border-[#E6D5B8] dark:border-[#382B21] shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6D5B8] dark:border-[#382B21] pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4A373] uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Rangkuman 7 Hari Terakhir</span>
          </div>
          <h3 className="font-serif-title font-bold text-xl sm:text-2xl text-[#4B3621] dark:text-[#FDF6E3]">
            Weekly Muhasabah Summary {userName} 📜
          </h3>
          <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            Potret perkembangan hati, tingkat ketenangan, dan pola jurnal spiritualmu minggu ini.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 bg-[#4B3621] text-[#FDF6E3] px-3.5 py-1.5 rounded-full text-xs font-bold self-start sm:self-auto shadow-2xs">
          <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
          <span>7 Hari Terakhir</span>
        </span>
      </div>

      {/* 4 Stats Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        
        {/* Metric 1: Total Journal Entries */}
        <div className="bg-white/90 dark:bg-[#2C2118] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#3A2D23] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#7D5A50] dark:text-[#C9B39B]">
            <span>Refleksi</span>
            <BookOpen className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-bold text-[#4B3621] dark:text-[#FDF6E3]">
            {totalEntriesWeek} <span className="text-xs font-normal text-[#7D5A50] dark:text-[#C9B39B]">jurnal</span>
          </div>
          <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            {totalEntriesWeek >= 3 ? '🎉 Sangat Konsisten!' : '🌿 Terus Rutinkan'}
          </p>
        </div>

        {/* Metric 2: Dominant Mood */}
        <div className="bg-white/90 dark:bg-[#2C2118] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#3A2D23] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#7D5A50] dark:text-[#C9B39B]">
            <span>Mood Dominan</span>
            <Smile className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-lg font-bold text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-1.5 truncate">
            {dominantMood ? (
              <>
                <span>{dominantMood.emoji}</span>
                <span className="capitalize truncate text-base">{dominantMood.label}</span>
              </>
            ) : (
              <span className="text-xs text-gray-400 font-normal">Belum ada</span>
            )}
          </div>
          <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute truncate">
            {dominantMood ? `${moodCounts[dominantMood.id] || 0}x tercatat minggu ini` : 'Isi jurnal mingguan'}
          </p>
        </div>

        {/* Metric 3: Avg Overthinking Score */}
        <div className="bg-white/90 dark:bg-[#2C2118] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#3A2D23] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#7D5A50] dark:text-[#C9B39B]">
            <span>Rata-Rata Cemas</span>
            <Zap className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-bold text-[#4B3621] dark:text-[#FDF6E3] flex items-baseline gap-1">
            <span>{avgOverthinking || 0}</span>
            <span className="text-xs font-normal text-[#7D5A50] dark:text-[#C9B39B]">/ 5</span>
          </div>
          <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            {avgOverthinking <= 2.5 ? '🟢 Tingkat Cemas Rendah' : avgOverthinking <= 3.8 ? '🟡 Tingkat Cemas Sedang' : '🔴 Beban Pikiran Tinggi'}
          </p>
        </div>

        {/* Metric 4: Syukur vs Overthinking Ratio */}
        <div className="bg-white/90 dark:bg-[#2C2118] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#3A2D23] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#7D5A50] dark:text-[#C9B39B]">
            <span>Momen Syukur</span>
            <HeartHandshake className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-bold text-[#4B3621] dark:text-[#FDF6E3]">
            {syukurCount} <span className="text-xs font-normal text-[#7D5A50] dark:text-[#C9B39B]">catatan</span>
          </div>
          <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            {syukurCount > 0 ? '🌸 Menumbuhkan Lapang Dada' : '🌱 Catat 1 syukur hari ini'}
          </p>
        </div>

      </div>

      {/* Spiritual Insight Box */}
      <div className="bg-white dark:bg-[#281F18] p-5 rounded-2xl border border-[#D4A373]/40 shadow-xs space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4A373]" />
            <h4 className="font-serif-title font-bold text-base text-[#4B3621] dark:text-[#FDF6E3]">
              {spiritualInsight.title}
            </h4>
          </div>
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${spiritualInsight.badgeColor}`}>
            {spiritualInsight.badge}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#7D5A50] dark:text-[#C9B39B] font-cute leading-relaxed">
          {spiritualInsight.desc}
        </p>

        {/* Top Focus Tags Cloud */}
        {topTags.length > 0 && (
          <div className="pt-2 border-t border-[#E6D5B8]/60 dark:border-[#382B21] flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-1">
              <Tag className="w-3 h-3 text-[#D4A373]" />
              Fokus Tema Minggu Ini:
            </span>
            {topTags.map(([tag, count]) => (
              <span
                key={tag}
                className="bg-[#FFF9F0] dark:bg-[#201712] text-[#4B3621] dark:text-[#FDF6E3] border border-[#D4A373]/40 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
              >
                #{tag} ({count})
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Mood Distribution Progress Bar */}
      {totalEntriesWeek > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
            <span>Sebaran Suasana Hati 7 Hari Terakhir:</span>
            <span className="text-[11px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">Total {totalEntriesWeek} entri</span>
          </div>

          <div className="h-4 w-full bg-white dark:bg-[#201712] rounded-full overflow-hidden flex border border-[#E6D5B8] dark:border-[#382B21] p-0.5">
            {MOOD_OPTIONS.map((m) => {
              const count = moodCounts[m.id] || 0;
              if (count === 0) return null;
              const percentage = Math.round((count / totalEntriesWeek) * 100);

              return (
                <div
                  key={m.id}
                  style={{ width: `${percentage}%` }}
                  className={`h-full text-[9px] font-bold text-white flex items-center justify-center transition-all ${
                    m.id === 'tenang' ? 'bg-emerald-500' :
                    m.id === 'bersyukur' ? 'bg-amber-500' :
                    m.id === 'overthinking' ? 'bg-orange-500' :
                    m.id === 'cemas' ? 'bg-red-500' :
                    m.id === 'sedih' ? 'bg-indigo-400' : 'bg-slate-400'
                  }`}
                  title={`${m.label}: ${count} entri (${percentage}%)`}
                >
                  {percentage >= 12 ? `${m.emoji} ${percentage}%` : m.emoji}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-[#7D5A50] dark:text-[#C9B39B] pt-1">
            {MOOD_OPTIONS.map((m) => {
              const count = moodCounts[m.id] || 0;
              if (count === 0) return null;
              return (
                <span key={m.id} className="flex items-center gap-1 font-cute">
                  <span>{m.emoji}</span>
                  <span className="font-semibold text-[#4B3621] dark:text-[#FDF6E3]">{m.label}</span>
                  <span>({count})</span>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Hikmah & Self-Compassion Call to Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F4EDE4] dark:bg-[#2A211A] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#4B3621] text-[#FDF6E3] flex items-center justify-center font-bold shrink-0 text-lg">
            📜
          </div>
          <div>
            <p className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
              "Setiap helapan napasmu didengar oleh Allah SWT."
            </p>
            <p className="text-[11px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
              Terus rawat kesehatan mental & spiritualmu secara berkala.
            </p>
          </div>
        </div>

        {onNavigateToJournal && (
          <button
            type="button"
            onClick={onNavigateToJournal}
            className="w-full sm:w-auto bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] hover:bg-[#382818] font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-2xs shrink-0 flex items-center justify-center gap-1.5"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>Tulis Jurnal Baru</span>
          </button>
        )}
      </div>

    </div>
  );
};
