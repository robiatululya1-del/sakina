import React from 'react';
import { 
  BookOpen, 
  HeartHandshake, 
  Wind, 
  Sparkles, 
  Bot, 
  Volume2, 
  VolumeX, 
  BarChart3, 
  Compass,
  Calendar,
  Flame,
  LogIn,
  LogOut,
  User as UserIcon,
  ShieldCheck,
  Moon,
  Sun,
  Trophy,
  Palette
} from 'lucide-react';
import { SakinaaLogo } from './SakinaaLogo';
import { User } from '../lib/firebase';

interface HeaderNavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  journalCount: number;
  streakDays: number;
  isAmbientPlaying: boolean;
  onToggleAmbientModal: () => void;
  user?: User | null;
  onLogin?: () => void;
  onLogout?: () => void;
  onOpenSecurityModal?: () => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  onOpenWelcomeModal?: () => void;
  onOpenThemeModal?: () => void;
  userName?: string;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  activeTab,
  setActiveTab,
  journalCount,
  streakDays,
  isAmbientPlaying,
  onToggleAmbientModal,
  user,
  onLogin,
  onLogout,
  onOpenSecurityModal,
  isNightMode = false,
  onToggleNightMode,
  onOpenWelcomeModal,
  onOpenThemeModal,
  userName,
}) => {
  // Format current date in Indonesian & Hijri simulation
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const dateString = today.toLocaleDateString('id-ID', options);

  const navItems = [
    { id: 'dashboard', label: 'Beranda', icon: Compass },
    { id: 'journal-anxiety', label: 'Jurnal Overthinking', icon: BookOpen },
    { id: 'journal-gratitude', label: 'Taman Syukur', icon: HeartHandshake },
    { id: 'breathing', label: 'Napas & Zikr', icon: Wind },
    { id: 'spiritual', label: 'Doa & Ayat', icon: Sparkles },
    { id: 'ai-companion', label: 'Sahabat Sakinah AI', icon: Bot, badge: 'Empati' },
    { id: 'quran-jar', label: 'Al-Qur\'an Jar', icon: Sparkles, badge: '🫙' },
    { id: 'medals', label: 'Medal Istiqomah', icon: Trophy, badge: '🏅' },
    { id: 'history', label: 'Riwayat & Graf', icon: BarChart3 },
  ];

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 shadow-xs ${
      isNightMode 
        ? 'bg-[#191410]/90 border-[#382B21] text-[#FDF6E3]' 
        : 'bg-[#FDF6E3]/90 border-[#E6D5B8] text-[#4B3621]'
    }`}>
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Aesthetic Tagline */}
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="cursor-pointer"
          >
            <SakinaaLogo size="md" showText={true} />
          </div>

          {/* Center / Right Metadata & Quick Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Theme Palette Selector Button */}
            {onOpenThemeModal && (
              <button
                onClick={onOpenThemeModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-[#D4A373] bg-[#FFF9F0] dark:bg-[#2C221A] text-[#4B3621] dark:text-[#FDF6E3] hover:bg-[#F4EDE4] dark:hover:bg-[#3D2E23] transition-all duration-200 active:scale-95 shadow-2xs"
                title="Pilih Tema Warna Aplikasi 🎨"
              >
                <Palette className="w-4 h-4 text-[#D4A373]" />
                <span className="hidden sm:inline">Tema 🎨</span>
              </button>
            )}

            {/* Night Mode Toggle Button */}
            {onToggleNightMode && (
              <button
                onClick={onToggleNightMode}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 active:scale-95 shadow-2xs ${
                  isNightMode
                    ? 'bg-[#2C221A] border-[#D4A373] text-[#FDF6E3] hover:bg-[#3D2E23]'
                    : 'bg-[#F4EDE4] border-[#E6D5B8] text-[#4B3621] hover:bg-[#E6D5B8]'
                }`}
                title={isNightMode ? 'Kembali ke Mode Siang ☀️' : 'Aktifkan Mode Malam Jurnal 🌙'}
              >
                {isNightMode ? (
                  <>
                    <Sun className="w-4 h-4 text-[#F3C68F]" />
                    <span className="hidden sm:inline">Mode Siang ☀️</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#4B3621]" />
                    <span className="hidden sm:inline">Mode Malam 🌙</span>
                  </>
                )}
              </button>
            )}

            {/* Date Display */}
            <div className="hidden lg:flex items-center gap-2 bg-[#F4EDE4] px-3.5 py-1.5 rounded-full border border-[#E6D5B8] text-xs text-[#7D5A50]">
              <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>{dateString}</span>
            </div>

            {/* Streak Badge */}
            <div className="flex items-center gap-1.5 bg-[#F4EDE4] border border-[#D4A373] text-[#4B3621] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-2xs">
              <Flame className="w-4 h-4 text-[#D4A373] fill-[#D4A373]" />
              <span>{streakDays} Hari Rutin</span>
            </div>

            {/* Sound Ambient Button */}
            <button
              onClick={onToggleAmbientModal}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                isAmbientPlaying
                  ? 'bg-[#4B3621] border-[#4B3621] text-[#FDF6E3] shadow-xs animate-pulse'
                  : 'bg-[#F4EDE4] border-[#E6D5B8] text-[#4B3621] hover:bg-[#E6D5B8]'
              }`}
              title="Suara Penenang Ambiance (Hujan, Gelombang, Pad)"
            >
              {isAmbientPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#D4A373]" />
                  <span className="hidden sm:inline">Suara Aktif</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-[#7D5A50]" />
                  <span className="hidden sm:inline">Suara Calm</span>
                </>
              )}
            </button>

            {/* Welcome Cute Popup Button */}
            {onOpenWelcomeModal && (
              <button
                onClick={onOpenWelcomeModal}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#FFF9F0] dark:bg-[#2C2118] text-[#D4A373] border border-[#D4A373]/60 hover:bg-[#F4EDE4] dark:hover:bg-[#3D2E23] transition-all active:scale-95 shadow-2xs"
                title="Panduan Sambutan Sakinaa Space ✨"
              >
                <span>🌸</span>
                <span className="hidden xl:inline">Panduan</span>
              </button>
            )}

            {/* Privacy & Security Modal Button */}
            {onOpenSecurityModal && (
              <button
                onClick={onOpenSecurityModal}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] hover:bg-[#C8E6C9] transition-all active:scale-95 shadow-2xs"
                title="Status Keamanan Data & Privasi (Zero-Leak)"
              >
                <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                <span className="hidden md:inline">Data Aman</span>
              </button>
            )}

            {/* Google Authentication / User Profile */}
            {user ? (
              <div 
                onClick={onOpenSecurityModal}
                className="flex items-center gap-2 bg-[#F4EDE4] dark:bg-[#2C2118] pl-1.5 pr-3 py-1 rounded-full border border-[#D4A373] cursor-pointer hover:bg-[#E8D8C8] dark:hover:bg-[#3D2E23] transition-colors"
                title="Klik untuk ubah nama panggilan atau pengaturan"
              >
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName || 'Profile'} 
                    className="w-6 h-6 rounded-full object-cover border border-[#D4A373]" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#4B3621] text-[#FDF6E3] flex items-center justify-center text-[10px] font-bold">
                    {(userName || user.displayName || 'S').charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-bold text-[#4B3621] dark:text-[#FDF6E3] max-w-[100px] truncate hidden sm:inline">
                  {userName || user.displayName?.split(' ')[0] || 'Sahabat'}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onLogout) onLogout();
                  }}
                  className="text-[#7D5A50] dark:text-[#C9B39B] hover:text-[#E57373] p-1 rounded-full transition-colors"
                  title="Keluar dari akun"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                {userName && (
                  <button
                    onClick={onOpenSecurityModal}
                    className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#F4EDE4] dark:bg-[#2C2118] text-[#4B3621] dark:text-[#FDF6E3] border border-[#D4A373]"
                    title="Ubah nama panggilanmu"
                  >
                    <span>🌸 {userName}</span>
                  </button>
                )}
                <button
                  onClick={onLogin}
                  className="flex items-center gap-1.5 bg-[#D4A373] hover:bg-[#c39262] text-[#4B3621] font-bold px-3.5 py-1.5 rounded-full text-xs shadow-xs transition-all active:scale-95"
                  title="Masuk dengan Google untuk Simpan Jurnal di Cloud"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Masuk Google</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className={`border-t overflow-x-auto no-scrollbar transition-colors duration-300 ${
        isNightMode ? 'bg-[#221B15]/80 border-[#382B21]' : 'bg-[#F4EDE4]/60 border-[#E6D5B8]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 sm:space-x-2 py-2 min-w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? isNightMode 
                        ? 'bg-[#D4A373] text-[#2C1A14] font-bold shadow-md scale-[1.02]' 
                        : 'bg-[#4B3621] text-[#FDF6E3] shadow-md scale-[1.02]'
                      : isNightMode
                        ? 'text-[#C9B39B] hover:bg-[#34281F] hover:text-[#FDF6E3]'
                        : 'text-[#7D5A50] hover:bg-[#E6D5B8]/60 hover:text-[#4B3621]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${
                    isActive 
                      ? isNightMode ? 'text-[#2C1A14]' : 'text-[#D4A373]' 
                      : isNightMode ? 'text-[#A8927C]' : 'text-[#7D5A50]'
                  }`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] px-2 py-0.2 rounded-full ${
                      isActive ? 'bg-[#4B3621] text-[#FDF6E3] font-bold' : 'bg-[#3A2D23] text-[#D4A373]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
