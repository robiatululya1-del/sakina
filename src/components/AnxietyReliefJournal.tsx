import React, { useState } from 'react';
import { 
  Compass, 
  Save, 
  Smile, 
  Sparkles, 
  Trash2, 
  CheckCircle2, 
  HelpCircle,
  ShieldCheck,
  Feather,
  Heart,
  Printer,
  Download
} from 'lucide-react';
import { JournalEntry, MoodType } from '../types';
import { MOOD_OPTIONS, CUTE_STICKERS } from '../data/islamicQuotes';
import { JOURNAL_TEMPLATES } from '../data/journalPrompts';
import { exportSingleEntryToPDF, exportAllEntriesToPDF } from '../utils/exportPdfCard';
import { OverthinkingCalculator } from './OverthinkingCalculator';
import { BrainDumpVentRelease } from './BrainDumpVentRelease';
import { VoiceRecorderButton } from './VoiceRecorderButton';

interface AnxietyReliefJournalProps {
  onSaveEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  entries: JournalEntry[];
  onDeleteEntry: (id: string) => void;
  onOpenEntryDetail: (entry: JournalEntry) => void;
  userName?: string;
}

export const AnxietyReliefJournal: React.FC<AnxietyReliefJournalProps> = ({
  onSaveEntry,
  entries,
  onDeleteEntry,
  onOpenEntryDetail,
  userName = 'Sahabat',
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('tawakkal-map');
  const [title, setTitle] = useState<string>('');
  const [mood, setMood] = useState<MoodType>('overthinking');
  const [overthinkingLevel, setOverthinkingLevel] = useState<number>(4);
  const [uncontrollableThoughts, setUncontrollableThoughts] = useState<string>('');
  const [controllableActions, setControllableActions] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [selectedSticker, setSelectedSticker] = useState<string>('🕌🤍');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [activeSubMode, setActiveSubMode] = useState<'journal' | 'calculator' | 'braindump'>('journal');

  const currentTemplate = JOURNAL_TEMPLATES.find(t => t.id === selectedTemplate) || JOURNAL_TEMPLATES[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const today = new Date();
    const dateDisplay = today.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const fullJournalContent = content || `
[Di Luar Kendali]: ${uncontrollableThoughts || '-'}
[Dalam Kendaliku]: ${controllableActions || '-'}
    `.trim();

    onSaveEntry({
      category: 'overthinking',
      title: title.trim() || `Jurnal Overthinking (${dateDisplay})`,
      content: fullJournalContent,
      mood,
      overthinkingLevel,
      uncontrollableThoughts,
      controllableActions,
      dateDisplay,
      cuteSticker: selectedSticker,
      tags: ['overthinking', 'tawakkal', 'anxiety-relief']
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);

    // Reset form fields
    setTitle('');
    setContent('');
    setUncontrollableThoughts('');
    setControllableActions('');
  };

  const overthinkingEntries = entries.filter(e => e.category === 'overthinking');

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
              🧭
            </div>
            <div>
              <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
                Ruang Overthinking & Peta Tawakkal {userName}
              </h2>
              <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
                Uraikan pikiran berisikmu, {userName}. Ukur kecemasan, tulis reframing, atau leburkan beban pikiranmu.
              </p>
            </div>
          </div>

          {/* Sub Mode Selector Pills */}
          <div className="flex items-center gap-1.5 bg-[#2C1F16] p-1.5 rounded-2xl border border-[#D4A373]/30 overflow-x-auto">
            <button
              onClick={() => setActiveSubMode('journal')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeSubMode === 'journal'
                  ? 'bg-[#D4A373] text-[#2C1A14] shadow-xs'
                  : 'text-[#EFE5DC] hover:bg-[#3D2D20]'
              }`}
            >
              📝 Jurnal Reframing
            </button>

            <button
              onClick={() => setActiveSubMode('calculator')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeSubMode === 'calculator'
                  ? 'bg-[#D4A373] text-[#2C1A14] shadow-xs'
                  : 'text-[#EFE5DC] hover:bg-[#3D2D20]'
              }`}
            >
              📊 Kalkulator Overthinking
            </button>

            <button
              onClick={() => setActiveSubMode('braindump')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeSubMode === 'braindump'
                  ? 'bg-[#D4A373] text-[#2C1A14] shadow-xs'
                  : 'text-[#EFE5DC] hover:bg-[#3D2D20]'
              }`}
            >
              🍃 Brain Dump (Vent)
            </button>
          </div>
        </div>
      </div>

      {activeSubMode === 'calculator' && (
        <OverthinkingCalculator onNavigateTab={(tab) => {
          if (tab === 'journal-anxiety') {
            setActiveSubMode('journal');
          }
        }} />
      )}

      {activeSubMode === 'braindump' && (
        <BrainDumpVentRelease />
      )}

      {activeSubMode === 'journal' && (
        /* Main Journal Form Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form & Prompts (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          <form onSubmit={handleSave} className="bg-white/80 p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] shadow-sm space-y-6">
            
            {/* Template Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#7D5A50]">
                Pilih Panduan Jurnal:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {JOURNAL_TEMPLATES.filter(t => t.category === 'overthinking').map((tpl) => (
                  <button
                    type="button"
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all text-xs flex items-center gap-3 ${
                      selectedTemplate === tpl.id
                        ? 'bg-[#4B3621] text-[#FDF6E3] border-[#4B3621] shadow-md'
                        : 'bg-[#F4EDE4]/60 border-[#E6D5B8] text-[#7D5A50] hover:bg-[#F4EDE4]'
                    }`}
                  >
                    <span className="text-xl">{tpl.icon}</span>
                    <div>
                      <div className="font-bold">{tpl.title}</div>
                      <div className={`text-[11px] ${selectedTemplate === tpl.id ? 'text-[#D4A373]' : 'text-[#7D5A50]'}`}>
                        {tpl.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Title Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#4B3621]">Judul / Topik Pikiran:</label>
              <input
                type="text"
                placeholder="Misal: Cemas tentang pekerjaan esok hari, Takut salah langkah..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-sm text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
            </div>

            {/* Tawakkal Map Dual Columns (Di Luar Kendali vs Dalam Kendaliku) */}
            {selectedTemplate === 'tawakkal-map' && (
              <div className="space-y-4">
                <div className="p-4 bg-[#F4EDE4] rounded-2xl border border-[#E6D5B8] text-xs text-[#7D5A50] space-y-1">
                  <span className="font-bold text-[#4B3621] flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                    Prinsip Peta Tawakkal:
                  </span>
                  <p>
                    Kecemasan lahir saat kita ingin mengontrol hal yang di luar batas kemampuan manusia. Mari kita pisahkan:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Column 1: Out of control */}
                  <div className="bg-[#FFF5F5] p-4 rounded-2xl border border-[#FFCDD2] space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#C62828] flex items-center gap-1">
                        <span>☁️ Di Luar Kendaliku (Takdir & Orang Lain)</span>
                      </label>
                      <VoiceRecorderButton
                        size="sm"
                        label="Bicara 🎙️"
                        onAppendTranscript={(text) =>
                          setUncontrollableThoughts((prev) => (prev ? `${prev} ${text}` : text))
                        }
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Contoh: Respon orang lain, hasil akhir esok hari, hal yang sudah lalu..."
                      value={uncontrollableThoughts}
                      onChange={(e) => setUncontrollableThoughts(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#FFCDD2] text-xs text-[#3E2723] focus:outline-none focus:ring-1 focus:ring-[#EF5350]"
                    />
                    <p className="text-[11px] text-[#D32F2F] italic">→ Pasrahkan kepada Allah SWT (Tawakkal).</p>
                  </div>

                  {/* Column 2: In control */}
                  <div className="bg-[#E8F5E9] p-4 rounded-2xl border border-[#C8E6C9] space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#2E7D32] flex items-center gap-1">
                        <span>🌱 Dalam Kendaliku (Usaha & Doa Hari Ini)</span>
                      </label>
                      <VoiceRecorderButton
                        size="sm"
                        label="Bicara 🎙️"
                        onAppendTranscript={(text) =>
                          setControllableActions((prev) => (prev ? `${prev} ${text}` : text))
                        }
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Contoh: Minum air hangat, istirahat cukup, berdoa 1 menit, ikhtiar terbaik..."
                      value={controllableActions}
                      onChange={(e) => setControllableActions(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#A5D6A7] text-xs text-[#3E2723] focus:outline-none focus:ring-1 focus:ring-[#66BB6A]"
                    />
                    <p className="text-[11px] text-[#2E7D32] italic">→ Fokus energi kecilmu di sini.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Free Narrative Text Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#4B3621]">Catatan Refleksi Bebas & Doa Hati:</label>
                <VoiceRecorderButton
                  label="Bicara dari Hati 🎙️"
                  onAppendTranscript={(text) =>
                    setContent((prev) => (prev ? `${prev}\n${text}` : text))
                  }
                />
              </div>
              <textarea
                rows={5}
                placeholder="Curahkan semua kekhawatiranmu di sini secara bebas... Apa yang dirasakan tubuhmu? Apa yang ingin kamu doakan..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 rounded-2xl bg-[#F4EDE4]/50 border border-[#E6D5B8] text-sm text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373] leading-relaxed"
              />
            </div>

            {/* Mood & Overthinking Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              {/* Mood picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#4B3621]">Perasaan Saat Ini:</label>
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

              {/* Overthinking slider */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#4B3621] flex justify-between">
                  <span>Skala Overthinking:</span>
                  <span className="text-[#D4A373] font-bold">Level {overthinkingLevel}/5</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={overthinkingLevel}
                  onChange={(e) => setOverthinkingLevel(Number(e.target.value))}
                  className="w-full h-2 bg-[#E6D5B8] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
                />
              </div>

            </div>

            {/* Cute Sticker Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#4B3621]">Pilih Sticker Hiasan Estetik:</label>
              <div className="flex flex-wrap gap-2">
                {CUTE_STICKERS.map((st) => (
                  <button
                    type="button"
                    key={st.id}
                    onClick={() => setSelectedSticker(st.emoji)}
                    className={`px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border transition-all ${
                      selectedSticker === st.emoji
                        ? 'bg-[#4B3621] text-[#FDF6E3] border-[#4B3621] scale-105'
                        : 'bg-[#F4EDE4] text-[#7D5A50] border-[#E6D5B8] hover:bg-[#E6D5B8]'
                    }`}
                  >
                    <span>{st.emoji}</span>
                    <span>{st.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-2 flex items-center justify-between">
              {savedSuccess && (
                <span className="text-xs text-[#2E7D32] bg-[#E8F5E9] border border-[#A5D6A7] px-3.5 py-1.5 rounded-full flex items-center gap-1 font-semibold animate-bounce">
                  <CheckCircle2 className="w-4 h-4" />
                  Jurnal Berhasil Tersimpan!
                </span>
              )}
              <button
                type="submit"
                className="ml-auto bg-[#D4A373] hover:bg-[#c39262] text-[#4B3621] font-bold px-8 py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:scale-[1.02]"
              >
                <Save className="w-4 h-4 text-[#4B3621]" />
                <span>Simpan Catatan</span>
              </button>
            </div>

          </form>

        </div>

        {/* Right Column: Prompts Guidance & Saved Overthinking Entries (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Prompts Cards Box */}
          <div className="bg-[#F4EDE4]/60 p-6 rounded-[32px] border border-[#E6D5B8] space-y-3">
            <h3 className="font-serif-title font-bold text-base text-[#4B3621] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#D4A373]" />
              <span>Pertanyaan Refleksi ({currentTemplate.title})</span>
            </h3>
            <div className="space-y-2">
              {currentTemplate.prompts.map((p, idx) => (
                <div key={idx} className="p-3 bg-white/80 rounded-xl border border-[#E6D5B8] text-xs text-[#7D5A50] leading-relaxed">
                  <span className="font-bold text-[#4B3621]">{idx + 1}. </span>
                  {p}
                </div>
              ))}
            </div>
          </div>

          {/* Saved Overthinking Entries List */}
          <div className="bg-[#F4EDE4]/60 p-6 rounded-[32px] border border-[#E6D5B8] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif-title font-bold text-base text-[#4B3621]">
                Catatan Overthinking ({overthinkingEntries.length})
              </h3>

              {overthinkingEntries.length > 0 && (
                <button
                  onClick={() => exportAllEntriesToPDF(overthinkingEntries)}
                  className="bg-[#4B3621] text-[#FDF6E3] hover:bg-[#382818] text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all shadow-2xs"
                  title="Cetak/Cetak PDF Seluruh Catatan Jurnal"
                >
                  <Printer className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>PDF Arsip</span>
                </button>
              )}
            </div>

            {overthinkingEntries.length === 0 ? (
              <p className="text-xs text-[#7D5A50] font-cute text-center py-6">
                Belum ada jurnal overthinking tersimpan. Tulis pesan pertamamu di sebelah kiri 🌸
              </p>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {overthinkingEntries.map((e) => (
                  <div
                    key={e.id}
                    className="p-4 bg-white/80 rounded-2xl border border-[#E6D5B8] hover:border-[#D4A373] transition-all text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#4B3621] line-clamp-1">{e.title}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => exportSingleEntryToPDF(e)}
                          className="text-[#D4A373] hover:text-[#4B3621] p-1 rounded-lg hover:bg-[#F4EDE4]"
                          title="Cetak / Download PDF Kartu Jurnal Ini"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteEntry(e.id)}
                          className="text-[#C62828] hover:text-red-700 p-1 rounded-lg hover:bg-red-50"
                          title="Hapus Jurnal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[#7D5A50] font-cute line-clamp-2 leading-relaxed">
                      {e.content}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-[#7D5A50] pt-1 border-t border-[#E6D5B8]">
                      <span>{e.dateDisplay}</span>
                      <button
                        onClick={() => onOpenEntryDetail(e)}
                        className="text-[#4B3621] font-bold hover:underline"
                      >
                        Baca Lengkap
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
      )}

    </div>
  );
};
