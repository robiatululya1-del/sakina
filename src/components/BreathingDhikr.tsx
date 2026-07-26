import React, { useState, useEffect } from 'react';
import { 
  Wind, 
  Play, 
  Square, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  VolumeX,
  ShieldAlert
} from 'lucide-react';
import { DHIKR_OPTIONS } from '../data/islamicQuotes';
import { DhikrOption } from '../types';

export const BreathingDhikr: React.FC = () => {
  // Breathing state
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(false);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathTimer, setBreathTimer] = useState<number>(4);
  const [cycleCount, setCycleCount] = useState<number>(0);

  // Dhikr state
  const [selectedDhikr, setSelectedDhikr] = useState<DhikrOption>(DHIKR_OPTIONS[0]);
  const [tasbihCount, setTasbihCount] = useState<number>(0);
  const [totalCompleted, setTotalCompleted] = useState<number>(0);

  // Audio beep generator using Web Audio API
  const playBeep = (freq = 440, duration = 0.15) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  // Breathing timer logic
  useEffect(() => {
    let interval: any = null;

    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathTimer((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // Phase transition logic (4s Inhale -> 7s Hold -> 8s Exhale)
            if (breathPhase === 'inhale') {
              setBreathPhase('hold');
              playBeep(523, 0.2); // C5 tone
              return 7;
            } else if (breathPhase === 'hold') {
              setBreathPhase('exhale');
              playBeep(392, 0.2); // G4 tone
              return 8;
            } else {
              setBreathPhase('inhale');
              playBeep(659, 0.2); // E5 tone
              setCycleCount((c) => c + 1);
              return 4;
            }
          }
        });
      }, 1000);
    } else {
      setBreathTimer(4);
      setBreathPhase('inhale');
    }

    return () => clearInterval(interval);
  }, [isBreathingActive, breathPhase]);

  // Handle Tasbih Increment
  const handleTasbihTap = () => {
    playBeep(600, 0.08);

    // Vibration API support if available
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }

    if (tasbihCount + 1 >= selectedDhikr.targetCount) {
      setTotalCompleted((prev) => prev + 1);
      setTasbihCount(0);
      playBeep(880, 0.3);
    } else {
      setTasbihCount((prev) => prev + 1);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
            🌬️
          </div>
          <div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
              Latihan Napas Relaksasi & Tasbih Zikr Penenang
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
              Riset psikologi membuktikan bahwa ritme napas lambat bersama zikr terbukti menurunkan hormon kortisol (stres).
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Card: Breathing Exercise (4-7-8 Technique) */}
        <div className="bg-white/80 p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] shadow-sm space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-serif-title font-bold text-lg text-[#4B3621] flex items-center gap-2">
                <Wind className="w-5 h-5 text-[#D4A373]" />
                <span>Teknik Napas Penenang (4-7-8)</span>
              </h3>
              <span className="text-xs bg-[#4B3621] text-[#FDF6E3] px-3.5 py-1 rounded-full font-bold border border-[#D4A373]">
                Putaran: {cycleCount} Selesai
              </span>
            </div>
            <p className="text-xs text-[#7D5A50] mt-1 font-cute">
              Tarik napas (4 dtk), Tahan dalam rileks (7 dtk), Hembuskan perlahan lewat mulut (8 dtk).
            </p>
          </div>

          {/* Interactive Animated Visualizer */}
          <div className="py-8 flex flex-col items-center justify-center relative">
            <div className={`w-48 h-48 sm:w-60 sm:h-60 rounded-full flex flex-col items-center justify-center text-center transition-all duration-1000 border-4 shadow-xl ${
              breathPhase === 'inhale'
                ? 'bg-[#F4EDE4] border-[#D4A373] scale-110 text-[#4B3621]'
                : breathPhase === 'hold'
                ? 'bg-[#4B3621] border-[#D4A373] scale-100 text-[#FDF6E3]'
                : 'bg-[#E6D5B8]/40 border-[#7D5A50] scale-90 text-[#4B3621]'
            }`}>
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                {breathPhase === 'inhale' && '🌸 Tarik Napas Lewat Hidung'}
                {breathPhase === 'hold' && '🕊️ Tahan Napas dengan Rileks'}
                {breathPhase === 'exhale' && '🍃 Hembuskan Lewat Mulut'}
              </span>

              <span className="text-5xl sm:text-6xl font-extrabold my-2 font-serif-title">
                {breathTimer}s
              </span>

              <span className="text-xs italic font-cute opacity-90 px-4">
                {breathPhase === 'inhale' && '"Isi paru-parumu dengan ketenangan..."'}
                {breathPhase === 'hold' && '"Rasakan hadirnya Allah di setiap detik..."'}
                {breathPhase === 'exhale' && '"Lepaskan semua kecemasan & beban..."'}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 pt-2">
            {!isBreathingActive ? (
              <button
                onClick={() => setIsBreathingActive(true)}
                className="bg-[#D4A373] hover:bg-[#c39262] text-[#4B3621] font-bold px-8 py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:scale-105"
              >
                <Play className="w-4 h-4 fill-[#4B3621] text-[#4B3621]" />
                <span>Mulai Sesi Napas Penenang</span>
              </button>
            ) : (
              <button
                onClick={() => setIsBreathingActive(false)}
                className="bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold px-8 py-3 rounded-2xl text-sm transition-all shadow-md flex items-center gap-2"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>Hentikan Sesi</span>
              </button>
            )}

            <button
              onClick={() => {
                setIsBreathingActive(false);
                setBreathTimer(4);
                setBreathPhase('inhale');
                setCycleCount(0);
              }}
              className="p-3 bg-[#F4EDE4] text-[#4B3621] hover:bg-[#E6D5B8] rounded-2xl transition-colors border border-[#E6D5B8]"
              title="Reset Sesi"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Card: Digital Tasbih Dhikr */}
        <div className="bg-white/80 p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] shadow-sm space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-serif-title font-bold text-lg text-[#4B3621] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4A373]" />
                <span>Tasbih Digital Penenang Hati</span>
              </h3>
              <span className="text-xs bg-[#F4EDE4] text-[#4B3621] px-3.5 py-1 rounded-full font-bold border border-[#E6D5B8]">
                Selesai: {totalCompleted}x Khas
              </span>
            </div>

            {/* Dhikr Selector */}
            <div className="mt-3 space-y-1.5">
              <label className="text-xs font-bold text-[#7D5A50]">Pilih Kalimat Zikr:</label>
              <select
                value={selectedDhikr.id}
                onChange={(e) => {
                  const found = DHIKR_OPTIONS.find(d => d.id === e.target.value);
                  if (found) {
                    setSelectedDhikr(found);
                    setTasbihCount(0);
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-xs font-semibold text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              >
                {DHIKR_OPTIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.transliteration} ({d.targetCount}x)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Dhikr Card & Arabic Text */}
          <div className="bg-[#F4EDE4]/60 p-6 rounded-2xl border border-[#E6D5B8] text-center space-y-3">
            <p className="font-arabic text-2xl sm:text-3xl font-bold text-[#4B3621] leading-loose">
              {selectedDhikr.arabic}
            </p>
            <p className="text-xs font-bold text-[#D4A373] italic">
              "{selectedDhikr.transliteration}"
            </p>
            <p className="text-xs text-[#7D5A50] font-cute leading-relaxed bg-white/80 p-3 rounded-xl border border-[#E6D5B8]">
              <span className="font-bold text-[#4B3621]">Manfaat Anxiety: </span>
              {selectedDhikr.meaningForAnxiety}
            </p>
          </div>

          {/* Interactive Counter Tap Button */}
          <div className="flex flex-col items-center justify-center space-y-4">
            
            <button
              onClick={handleTasbihTap}
              className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#4B3621] text-[#FDF6E3] font-bold shadow-2xl flex flex-col items-center justify-center border-4 border-[#D4A373] hover:scale-105 active:scale-95 transition-all group"
            >
              <span className="text-3xl sm:text-4xl font-serif-title font-extrabold group-hover:scale-110 transition-transform">
                {tasbihCount}
              </span>
              <span className="text-[11px] text-[#D4A373] uppercase font-bold tracking-wider mt-1">
                / {selectedDhikr.targetCount} Tap Zikr
              </span>
            </button>

            <button
              onClick={() => setTasbihCount(0)}
              className="text-xs text-[#7D5A50] hover:text-[#4B3621] underline flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Hitungan</span>
            </button>

          </div>
        </div>

      </div>

    </div>
  );
};
