import React from 'react';
import { Sparkles, Heart, ShieldCheck, HeartHandshake, X, Compass, Feather, LogIn } from 'lucide-react';
import { User } from '../lib/firebase';

interface WelcomeCuteModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogin: () => void;
  userName?: string;
  onUpdateUserName?: (name: string) => void;
}

export const WelcomeCuteModal: React.FC<WelcomeCuteModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  userName = '',
  onUpdateUserName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-[#FAF6F0] dark:bg-[#1E1813] text-[#4B3621] dark:text-[#EFE5DC] rounded-3xl shadow-2xl border border-[#D4A373]/40 p-6 sm:p-8 overflow-hidden text-center transition-colors duration-300">
        
        {/* Decorative Glow & Cute Background Elements */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#D4A373]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#E8D8C8]/20 dark:bg-[#3D2E23]/30 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#7D5A50] dark:text-[#C9B39B] hover:text-[#4B3621] dark:hover:text-[#FDF6E3] hover:bg-[#E6D5B8]/40 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cute Mascot / Badge Header */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-[#FFF9F0] dark:bg-[#2C2118] border-2 border-[#D4A373] shadow-md mb-3 text-3xl animate-bounce-gentle">
          🌸
        </div>

        {/* Title */}
        <h3 className="font-serif-title font-bold text-2xl text-[#4B3621] dark:text-[#FDF6E3] mb-1">
          Assalamualaikum, {userName || 'Sahabat'}! ✨
        </h3>
        <p className="text-xs sm:text-sm text-[#7D5A50] dark:text-[#C9B39B] font-cute mb-4">
          Selamat datang di <span className="font-bold text-[#D4A373]">Sakinaa Space</span> — Tempat hangat untuk merapikan pikiran, meredakan overthinking, & menenangkan jiwa. 🌿
        </p>

        {/* Nickname / Call Name Input */}
        {onUpdateUserName && (
          <div className="mb-4 text-left p-3 bg-white/80 dark:bg-[#281F18] rounded-2xl border border-[#D4A373]/50 shadow-2xs space-y-1.5">
            <label className="text-[11px] font-bold text-[#4B3621] dark:text-[#FDF6E3] flex items-center justify-between">
              <span>🌸 Panggilan Hangat Kamu:</span>
              <span className="text-[10px] text-[#D4A373] font-normal">Misal: Zea</span>
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => onUpdateUserName(e.target.value)}
              placeholder="Masukkan namamu (contoh: Zea)..."
              className="w-full px-3 py-2 rounded-xl border border-[#E6D5B8] dark:border-[#382B21] bg-white dark:bg-[#1E1813] text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            />
          </div>
        )}

        {/* 3 Cute Feature Highlights */}
        <div className="space-y-3 mb-6 text-left">
          
          <div className="flex items-start gap-3 p-3 bg-white/80 dark:bg-[#281F18] rounded-2xl border border-[#E6D5B8] dark:border-[#382B21] shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2C21] flex items-center justify-center text-[#D4A373] shrink-0 font-bold">
              📝
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">Jurnal Reframing Overthinking</h4>
              <p className="text-[11px] text-[#7D5A50] dark:text-[#A89484] leading-relaxed">
                Pisahkan mana hal yang tidak bisa dipikirkan berlarut-larut & tindakan nyata yang bisa kamu lakukan.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/80 dark:bg-[#281F18] rounded-2xl border border-[#E6D5B8] dark:border-[#382B21] shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2C21] flex items-center justify-center text-[#D4A373] shrink-0 font-bold">
              🤲
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">Affirmasi Islami & Suara Alam</h4>
              <p className="text-[11px] text-[#7D5A50] dark:text-[#A89484] leading-relaxed">
                Resapi ayat & doa penenang dilengkapi musik alami untuk menemani waktu journaling-mu.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/80 dark:bg-[#281F18] rounded-2xl border border-[#E6D5B8] dark:border-[#382B21] shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-[#F4EDE4] dark:bg-[#3A2C21] flex items-center justify-center text-[#D4A373] shrink-0 font-bold">
              🔒
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3]">Privasi 100% Terjaga Aman</h4>
              <p className="text-[11px] text-[#7D5A50] dark:text-[#A89484] leading-relaxed">
                Data disimpan aman secara privat di akun Google milikmu atau tersimpan di memori lokal.
              </p>
            </div>
          </div>

        </div>

        {/* Status User / Login Prompt */}
        {!user && (
          <div className="mb-4 p-2.5 bg-[#FFF9F0] dark:bg-[#2A2019] rounded-2xl border border-[#E6D5B8] dark:border-[#3D2E23] flex items-center justify-between text-xs">
            <span className="text-[#7D5A50] dark:text-[#C9B39B] font-cute text-[11px]">Ingin simpan jurnal di Cloud?</span>
            <button
              onClick={() => {
                onLogin();
                onClose();
              }}
              className="flex items-center gap-1 text-[#4B3621] dark:text-[#FDF6E3] font-bold bg-[#D4A373] hover:bg-[#c39262] px-3 py-1 rounded-full text-[11px] transition-colors shadow-2xs"
            >
              <LogIn className="w-3 h-3" />
              <span>Login Google</span>
            </button>
          </div>
        )}

        {/* Primary Action Button */}
        <button
          onClick={onClose}
          className="w-full bg-[#4B3621] hover:bg-[#382818] dark:bg-[#D4A373] dark:hover:bg-[#c39262] text-[#FDF6E3] dark:text-[#2C1A14] font-bold py-3 px-6 rounded-2xl text-sm transition-all duration-200 shadow-md active:scale-95 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#D4A373] dark:text-[#2C1A14]" />
          <span>Mulai Menulis & Tenangkan Hati 💖</span>
        </button>

      </div>
    </div>
  );
};
