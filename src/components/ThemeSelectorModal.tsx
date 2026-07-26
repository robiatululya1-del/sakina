import React from 'react';
import { Palette, Check, Sparkles, X, Sun, Moon } from 'lucide-react';
import { ThemeId, ThemeOption } from '../types';
import { THEMES } from '../data/themes';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onSelectTheme,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#FAF6F0] dark:bg-[#1E1813] text-[#4B3621] dark:text-[#FDF6E3] rounded-[32px] shadow-2xl border border-[#D4A373]/50 p-6 sm:p-8 overflow-hidden space-y-6">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4A373]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#7D5A50] dark:text-[#C9B39B] hover:text-[#4B3621] dark:hover:text-[#FDF6E3] hover:bg-[#E6D5B8]/40 dark:hover:bg-[#382B21] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#4B3621] text-[#D4A373] flex items-center justify-center shadow-md border border-[#D4A373]/40">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif-title font-bold text-xl text-[#4B3621] dark:text-[#FDF6E3]">
              Tema Warna & Suasana 🎨
            </h3>
            <p className="text-xs text-[#7D5A50] dark:text-[#C9B39B] font-cute">
              Sesuaikan warna tampilan aplikasi sesuai suasana hatimu hari ini
            </p>
          </div>
        </div>

        {/* Theme Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {THEMES.map((t) => {
            const isSelected = currentTheme === t.id;

            return (
              <div
                key={t.id}
                onClick={() => {
                  onSelectTheme(t.id);
                }}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between space-y-2 group ${
                  isSelected
                    ? 'border-[#4B3621] dark:border-[#D4A373] bg-white dark:bg-[#251D16] shadow-md scale-[1.02]'
                    : 'border-[#E6D5B8] dark:border-[#382B21] bg-white/70 dark:bg-[#1A1410] hover:border-[#D4A373]'
                }`}
              >
                {/* Theme Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{t.emoji}</span>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-[#4B3621] dark:text-[#FDF6E3]">
                        {t.name}
                      </h4>
                      <p className="text-[10px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
                        {t.tagline}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-[#4B3621] text-[#D4A373] flex items-center justify-center shrink-0 shadow-2xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                {/* Color Swatch Preview Bar */}
                <div className="flex items-center gap-1.5 pt-1">
                  <div
                    className="h-3 flex-1 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: t.previewBg }}
                    title="Background Utama"
                  />
                  <div
                    className="h-3 flex-1 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: t.previewPrimary }}
                    title="Warna Teks / Tombol Utama"
                  />
                  <div
                    className="h-3 flex-1 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: t.previewAccent }}
                    title="Aksen & Lencana"
                  />
                </div>

                <p className="text-[10px] text-[#7D5A50]/90 dark:text-[#C9B39B]/90 font-cute line-clamp-2">
                  {t.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-[#E6D5B8] dark:border-[#382B21] flex justify-between items-center text-xs">
          <span className="text-[#7D5A50] dark:text-[#C9B39B] font-cute flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            Tersimpan secara otomatis di browser
          </span>
          <button
            onClick={onClose}
            className="bg-[#4B3621] dark:bg-[#D4A373] text-[#FDF6E3] dark:text-[#2C1A14] font-bold px-5 py-2 rounded-xl text-xs hover:bg-[#382818] transition-all"
          >
            Selesai
          </button>
        </div>

      </div>
    </div>
  );
};
