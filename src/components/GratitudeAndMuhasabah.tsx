import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  Trash2, 
  Heart,
  Feather,
  Sun,
  Moon
} from 'lucide-react';
import { JournalEntry, MoodType } from '../types';
import { MOOD_OPTIONS, CUTE_STICKERS } from '../data/islamicQuotes';
import { VoiceRecorderButton } from './VoiceRecorderButton';

interface GratitudeAndMuhasabahProps {
  onSaveEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  entries: JournalEntry[];
  onDeleteEntry: (id: string) => void;
  onOpenEntryDetail: (entry: JournalEntry) => void;
  userName?: string;
}

export const GratitudeAndMuhasabah: React.FC<GratitudeAndMuhasabahProps> = ({
  onSaveEntry,
  entries,
  onDeleteEntry,
  onOpenEntryDetail,
  userName = 'Sahabat',
}) => {
  const [gratitude1, setGratitude1] = useState<string>('');
  const [gratitude2, setGratitude2] = useState<string>('');
  const [gratitude3, setGratitude3] = useState<string>('');
  const [muhasabahLesson, setMuhasabahLesson] = useState<string>('');
  const [eveningDua, setEveningDua] = useState<string>('');
  const [mood, setMood] = useState<MoodType>('bersyukur');
  const [selectedSticker, setSelectedSticker] = useState<string>('🌱✨');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const today = new Date();
    const dateDisplay = today.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const fullContent = `
🌸 3 BERKAH SYUKUR HARI INI (ALHAMDULILLAH):
1. ${gratitude1 || '-'}
2. ${gratitude2 || '-'}
3. ${gratitude3 || '-'}

🕊️ REFLEKSI MUHASABAH LEMBUT:
${muhasabahLesson || '-'}

🤲 DOA & HARAPAN:
${eveningDua || '-'}
    `.trim();

    onSaveEntry({
      category: 'syukur',
      title: `Jurnal Syukur & Muhasabah (${dateDisplay})`,
      content: fullContent,
      mood,
      overthinkingLevel: 1,
      dateDisplay,
      cuteSticker: selectedSticker,
      tags: ['syukur', 'alhamdulillah', 'muhasabah']
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);

    setGratitude1('');
    setGratitude2('');
    setGratitude3('');
    setMuhasabahLesson('');
    setEveningDua('');
  };

  const gratitudeEntries = entries.filter(e => e.category === 'syukur' || e.category === 'muhasabah');

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
            🌱
          </div>
          <div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
              Taman Syukur & Muhasabah {userName} 🌿
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
              "Jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu" (QS. Ibrahim: 7). Mari rawat jiwamu, {userName}.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Gratitude & Muhasabah inputs (8 cols) */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSave} className="bg-white/80 p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] shadow-sm space-y-6">
            
            {/* 3 Gratitude Prompts */}
            <div className="space-y-3 bg-[#F4EDE4]/80 p-5 rounded-2xl border border-[#E6D5B8]">
              <div className="flex items-center gap-2 text-sm font-bold text-[#4B3621]">
                <Sun className="w-4 h-4 text-[#D4A373]" />
                <span>3 Hal Sederhana yang Sangat Kamu Syukuri Hari Ini (Alhamdulillah):</span>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="1. Contoh: Napas yang masih lapang saat bangun tidur..."
                  value={gratitude1}
                  onChange={(e) => setGratitude1(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
                <input
                  type="text"
                  placeholder="2. Contoh: Orang tersayang yang menyapa hangat atau makanan lezat..."
                  value={gratitude2}
                  onChange={(e) => setGratitude2(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
                <input
                  type="text"
                  placeholder="3. Contoh: Kesempatan untuk duduk sejenak dan minum teh hangat..."
                  value={gratitude3}
                  onChange={(e) => setGratitude3(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
              </div>
            </div>

            {/* Muhasabah Reflection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#4B3621] flex items-center gap-1.5">
                  <Feather className="w-4 h-4 text-[#D4A373]" />
                  <span>Refleksi Muhasabah Lembut (Apa Pelajaran Hari Ini?):</span>
                </label>
                <VoiceRecorderButton
                  label="Bicara dari Hati 🎙️"
                  onAppendTranscript={(text) =>
                    setMuhasabahLesson((prev) => (prev ? `${prev} ${text}` : text))
                  }
                />
              </div>
              <textarea
                rows={4}
                placeholder="Bagaimana perasaanmu sepanjang hari? Maafkan dirimu atas hal yang tidak sempurna hari ini..."
                value={muhasabahLesson}
                onChange={(e) => setMuhasabahLesson(e.target.value)}
                className="w-full p-4 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373] leading-relaxed"
              />
            </div>

            {/* Evening Prayer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#4B3621] flex items-center gap-1.5">
                  <Moon className="w-4 h-4 text-[#D4A373]" />
                  <span>Doa & Bisikan Harapan Malam Ini:</span>
                </label>
                <VoiceRecorderButton
                  size="sm"
                  label="Bicara Doa 🎙️"
                  onAppendTranscript={(text) =>
                    setEveningDua((prev) => (prev ? `${prev} ${text}` : text))
                  }
                />
              </div>
              <input
                type="text"
                placeholder="Ya Allah, karuniakanlah tidur yang nyenyak dan kedamaian di hatiku..."
                value={eveningDua}
                onChange={(e) => setEveningDua(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
            </div>

            {/* Mood & Sticker Picker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#4B3621]">Perasaan Hari Ini:</label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value as MoodType)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                >
                  {MOOD_OPTIONS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.emoji} {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#4B3621]">Sticker Hiasan:</label>
                <div className="flex flex-wrap gap-2">
                  {CUTE_STICKERS.map((st) => (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => setSelectedSticker(st.emoji)}
                      className={`p-2 rounded-xl text-xs border ${
                        selectedSticker === st.emoji
                          ? 'bg-[#4B3621] text-[#FDF6E3] border-[#4B3621]'
                          : 'bg-[#F4EDE4] border-[#E6D5B8] text-[#7D5A50]'
                      }`}
                    >
                      {st.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between pt-2">
              {savedSuccess && (
                <span className="text-xs text-[#2E7D32] bg-[#E8F5E9] border border-[#A5D6A7] px-3.5 py-1.5 rounded-full flex items-center gap-1 font-semibold animate-bounce">
                  <CheckCircle2 className="w-4 h-4" />
                  Taman Syukur Berhasil Disimpan!
                </span>
              )}
              <button
                type="submit"
                className="ml-auto bg-[#D4A373] hover:bg-[#c39262] text-[#4B3621] font-bold px-8 py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:scale-[1.02]"
              >
                <Save className="w-4 h-4 text-[#4B3621]" />
                <span>Simpan Berkah Syukur</span>
              </button>
            </div>

          </form>
        </div>

        {/* Right List: Saved Gratitude entries (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#F4EDE4]/60 p-6 rounded-[32px] border border-[#E6D5B8] space-y-4">
            <h3 className="font-serif-title font-bold text-base text-[#4B3621] flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[#D4A373]" />
              <span>Jurnal Syukur Tersimpan ({gratitudeEntries.length})</span>
            </h3>

            {gratitudeEntries.length === 0 ? (
              <p className="text-xs text-[#7D5A50] font-cute text-center py-6">
                Belum ada jurnal syukur tersimpan. Tuliskan 3 nikmat pertama hari ini 🌿
              </p>
            ) : (
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {gratitudeEntries.map((e) => (
                  <div
                    key={e.id}
                    className="p-4 bg-white/80 rounded-2xl border border-[#E6D5B8] hover:border-[#D4A373] transition-all text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#4B3621]">{e.dateDisplay}</span>
                      <button
                        onClick={() => onDeleteEntry(e.id)}
                        className="text-[#C62828] hover:text-red-700 p-1 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[#7D5A50] font-cute line-clamp-3 leading-relaxed whitespace-pre-line">
                      {e.content}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-[#7D5A50] pt-1 border-t border-[#E6D5B8]">
                      <span>{e.cuteSticker || '🌱'}</span>
                      <button
                        onClick={() => onOpenEntryDetail(e)}
                        className="text-[#4B3621] font-bold hover:underline"
                      >
                        Lihat Rincian
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
