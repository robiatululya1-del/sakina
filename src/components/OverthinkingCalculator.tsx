import React, { useState } from 'react';
import { Calculator, AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, ArrowRight, RefreshCw, HeartHandshake, Wind, BookOpen, Flame } from 'lucide-react';

interface Question {
  id: number;
  questionText: string;
  options: { label: string; score: number }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    questionText: 'Berapa lama pikiranmu berputar membayangkan hal yang sama hari ini?',
    options: [
      { label: '< 30 menit (Hanya melintas sebentar)', score: 5 },
      { label: '1 - 2 jam (Mulai mengganggu aktivitas)', score: 15 },
      { label: '3 - 5 jam (Sangat menyita energi & pikiran)', score: 25 },
      { label: 'Seharian penuh (Tidak bisa berhenti berpikir)', score: 35 },
    ],
  },
  {
    id: 2,
    questionText: 'Bagaimana dampak pikiran tersebut terhadap tubuh & fisikmu saat ini?',
    options: [
      { label: 'Fisik santai, tidak ada ketegangan', score: 0 },
      { label: 'Sedikit tegang di leher / bahu atau dada', score: 10 },
      { label: 'Jantung berdebar, napas terasa agak pendek', score: 20 },
      { label: 'Kepala pusing, perut mual, sangat tegang & lelah', score: 30 },
    ],
  },
  {
    id: 3,
    questionText: 'Seberapa sering kamu membayangkan skenario terburuk yang belum tentu terjadi?',
    options: [
      { label: 'Jarang / Hanya fokus pada apa yang nyata saat ini', score: 0 },
      { label: 'Terkadang memikirkan "bagaimana kalau..."', score: 10 },
      { label: 'Sering membuat cerita terburuk di dalam kepala', score: 20 },
      { label: 'Selalu yakin hal buruk pasti akan terjadi', score: 30 },
    ],
  },
  {
    id: 4,
    questionText: 'Apakah pikiran ini mengganggu kualitas istirahat atau tidurmu?',
    options: [
      { label: 'Tidak mengganggu, tetap bisa tidur nyenyak', score: 0 },
      { label: 'Butuh waktu agak lama untuk bisa terlelap', score: 10 },
      { label: 'Sering terbangun di malam hari karena cemas', score: 20 },
      { label: 'Sangat insomnia / tidak bisa tidur nyenyak', score: 30 },
    ],
  },
  {
    id: 5,
    questionText: 'Seberapa jauh kamu sudah memisahkan hal di luar kendali & tawakkal?',
    options: [
      { label: 'Sudah ikhlas & pasrahkan sepenuhnya kepada Allah', score: 0 },
      { label: 'Mulai mencoba pasrah meskipun masih ada cemas', score: 10 },
      { label: 'Masih berusaha mengontrol semua hasil sendiri', score: 20 },
      { label: 'Sangat panik & merasa sendirian menanggung beban', score: 30 },
    ],
  },
];

interface OverthinkingCalculatorProps {
  onNavigateTab?: (tab: string) => void;
}

export const OverthinkingCalculator: React.FC<OverthinkingCalculatorProps> = ({ onNavigateTab }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, score: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: score,
    }));
  };

  const calculateTotalScore = (): number => {
    const total = Object.values(answers).reduce((sum: number, val: number) => sum + Number(val), 0);
    return Math.min(Math.max(Number(total), 0), 100);
  };

  const handleReset = () => {
    setAnswers({});
    setIsCalculated(false);
  };

  const isAllAnswered = Object.keys(answers).length === QUESTIONS.length;
  const totalScore = calculateTotalScore();

  // Determine Level & Recommendation
  const getScoreAnalysis = (score: number) => {
    if (score < 30) {
      return {
        level: 'Ringan & Terkendali',
        color: '#2E7D32',
        bgColor: '#E8F5E9',
        borderColor: '#A5D6A7',
        badgeEmoji: '🟢',
        title: 'Overthinking Level Ringan',
        description: 'Pikiranmu masih dalam batas normal dan belum membahayakan kesehatan mentalmu. Lanjutkan kebiasaan baik ini!',
        recommendation: 'Tetap jaga rasa syukur harian & sempatkan zikr pendek setiap kali pikiran acak mulai muncul.',
        suggestedTab: 'journal-gratitude',
        suggestedTabLabel: 'Tulis di Taman Syukur 🌸',
      };
    } else if (score < 65) {
      return {
        level: 'Sedang (Perlu Jeda & Reframing)',
        color: '#D4A373',
        bgColor: '#FFF9F0',
        borderColor: '#D4A373',
        badgeEmoji: '🟡',
        title: 'Overthinking Level Sedang',
        description: 'Pikiranmu mulai menyita waktu dan energi. Ada kecenderungan membayangkan skenario terburuk yang belum terjadi.',
        recommendation: 'Lakukan reframing untuk memisahkan hal di luar kendali & hal yang bisa kamu lakukan secara nyata.',
        suggestedTab: 'journal-anxiety',
        suggestedTabLabel: 'Mulai Jurnal Reframing 📝',
      };
    } else {
      return {
        level: 'Tinggi (Butuh Relaksasi & Tawakkal)',
        color: '#C62828',
        bgColor: '#FFEBEE',
        borderColor: '#EF9A9A',
        badgeEmoji: '🔴',
        title: 'Overthinking Level Tinggi',
        description: 'Kepalamu sangat penuh dan fisikmu merasakan efek kecemasan. Jangan menanggung semuanya sendirian!',
        recommendation: 'Luapkan dulu pikiran acakmu di Brain Dump, lalu lakukan Napas & Zikr 4-7-8 untuk menenangkan sistem sarafmu.',
        suggestedTab: 'breathing',
        suggestedTabLabel: 'Latihan Napas & Zikr 4-7-8 💨',
      };
    }
  };

  const result = getScoreAnalysis(totalScore);

  return (
    <div className="bg-[#FAF6F0] dark:bg-[#1E1813] border border-[#E6D5B8] dark:border-[#382B21] rounded-[36px] p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6D5B8] dark:border-[#382B21] pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-[#FFF9F0] dark:bg-[#2A2019] border border-[#D4A373] px-3.5 py-1 rounded-full text-xs font-bold text-[#D4A373] shadow-2xs mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator Beban Pikiran</span>
          </div>
          <h3 className="font-serif-title font-bold text-xl sm:text-2xl text-[#4B3621] dark:text-[#FDF6E3]">
            Cek Level Overthinking Hari Ini 📊
          </h3>
          <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-cute">
            Jawab 5 pertanyaan cepat untuk mengukur beban pikiranmu & dapatkan panduan pertolongan pertama secara islami.
          </p>
        </div>

        {isCalculated && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#F4EDE4] dark:bg-[#2C2118] text-[#7D5A50] dark:text-[#C9B39B] border border-[#E6D5B8] dark:border-[#382B21] hover:bg-[#E6D5B8] transition-all self-start"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Hitung Ulang</span>
          </button>
        )}
      </div>

      {!isCalculated ? (
        /* Questions Stepper / List */
        <div className="space-y-6">
          {QUESTIONS.map((q) => (
            <div key={q.id} className="space-y-3 bg-white/80 dark:bg-[#251D16] p-4 sm:p-5 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21] shadow-2xs">
              <h4 className="font-bold text-xs sm:text-sm text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#D4A373] text-[#4B3621] text-xs font-bold flex items-center justify-center shrink-0">
                  {q.id}
                </span>
                <span>{q.questionText}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, idx) => {
                  const isSelected = answers[q.id] === opt.score;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(q.id, opt.score)}
                      className={`text-left p-3 rounded-xl text-xs font-medium border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] border-[#4B3621] dark:border-[#D4A373] font-bold shadow-xs scale-[1.01]'
                          : 'bg-[#FAF6F0] dark:bg-[#1E1813] text-[#7D5A50] dark:text-[#C9B39B] border-[#E6D5B8] dark:border-[#382B21] hover:bg-[#F4EDE4] dark:hover:bg-[#34271E]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-[#D4A373] dark:text-[#2C1A14] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Submit Calculate Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setIsCalculated(true)}
              disabled={!isAllAnswered}
              className="bg-[#4B3621] hover:bg-[#382818] dark:bg-[#D4A373] dark:hover:bg-[#c39262] text-[#FDF6E3] dark:text-[#2C1A14] font-bold py-3 px-8 rounded-2xl text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAllAnswered ? 'Lihat Hasil & Rekomendasi 🎯' : `Jawab Semua (${Object.keys(answers).length}/5)`}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Result Dashboard Card */
        <div className="space-y-6 animate-fade-in">
          
          {/* Score Indicator Box */}
          <div 
            className="p-6 sm:p-8 rounded-3xl border text-center space-y-4 shadow-sm"
            style={{ backgroundColor: result.bgColor, borderColor: result.borderColor }}
          >
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border" style={{ color: result.color, borderColor: result.color }}>
              <span>{result.badgeEmoji} Status: {result.level}</span>
            </div>

            <div className="space-y-1">
              <p className="text-4xl sm:text-5xl font-bold font-serif-title" style={{ color: result.color }}>
                {totalScore}%
              </p>
              <p className="text-xs font-bold text-[#7D5A50] dark:text-[#C9B39B]">Indeks Beban Overthinking Hari Ini</p>
            </div>

            {/* Visual Gauge Bar */}
            <div className="w-full max-w-md mx-auto bg-gray-200 dark:bg-gray-700 h-3 rounded-full overflow-hidden border border-black/10">
              <div 
                className="h-full transition-all duration-1000 rounded-full"
                style={{ width: `${totalScore}%`, backgroundColor: result.color }}
              />
            </div>

            <p className="text-xs sm:text-sm text-[#4B3621] dark:text-[#EFE5DC] max-w-lg mx-auto font-cute leading-relaxed">
              {result.description}
            </p>
          </div>

          {/* Solution & Action Recommendation */}
          <div className="bg-white/80 dark:bg-[#251D16] p-6 rounded-3xl border border-[#E6D5B8] dark:border-[#382B21] space-y-4">
            <h4 className="font-bold text-sm text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
              <span>Rekomendasi Pertolongan Pertama:</span>
            </h4>

            <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] leading-relaxed">
              {result.recommendation}
            </p>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab(result.suggestedTab)}
                className="w-full sm:w-auto bg-[#4B3621] dark:bg-[#D4A373] hover:bg-[#382818] text-[#FDF6E3] dark:text-[#2C1A14] font-bold py-3 px-6 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs active:scale-95"
              >
                <span>{result.suggestedTabLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
