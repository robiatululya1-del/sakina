import React from 'react';
import { X, Calendar, Tag, Trash2, Heart, ShieldCheck, Printer, Download } from 'lucide-react';
import { JournalEntry } from '../types';
import { MOOD_OPTIONS } from '../data/islamicQuotes';
import { exportSingleEntryToPDF } from '../utils/exportPdfCard';

interface EntryDetailModalProps {
  entry: JournalEntry | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export const EntryDetailModal: React.FC<EntryDetailModalProps> = ({
  entry,
  onClose,
  onDelete,
}) => {
  if (!entry) return null;

  const moodObj = MOOD_OPTIONS.find(m => m.id === entry.mood);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDF6E3] rounded-[32px] border border-[#E6D5B8] shadow-2xl w-full max-w-xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-[#E6D5B8]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#7D5A50] font-semibold mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>{entry.dateDisplay}</span>
              {moodObj && (
                <span className="ml-2 px-2.5 py-0.5 rounded-full bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8]">
                  {moodObj.emoji} {moodObj.label}
                </span>
              )}
            </div>
            <h3 className="font-serif-title font-bold text-xl text-[#4B3621]">
              {entry.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#F4EDE4] text-[#7D5A50]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-4">
          
          {entry.uncontrollableThoughts && (
            <div className="p-4 rounded-2xl bg-[#4B3621] text-[#FDF6E3] border border-[#D4A373]/40 text-xs space-y-1">
              <span className="font-bold text-[#D4A373]">☁️ Di Luar Kendaliku (Pasrahkan / Tawakkal):</span>
              <p className="whitespace-pre-line leading-relaxed text-[#FDF6E3]/90">{entry.uncontrollableThoughts}</p>
            </div>
          )}

          {entry.controllableActions && (
            <div className="p-4 rounded-2xl bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8] text-xs space-y-1">
              <span className="font-bold text-[#4B3621]">🌱 Dalam Kendaliku (Fokus Usaha & Doa):</span>
              <p className="whitespace-pre-line leading-relaxed text-[#7D5A50]">{entry.controllableActions}</p>
            </div>
          )}

          <div className="p-5 bg-white/80 rounded-2xl border border-[#E6D5B8] text-xs sm:text-sm text-[#4B3621] font-cute leading-relaxed whitespace-pre-line">
            {entry.content}
          </div>

          <div className="bg-[#4B3621] p-4 rounded-2xl border border-[#D4A373] text-xs text-[#FDF6E3] flex items-center justify-between">
            <span className="font-bold flex items-center gap-1.5 text-[#D4A373]">
              <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
              Tingkat Overthinking: Level {entry.overthinkingLevel || 1}/5
            </span>
            <span className="text-xl">{entry.cuteSticker || '🌸'}</span>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#E6D5B8] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onDelete(entry.id);
              onClose();
            }}
            className="text-xs text-[#C62828] font-bold hover:underline flex items-center gap-1 p-2 hover:bg-red-50 rounded-xl"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Jurnal</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => exportSingleEntryToPDF(entry)}
              className="bg-[#4B3621] text-[#FDF6E3] hover:bg-[#382818] text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-1.5 transition-all shadow-xs"
              title="Cetak atau Simpan sebagai PDF / Kartu Reframing"
            >
              <Printer className="w-4 h-4 text-[#D4A373]" />
              <span>Cetak / PDF Kartu Reframing 🖨️</span>
            </button>

            <button
              onClick={onClose}
              className="bg-[#D4A373] text-[#4B3621] text-xs font-bold px-4 py-2.5 rounded-2xl hover:bg-[#c39262]"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
