import React, { useState } from 'react';
import { 
  BookOpen, 
  HeartHandshake, 
  Wind, 
  Sparkles, 
  Bot, 
  ArrowRight, 
  Feather,
  Smile,
  ShieldCheck,
  Calendar,
  Layers,
  Sparkle
} from 'lucide-react';
import { JournalEntry, MoodType } from '../types';
import { MOOD_OPTIONS } from '../data/islamicQuotes';
import { DailyIslamicAffirmation } from './DailyIslamicAffirmation';
import { ConsistencyMedals } from './ConsistencyMedals';
import { WeeklyMuhasabahSummary } from './WeeklyMuhasabahSummary';

interface DashboardOverviewProps {
  onNavigate: (tab: string) => void;
  entries: JournalEntry[];
  onOpenEntryDetail: (entry: JournalEntry) => void;
  todayMood: MoodType | null;
  onQuickMoodSelect: (mood: MoodType, overthinkingLevel: number) => void;
  onSaveEntry?: (entryData: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  userName?: string;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigate,
  entries,
  onOpenEntryDetail,
  todayMood,
  onQuickMoodSelect,
  onSaveEntry,
  userName = 'Sahabat',
}) => {
  const [selectedOverthinking, setSelectedOverthinking] = useState<number>(3);

  // Filter recent entries
  const recentEntries = entries.slice(0, 3);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-[#4B3621] p-6 sm:p-10 text-[#FDF6E3] shadow-xl border border-[#E6D5B8]">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[#D4A373]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-48 h-48 bg-[#D4A373]/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FDF6E3]/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#FDF6E3] border border-[#E6D5B8]/40 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#D4A373] animate-pulse" />
            <span>Assalamu'alaikum, {userName}! 🤍✨</span>
          </div>

          <h2 className="font-serif-title text-2xl sm:text-4xl font-bold leading-tight text-[#FDF6E3]">
            "Haloo {userName}! Gimana kabar hatimu hari ini? Yuk rebahan pikiran sejenak~ 🧸🍵"
          </h2>

          <p className="text-sm sm:text-base text-[#FDF6E3]/90 font-cute max-w-2xl leading-relaxed">
            Di <span className="font-bold text-[#D4A373]">Sakinaa Space</span>, semua pikiran berisik dan cemas {userName} aman di sini. {userName} nggak usah buru-buru yaa, jalan pelan-pelan sambil ditemani Allah SWT~ 🌸✨
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('journal-anxiety')}
              className="bg-[#D4A373] text-[#4B3621] hover:bg-[#c39262] font-bold px-6 py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-xl flex items-center gap-2 active:scale-95"
            >
              <Feather className="w-4 h-4 text-[#4B3621]" />
              <span>Curhat Jurnal Overthinking 📝</span>
            </button>
            <button
              onClick={() => onNavigate('breathing')}
              className="bg-[#FDF6E3]/15 hover:bg-[#FDF6E3]/25 text-[#FDF6E3] font-medium px-5 py-3 rounded-2xl text-sm border border-[#E6D5B8]/40 transition-all flex items-center gap-2 active:scale-95"
            >
              <Wind className="w-4 h-4 text-[#D4A373]" />
              <span>Tarik Napas & Zikr Sejuk 🌬️</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mood & Overthinking Quick Check-In */}
      <div className="bg-[#F4EDE4]/60 rounded-[32px] p-6 sm:p-8 border border-[#E6D5B8] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif-title font-bold text-xl text-[#4B3621] flex items-center gap-2">
              <Smile className="w-5 h-5 text-[#D4A373]" />
              <span>Bagaimana Kondisi Hati & Pikiranmu Saat Ini?</span>
            </h3>
            <p className="text-xs text-[#7D5A50] mt-1 font-cute">
              Check-in singkat untuk mengenal perasaanmu tanpa menghakimi diri sendiri.
            </p>
          </div>
          {todayMood && (
            <span className="text-xs bg-[#4B3621] text-[#FDF6E3] border border-[#D4A373] px-3.5 py-1 rounded-full font-medium self-start sm:self-auto">
              ✓ Mood Sudah Dicatat Hari Ini
            </span>
          )}
        </div>

        {/* Mood Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MOOD_OPTIONS.map((mood) => {
            const isSelected = todayMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => onQuickMoodSelect(mood.id, selectedOverthinking)}
                className={`p-4 rounded-2xl border text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 group ${
                  isSelected 
                    ? `bg-[#D4A373]/20 border-[#D4A373] ring-2 ring-[#D4A373] shadow-md scale-105 text-[#4B3621]` 
                    : 'bg-white/80 border-[#E6D5B8] text-[#7D5A50] hover:bg-white hover:border-[#D4A373]'
                }`}
              >
                <span className="text-2xl group-hover:scale-125 transition-transform">{mood.emoji}</span>
                <span className="text-xs uppercase font-bold text-[#4B3621]">{mood.label}</span>
              </button>
            );
          })}
        </div>

        {/* Overthinking Intensity Slider */}
        <div className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-[#E6D5B8] space-y-3">
          <div className="flex justify-between items-center text-xs font-medium text-[#7D5A50]">
            <span>Tingkat Kepenuhan Pikiran / Overthinking Hari Ini:</span>
            <span className="font-bold text-sm bg-[#4B3621] text-[#FDF6E3] px-3 py-1 rounded-full">
              Level {selectedOverthinking} / 5
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="5"
            value={selectedOverthinking}
            onChange={(e) => setSelectedOverthinking(Number(e.target.value))}
            className="w-full h-2.5 bg-[#E6D5B8] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
          />

          <div className="flex justify-between text-[11px] text-[#7D5A50] font-cute">
            <span>1: Tenang & Lapang</span>
            <span>3: Sedang Berisik</span>
            <span>5: Cemas & Overwhelmed</span>
          </div>
        </div>
      </div>

      {/* Daily Islamic Affirmation Widget */}
      <DailyIslamicAffirmation 
        onSaveJournalEntry={onSaveEntry} 
        onNavigateToJournal={() => onNavigate('journal-anxiety')} 
      />

      {/* 4 Core Interactive Modules */}
      <div>
        <h3 className="font-serif-title font-bold text-xl text-[#4B3621] mb-4 flex items-center gap-2">
          <Sparkle className="w-5 h-5 text-[#D4A373]" />
          <span>Pilihan Aktivitas Menenangkan Hati</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Jurnal Overthinking */}
          <div 
            onClick={() => onNavigate('journal-anxiety')}
            className="group bg-white/80 p-6 rounded-[28px] border border-[#E6D5B8] hover:border-[#D4A373] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F4EDE4] text-[#4B3621] flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                🧭
              </div>
              <h4 className="font-bold text-lg text-[#4B3621] group-hover:text-[#D4A373] transition-colors">
                Jurnal Overthinking
              </h4>
              <p className="text-xs text-[#7D5A50] font-cute leading-relaxed">
                Uraikan pikiran berisikmu ke dalam Peta Tawakkal (Kontrol vs Pasrah).
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-[#4B3621] group-hover:translate-x-1 transition-transform">
              <span>Mulai Menulis</span>
              <ArrowRight className="w-4 h-4 ml-1 text-[#D4A373]" />
            </div>
          </div>

          {/* Card 2: Taman Syukur */}
          <div 
            onClick={() => onNavigate('journal-gratitude')}
            className="group bg-white/80 p-6 rounded-[28px] border border-[#E6D5B8] hover:border-[#D4A373] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F4EDE4] text-[#4B3621] flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                🌱
              </div>
              <h4 className="font-bold text-lg text-[#4B3621] group-hover:text-[#D4A373] transition-colors">
                Taman Syukur
              </h4>
              <p className="text-xs text-[#7D5A50] font-cute leading-relaxed">
                Catat 3 hal sederhana (Alhamdulillah) untuk memeluk hari yang lelah.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-[#4B3621] group-hover:translate-x-1 transition-transform">
              <span>Catat Berkah</span>
              <ArrowRight className="w-4 h-4 ml-1 text-[#D4A373]" />
            </div>
          </div>

          {/* Card 3: Latihan Napas & Zikr */}
          <div 
            onClick={() => onNavigate('breathing')}
            className="group bg-white/80 p-6 rounded-[28px] border border-[#E6D5B8] hover:border-[#D4A373] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F4EDE4] text-[#4B3621] flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                🌬️
              </div>
              <h4 className="font-bold text-lg text-[#4B3621] group-hover:text-[#D4A373] transition-colors">
                Napas & Tasbih
              </h4>
              <p className="text-xs text-[#7D5A50] font-cute leading-relaxed">
                Relaksasi ritme napas 4-7-8 disatukan dengan tasbih penenang sistem saraf.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-[#4B3621] group-hover:translate-x-1 transition-transform">
              <span>Relaksasi Sekarang</span>
              <ArrowRight className="w-4 h-4 ml-1 text-[#D4A373]" />
            </div>
          </div>

          {/* Card 4: Sahabat Sakinah AI */}
          <div 
            onClick={() => onNavigate('ai-companion')}
            className="group bg-white/80 p-6 rounded-[28px] border border-[#E6D5B8] hover:border-[#D4A373] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F4EDE4] text-[#4B3621] flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                🤍
              </div>
              <h4 className="font-bold text-lg text-[#4B3621] group-hover:text-[#D4A373] transition-colors">
                Sahabat Sakinah AI
              </h4>
              <p className="text-xs text-[#7D5A50] font-cute leading-relaxed">
                Curhat tanpa rasa takut dihakimi dengan respons sejuk bertema Islami.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-[#4B3621] group-hover:translate-x-1 transition-transform">
              <span>Mulai Curhat</span>
              <ArrowRight className="w-4 h-4 ml-1 text-[#D4A373]" />
            </div>
          </div>

        </div>
      </div>

      {/* Weekly Muhasabah Summary */}
      <WeeklyMuhasabahSummary 
        entries={entries} 
        userName={userName} 
        onNavigateToJournal={() => onNavigate('journal-anxiety')} 
      />

      {/* Consistency Medal System */}
      <ConsistencyMedals 
        entries={entries} 
        onNavigateJournal={() => onNavigate('journal-anxiety')} 
      />

      {/* Recent Journals List */}
      <div className="bg-[#F4EDE4]/60 rounded-[32px] p-6 sm:p-8 border border-[#E6D5B8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-title font-bold text-xl text-[#4B3621] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#D4A373]" />
            <span>Jurnal Terbaru {userName}</span>
          </h3>
          <button
            onClick={() => onNavigate('history')}
            className="text-xs font-bold text-[#4B3621] hover:underline flex items-center gap-1"
          >
            <span>Lihat Semua ({entries.length})</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4A373]" />
          </button>
        </div>

        {recentEntries.length === 0 ? (
          <div className="text-center py-10 bg-white/80 rounded-2xl border border-dashed border-[#E6D5B8] space-y-3">
            <p className="text-3xl">📝</p>
            <p className="text-sm font-semibold text-[#4B3621]">Belum ada jurnal tersimpan hari ini.</p>
            <p className="text-xs text-[#7D5A50] font-cute max-w-md mx-auto">
              Cobalah menuliskan 1 paragraf kecil tentang apa yang ada di pikiranmu untuk melepaskan beban.
            </p>
            <button
              onClick={() => onNavigate('journal-anxiety')}
              className="mt-2 bg-[#4B3621] text-[#FDF6E3] text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#3D2B1A] transition-colors"
            >
              + Buat Jurnal Pertama
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentEntries.map((entry) => {
              const moodObj = MOOD_OPTIONS.find(m => m.id === entry.mood);
              return (
                <div
                  key={entry.id}
                  onClick={() => onOpenEntryDetail(entry)}
                  className="bg-white/80 p-5 rounded-2xl border border-[#E6D5B8] hover:border-[#D4A373] hover:shadow-md transition-all cursor-pointer space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7D5A50] font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#D4A373]" />
                        {entry.dateDisplay}
                      </span>
                      {moodObj && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8] font-semibold">
                          {moodObj.emoji} {moodObj.label}
                        </span>
                      )}
                    </div>

                    <h4 className="font-bold text-base text-[#4B3621] line-clamp-1">
                      {entry.title || "Tanpa Judul"}
                    </h4>

                    <p className="text-xs text-[#7D5A50] font-cute line-clamp-3 leading-relaxed">
                      {entry.content}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-[11px] text-[#7D5A50] border-t border-[#E6D5B8]">
                    <span className="capitalize font-semibold text-[#7D5A50]">
                      Category: {entry.category}
                    </span>
                    {entry.cuteSticker && (
                      <span className="text-lg">{entry.cuteSticker}</span>
                    )}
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
