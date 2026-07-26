import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  CheckCircle2, 
  X, 
  Database, 
  UserCheck, 
  Download, 
  Trash2, 
  Info,
  Sparkles,
  RefreshCw,
  Palette,
  Check
} from 'lucide-react';
import { User } from '../lib/firebase';
import { JournalEntry, ThemeId } from '../types';
import { THEMES } from '../data/themes';

interface PrivacySecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  entriesCount: number;
  entries: JournalEntry[];
  onClearLocalData: () => void;
  currentTheme?: ThemeId;
  onSelectTheme?: (themeId: ThemeId) => void;
  userName?: string;
  onUpdateUserName?: (name: string) => void;
}

export const PrivacySecurityModal: React.FC<PrivacySecurityModalProps> = ({
  isOpen,
  onClose,
  user,
  entriesCount,
  entries,
  onClearLocalData,
  currentTheme = 'warm',
  onSelectTheme,
  userName = '',
  onUpdateUserName,
}) => {
  const [isExported, setIsExported] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [savedNameSuccess, setSavedNameSuccess] = useState(false);

  if (!isOpen) return null;

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(entries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sakinaa_space_journal_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setIsExported(true);
    setTimeout(() => setIsExported(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#FAF6F0] text-[#4B3621] rounded-3xl shadow-2xl border border-[#D4A373]/50 p-6 sm:p-8 overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4A373]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#7D5A50] hover:text-[#4B3621] hover:bg-[#E6D5B8]/40 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#4B3621] text-[#D4A373] flex items-center justify-center shadow-md border border-[#D4A373]/40">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif-title font-bold text-xl text-[#4B3621]">
              Privasi & Keamanan Data
            </h3>
            <p className="text-xs text-[#7D5A50] font-cute">
              Zero-Leak Protection & Isosiasi Data Pengguna
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="bg-[#E8F5E9] border border-[#A5D6A7] text-[#2E7D32] p-3.5 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-semibold mb-5">
          <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
          <div>
            <p className="font-bold">Keamanan Privat Aktif ✨</p>
            <p className="text-xs text-[#388E3C] font-normal">
              {user 
                ? `Terhubung dengan Google Auth UID (${user.email}). Hanya akunmu yang berhak membaca jurnal.`
                : 'Mode Pengunjung / Lokal: Data tersimpan di memori browsermu sendiri & tidak disebar.'}
            </p>
          </div>
        </div>

        {/* User Call Name / Nickname Section */}
        {onUpdateUserName && (
          <div className="mb-5 space-y-2 bg-white/70 dark:bg-[#251D16] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21]">
            <div className="flex items-center justify-between">
              <label className="font-bold text-xs sm:text-sm text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>Nama Panggilan Kamu (contoh: Zea) 🌸</span>
              </label>
              <span className="text-[10px] text-[#D4A373] font-bold">Personalisasi Jurnal</span>
            </div>
            <p className="text-[11px] text-[#7D5A50] dark:text-[#C9B39B] font-cute">
              Aplikasi & Sahabat Sakinah AI akan menyapa dan mengajakmu refleksi langsung dengan nama pilihanmu ini.
            </p>
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={tempName}
                onChange={(e) => {
                  setTempName(e.target.value);
                  setSavedNameSuccess(false);
                }}
                placeholder="Masukkan namamu (misal: Zea)..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#E6D5B8] dark:border-[#382B21] bg-white dark:bg-[#1E1813] text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
              <button
                type="button"
                onClick={() => {
                  onUpdateUserName(tempName);
                  setSavedNameSuccess(true);
                  setTimeout(() => setSavedNameSuccess(false), 2500);
                }}
                className="bg-[#4B3621] dark:bg-[#D4A373] hover:bg-[#382818] text-[#FDF6E3] dark:text-[#2C1A14] font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-2xs shrink-0"
              >
                {savedNameSuccess ? 'Tersimpan ✓' : 'Simpan Nama'}
              </button>
            </div>
          </div>
        )}

        {/* Theme Options Section */}
        {onSelectTheme && (
          <div className="mb-6 space-y-2.5 bg-white/70 dark:bg-[#251D16] p-4 rounded-2xl border border-[#E6D5B8] dark:border-[#382B21]">
            <div className="flex items-center justify-between">
              <label className="font-bold text-xs sm:text-sm text-[#4B3621] dark:text-[#FDF6E3] flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#D4A373]" />
                <span>Pilih Tema Warna Aplikasi 🎨</span>
              </label>
              <span className="text-[10px] text-[#D4A373] font-bold">Kustomisasi Tampilan</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {THEMES.map((t) => {
                const isSelected = currentTheme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTheme(t.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all relative flex flex-col justify-between space-y-1 ${
                      isSelected
                        ? 'border-[#4B3621] dark:border-[#D4A373] bg-[#FFF9F0] dark:bg-[#34271E] shadow-2xs font-bold'
                        : 'border-[#E6D5B8] dark:border-[#382B21] bg-white/60 dark:bg-[#1E1813] hover:border-[#D4A373]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-base">{t.emoji}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#4B3621] dark:text-[#D4A373] stroke-[3]" />}
                    </div>
                    <span className="text-[11px] text-[#4B3621] dark:text-[#FDF6E3] line-clamp-1 font-semibold">
                      {t.name.split(' ')[0]} {t.name.split(' ')[1]}
                    </span>
                    <div className="flex gap-1 w-full pt-0.5">
                      <div className="h-2 flex-1 rounded-full border border-black/10" style={{ backgroundColor: t.previewBg }} />
                      <div className="h-2 flex-1 rounded-full border border-black/10" style={{ backgroundColor: t.previewPrimary }} />
                      <div className="h-2 flex-1 rounded-full border border-black/10" style={{ backgroundColor: t.previewAccent }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Security Pillars List */}
        <div className="space-y-3 mb-6 text-xs sm:text-sm">
          <div className="flex items-start gap-3 p-3 bg-white/80 rounded-2xl border border-[#E6D5B8]">
            <Lock className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#4B3621]">Sistem Isolasi UID Firestore:</span>
              <p className="text-[#6B4E3D] text-xs">
                Aturan keamanan (Firestore Security Rules) memblokir akses siapapun yang bukan pemilik data. Pengguna lain tidak bisa membaca atau mengedit jurnalmu.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/80 rounded-2xl border border-[#E6D5B8]">
            <Key className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#4B3621]">Otentikasi Aman Google Auth:</span>
              <p className="text-[#6B4E3D] text-xs">
                Login diproses langsung lewat server resmi Google OAuth 2.0 tanpa menyimpan password di aplikasi.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white/80 rounded-2xl border border-[#E6D5B8]">
            <Database className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#4B3621]">Kontrol Penuh Pengguna:</span>
              <p className="text-[#6B4E3D] text-xs">
                Kamu berhak mengunduh cadangan jurnalmu kapan saja atau menghapus seluruh catatan lokal sesukamu.
              </p>
            </div>
          </div>
        </div>

        {/* Actions section */}
        <div className="pt-2 border-t border-[#E6D5B8] flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <button
            onClick={handleExportData}
            className="w-full sm:w-auto bg-[#D4A373] hover:bg-[#c39262] text-[#4B3621] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>{isExported ? 'Tercadangkan! 📥' : `Unduh Backup (${entriesCount} Catatan)`}</span>
          </button>

          <button
            onClick={() => setShowClearConfirm(!showClearConfirm)}
            className="w-full sm:w-auto bg-[#FFEBEE] hover:bg-[#FFCDD2] text-[#C62828] font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all border border-[#EF9A9A]"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Data Lokal</span>
          </button>

        </div>

        {/* Confirm Clear Local Data */}
        {showClearConfirm && (
          <div className="mt-4 p-4 bg-[#FFEBEE] border border-[#EF9A9A] rounded-2xl text-xs space-y-2 animate-fade-in">
            <p className="font-bold text-[#C62828]">Yakin ingin menghapus seluruh data di browser ini?</p>
            <p className="text-[#B71C1C]">Tindakan ini akan mengosongkan jurnal di penyimpanan lokal hp/laptop ini.</p>
            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1 bg-white text-[#4B3621] rounded-lg font-medium"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  onClearLocalData();
                  setShowClearConfirm(false);
                  onClose();
                }}
                className="px-3 py-1 bg-[#C62828] text-white rounded-lg font-bold"
              >
                Ya, Hapus Sekarang
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
