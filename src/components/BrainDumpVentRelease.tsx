import React, { useState } from 'react';
import { Flame, Wind, Waves, Sparkles, Trash2, HeartHandshake, CheckCircle2, RotateCcw, Feather } from 'lucide-react';
import { VoiceRecorderButton } from './VoiceRecorderButton';

export const BrainDumpVentRelease: React.FC = () => {
  const [ventText, setVentText] = useState<string>('');
  const [releaseMode, setReleaseMode] = useState<'burn' | 'balloon' | 'wave'>('balloon');
  const [isReleasing, setIsReleasing] = useState<boolean>(false);
  const [isReleasedDone, setIsReleasedDone] = useState<boolean>(false);
  const [selectedMoodTag, setSelectedMoodTag] = useState<string>('😰 Cemas');

  const MOOD_TAGS = [
    '😰 Cemas',
    '😤 Kesal / Kecewa',
    '😔 Lelah Pikiran',
    '🌧️ Takut Masa Depan',
    '🤯 Overthinking Rumit',
  ];

  const handleTriggerRelease = () => {
    if (!ventText.trim() || isReleasing) return;
    setIsReleasing(true);

    // Animation timeout
    setTimeout(() => {
      setIsReleasing(false);
      setIsReleasedDone(true);
      setVentText('');
    }, 2500);
  };

  const handleReset = () => {
    setIsReleasedDone(false);
    setVentText('');
  };

  return (
    <div className="bg-[#FAF6F0] dark:bg-[#1E1813] border border-[#E6D5B8] dark:border-[#382B21] rounded-[36px] p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
      
      {/* Header */}
      <div className="space-y-2 border-b border-[#E6D5B8] dark:border-[#382B21] pb-4">
        <div className="inline-flex items-center gap-1.5 bg-[#FFF9F0] dark:bg-[#2A2019] border border-[#D4A373] px-3.5 py-1 rounded-full text-xs font-bold text-[#D4A373] shadow-2xs">
          <span>🍃 Ruang Melepaskan Beban (Vent & Release)</span>
        </div>
        <h3 className="font-serif-title font-bold text-2xl text-[#4B3621] dark:text-[#FDF6E3]">
          Luapkan & Pasrahkan Ke Luar Kepala ✨
        </h3>
        <p className="text-xs sm:text-sm text-[#7D5A50] dark:text-[#C9B39B] font-cute leading-relaxed max-w-2xl">
          Ketikkan semua kerumitan, kemarahan, atau ketakutanmu tanpa perlu ditata. Setelah selesai, leburkan atau terbangkan catatan ini secara simbolis sebagai bentuk kepasrahan kepada Allah SWT.
        </p>
      </div>

      {!isReleasedDone ? (
        <div className="space-y-5">
          
          {/* Mood Tag Selectors */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
              Pilih Emosi Utama Hari Ini:
            </label>
            <div className="flex flex-wrap gap-2">
              {MOOD_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedMoodTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    selectedMoodTag === tag
                      ? 'bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] border-[#4B3621] dark:border-[#D4A373] shadow-2xs'
                      : 'bg-white/80 dark:bg-[#281F18] text-[#7D5A50] dark:text-[#C9B39B] border-[#E6D5B8] dark:border-[#382B21] hover:bg-[#F4EDE4]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Typing Textarea Canvas */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
                Tulis / Bicara Luapan Perasaan:
              </label>
              <VoiceRecorderButton
                label="Bicarakan Luapan Hati 🎙️"
                onAppendTranscript={(text) =>
                  setVentText((prev) => (prev ? `${prev}\n${text}` : text))
                }
              />
            </div>
            <div className="relative">
              <textarea
              value={ventText}
              onChange={(e) => setVentText(e.target.value)}
              disabled={isReleasing}
              placeholder="Tuliskan apapun di sini... Misalnya: 'Aku takut jika besok...', 'Aku merasa sangat lelah karena...', 'Kenapa rasanya sulit sekali...'"
              className={`w-full h-44 sm:h-52 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-[#281F18] text-[#4B3621] dark:text-[#EFE5DC] border border-[#E6D5B8] dark:border-[#382B21] focus:ring-2 focus:ring-[#D4A373] focus:outline-hidden text-xs sm:text-sm leading-relaxed transition-all duration-700 ${
                isReleasing 
                  ? releaseMode === 'burn'
                    ? 'opacity-0 scale-90 blur-md grayscale transition-all duration-1000'
                    : releaseMode === 'balloon'
                      ? '-translate-y-24 opacity-0 scale-75 transition-all duration-1000'
                      : 'translate-x-full opacity-0 blur-xs transition-all duration-1000'
                  : ''
              }`}
            />

            {/* Live Word/Char Counter */}
            <div className="absolute bottom-3 right-4 text-[10px] text-[#7D5A50] dark:text-[#A89484] font-cute">
              {ventText.length} karakter
            </div>
          </div>
        </div>

          {/* Release Mode Options */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">
              Pilih Cara Melepaskan Catatan Ini:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <button
                onClick={() => setReleaseMode('balloon')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  releaseMode === 'balloon'
                    ? 'bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373] text-[#4B3621] dark:text-[#FDF6E3] font-bold shadow-2xs'
                    : 'bg-white/60 dark:bg-[#221A14] border-[#E6D5B8] dark:border-[#382B21] text-[#7D5A50] dark:text-[#C9B39B]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2D23] flex items-center justify-center text-lg shrink-0">
                  🎈
                </div>
                <div>
                  <h4 className="text-xs font-bold">Terbangkan Ke Langit</h4>
                  <p className="text-[10px] opacity-80">Terbangkan bersama doa ke angkasa</p>
                </div>
              </button>

              <button
                onClick={() => setReleaseMode('burn')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  releaseMode === 'burn'
                    ? 'bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373] text-[#4B3621] dark:text-[#FDF6E3] font-bold shadow-2xs'
                    : 'bg-white/60 dark:bg-[#221A14] border-[#E6D5B8] dark:border-[#382B21] text-[#7D5A50] dark:text-[#C9B39B]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2D23] flex items-center justify-center text-lg shrink-0">
                  🔥
                </div>
                <div>
                  <h4 className="text-xs font-bold">Leburkan / Bakar</h4>
                  <p className="text-[10px] opacity-80">Leburkan tulisan menjadi debu</p>
                </div>
              </button>

              <button
                onClick={() => setReleaseMode('wave')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  releaseMode === 'wave'
                    ? 'bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373] text-[#4B3621] dark:text-[#FDF6E3] font-bold shadow-2xs'
                    : 'bg-white/60 dark:bg-[#221A14] border-[#E6D5B8] dark:border-[#382B21] text-[#7D5A50] dark:text-[#C9B39B]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2D23] flex items-center justify-center text-lg shrink-0">
                  🌊
                </div>
                <div>
                  <h4 className="text-xs font-bold">Hanyutkan Ke Lautan</h4>
                  <p className="text-[10px] opacity-80">Biarkan larut bersama ombak tenang</p>
                </div>
              </button>

            </div>
          </div>

          {/* Action Release Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleTriggerRelease}
              disabled={!ventText.trim() || isReleasing}
              className="w-full sm:w-auto bg-[#4B3621] hover:bg-[#382818] dark:bg-[#D4A373] dark:hover:bg-[#c39262] text-[#FDF6E3] dark:text-[#2C1A14] font-bold py-3.5 px-8 rounded-2xl text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isReleasing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Sedang Melepaskan Beban... ✨</span>
                </>
              ) : (
                <>
                  <span>Pasrahkan & Lepaskan Ke Allah 🍃</span>
                </>
              )}
            </button>
          </div>

        </div>
      ) : (
        /* Post-Release Celebration Card */
        <div className="bg-[#FFF9F0] dark:bg-[#261E17] border border-[#D4A373] rounded-3xl p-8 text-center space-y-4 animate-fade-in shadow-xs">
          <div className="w-16 h-16 bg-[#F4EDE4] dark:bg-[#3A2D23] border border-[#D4A373] rounded-3xl mx-auto flex items-center justify-center text-3xl shadow-sm animate-bounce">
            🍃✨
          </div>

          <h4 className="font-serif-title font-bold text-xl sm:text-2xl text-[#4B3621] dark:text-[#FDF6E3]">
            Pikiran Tersebut Sudah Kamu Lepaskan
          </h4>

          <p className="text-xs sm:text-sm text-[#7D5A50] dark:text-[#C9B39B] max-w-lg mx-auto font-cute leading-relaxed">
            "Hasbunallah wa ni'mal wakil" — Cukuplah Allah menjadi Penolong kami, dan Allah adalah sebaik-baik Pelindung. (QS. Ali 'Imran: 173)
          </p>

          <p className="text-xs text-[#4B3621] dark:text-[#EFE5DC] bg-white/80 dark:bg-[#1C1611] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21] max-w-md mx-auto">
            Tarik napas perlahan... Beban tersebut sudah kamu alihkan dari dalam kepala. Istirahatkan pikiranmu.
          </p>

          <div className="pt-2">
            <button
              onClick={handleReset}
              className="bg-[#4B3621] dark:bg-[#D4A373] hover:bg-[#382818] text-[#FDF6E3] dark:text-[#2C1A14] font-bold py-3 px-8 rounded-full text-xs shadow-md transition-all active:scale-95 inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tulis Lagi / Kembali ✍️</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
