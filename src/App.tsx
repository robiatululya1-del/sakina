import React, { useState, useEffect } from 'react';
import { HeaderNavbar } from './components/HeaderNavbar';
import { DashboardOverview } from './components/DashboardOverview';
import { AnxietyReliefJournal } from './components/AnxietyReliefJournal';
import { GratitudeAndMuhasabah } from './components/GratitudeAndMuhasabah';
import { BreathingDhikr } from './components/BreathingDhikr';
import { SpiritualToolkit } from './components/SpiritualToolkit';
import { AiCompanion } from './components/AiCompanion';
import { MoodHistoryChart } from './components/MoodHistoryChart';
import { AmbientSoundModal } from './components/AmbientSoundModal';
import { EntryDetailModal } from './components/EntryDetailModal';
import { PrivacySecurityModal } from './components/PrivacySecurityModal';
import { WelcomeCuteModal } from './components/WelcomeCuteModal';
import { QuranJar } from './components/QuranJar';
import { ConsistencyMedals } from './components/ConsistencyMedals';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { JournalEntry, MoodType, ThemeId } from './types';
import { 
  auth, 
  signInWithGoogle, 
  logoutUser, 
  onAuthStateChanged, 
  User, 
  db, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc 
} from './lib/firebase';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [todayMood, setTodayMood] = useState<MoodType | null>(null);
  const [streakDays, setStreakDays] = useState<number>(1);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('sakinaa_user_name') || '';
  });

  const handleUpdateUserName = (newName: string) => {
    setUserName(newName);
    localStorage.setItem('sakinaa_user_name', newName);
  };

  const effectiveUserName = userName.trim() || currentUser?.displayName?.split(' ')[0] || 'Sahabat';
  const [isNightMode, setIsNightMode] = useState<boolean>(() => {
    return localStorage.getItem('sakinaa_night_mode') === 'true';
  });
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    return (localStorage.getItem('sakinaa_app_theme') as ThemeId) || 'warm';
  });
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);

  // Toggle theme selector
  const handleSelectTheme = (themeId: ThemeId) => {
    setCurrentTheme(themeId);
    localStorage.setItem('sakinaa_app_theme', themeId);
    document.documentElement.setAttribute('data-theme', themeId);

    if (themeId === 'night') {
      setIsNightMode(true);
      localStorage.setItem('sakinaa_night_mode', 'true');
      document.documentElement.classList.add('dark');
    } else {
      setIsNightMode(false);
      localStorage.setItem('sakinaa_night_mode', 'false');
      document.documentElement.classList.remove('dark');
    }
  };

  // Toggle night mode in localStorage and document body
  const handleToggleNightMode = () => {
    setIsNightMode((prev) => {
      const next = !prev;
      localStorage.setItem('sakinaa_night_mode', String(next));
      if (next) {
        document.documentElement.classList.add('dark');
        setCurrentTheme('night');
        document.documentElement.setAttribute('data-theme', 'night');
      } else {
        document.documentElement.classList.remove('dark');
        setCurrentTheme('warm');
        document.documentElement.setAttribute('data-theme', 'warm');
      }
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'night' || isNightMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [currentTheme, isNightMode]);

  // Modals
  const [isAmbientModalOpen, setIsAmbientModalOpen] = useState<boolean>(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState<boolean>(false);
  const [selectedEntryDetail, setSelectedEntryDetail] = useState<JournalEntry | null>(null);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState<boolean>(false);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState<boolean>(() => {
    return sessionStorage.getItem('sakinaa_welcome_seen') !== 'true';
  });

  const handleCloseWelcomeModal = () => {
    sessionStorage.setItem('sakinaa_welcome_seen', 'true');
    setIsWelcomeModalOpen(false);
  };

  const handleClearLocalData = () => {
    localStorage.removeItem('sakinah_journal_entries');
    setEntries([]);
  };

  // Initial demo entries for a warm initial experience
  const initialDemoEntries: JournalEntry[] = [
    {
      id: 'demo-1',
      createdAt: new Date().toISOString(),
      dateDisplay: 'Hari Ini',
      category: 'overthinking',
      title: 'Peta Tawakkal: Ketakutan Masa Depan',
      content: 'Aku merasa cemas memikirkan hasil pekerjaan dan ujian minggu depan. Otakku terus membayangkan hal-hal buruk yang belum tentu terjadi.\n\n[Langkah Kecil]: Hari ini aku memilih untuk fokus mengerjakan 1 tugas saja, lalu minum teh hangat dan salat dua rakaat untuk menyerahkan sisanya kepada Allah.',
      mood: 'overthinking',
      overthinkingLevel: 4,
      uncontrollableThoughts: 'Respon orang lain, ketetapan rezeki bulan depan, opini negatif orang.',
      controllableActions: 'Belajar dengan tenang 30 menit, istirahat cukup, berdoa dengan khusyuk.',
      cuteSticker: '🕌🤍',
      tags: ['overthinking', 'tawakkal']
    },
    {
      id: 'demo-2',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      dateDisplay: 'Kemarin',
      category: 'syukur',
      title: 'Taman Syukur: Napas yang Lapang',
      content: '🌸 3 BERKAH SYUKUR HARI INI (ALHAMDULILLAH):\n1. Tidur yang cukup dan bangun dengan segar.\n2. Kejutan obrolan hangat dengan sahabat tersayang.\n3. Rezeki makanan lezat dan waktu untuk berzikir sejenak.',
      mood: 'bersyukur',
      overthinkingLevel: 1,
      cuteSticker: '🌱✨',
      tags: ['syukur', 'alhamdulillah']
    }
  ];

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user?.displayName && !localStorage.getItem('sakinaa_user_name')) {
        const firstName = user.displayName.split(' ')[0];
        setUserName(firstName);
        localStorage.setItem('sakinaa_user_name', firstName);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync entries from Firestore (when logged in) or LocalStorage (when guest)
  useEffect(() => {
    if (currentUser) {
      // Sync from Firestore
      const q = query(
        collection(db, 'journalEntries'), 
        where('userId', '==', currentUser.uid)
      );
      
      const unsubscribeFS = onSnapshot(q, (snapshot) => {
        const firestoreEntries: JournalEntry[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          firestoreEntries.push({
            id: docSnap.id,
            category: data.category || 'overthinking',
            title: data.title || '',
            content: data.content || '',
            mood: data.mood || 'tenang',
            overthinkingLevel: data.overthinkingLevel || 1,
            uncontrollableThoughts: data.uncontrollableThoughts,
            controllableActions: data.controllableActions,
            dateDisplay: data.dateDisplay || '',
            cuteSticker: data.cuteSticker,
            spiritualReflections: data.spiritualReflections,
            tags: data.tags || [],
            createdAt: data.createdAt || new Date().toISOString()
          });
        });

        // Sort latest first
        firestoreEntries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setEntries(firestoreEntries);
      }, (err) => {
        console.error('Firestore listener error:', err);
      });

      return () => unsubscribeFS();
    } else {
      // Guest mode - LocalStorage
      try {
        const saved = localStorage.getItem('sakinah_journal_entries');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEntries(parsed);
            return;
          }
        }
        setEntries(initialDemoEntries);
        localStorage.setItem('sakinah_journal_entries', JSON.stringify(initialDemoEntries));
      } catch (e) {
        setEntries(initialDemoEntries);
      }
    }
  }, [currentUser]);

  // Save entries (Firestore or LocalStorage)
  const handleSaveEntry = async (entryData: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const entryId = Date.now().toString();
    const createdAt = new Date().toISOString();

    const newEntry: JournalEntry = {
      ...entryData,
      id: entryId,
      createdAt,
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, 'journalEntries', entryId), {
          ...newEntry,
          userId: currentUser.uid
        });
      } catch (err) {
        console.error('Failed saving to Firestore:', err);
      }
    } else {
      const updated = [newEntry, ...entries];
      setEntries(updated);
      try {
        localStorage.setItem('sakinah_journal_entries', JSON.stringify(updated));
      } catch (e) {}
    }

    setTodayMood(entryData.mood);
  };

  // Delete Entry
  const handleDeleteEntry = async (id: string) => {
    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'journalEntries', id));
      } catch (err) {
        console.error('Failed deleting from Firestore:', err);
      }
    } else {
      const updated = entries.filter((e) => e.id !== id);
      setEntries(updated);
      try {
        localStorage.setItem('sakinah_journal_entries', JSON.stringify(updated));
      } catch (e) {}
    }
  };

  // Login handler
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (e) {
      console.error('Login error:', e);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  // Quick Mood Select on Dashboard
  const handleQuickMoodSelect = (mood: MoodType, overthinkingLevel: number) => {
    setTodayMood(mood);
    const today = new Date();
    const dateDisplay = today.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    handleSaveEntry({
      category: 'overthinking',
      title: `Check-in Emosi (${mood.toUpperCase()})`,
      content: `Aku mencatat perasaanku hari ini dalam kondisi ${mood} dengan tingkat overthinking ${overthinkingLevel}/5.`,
      mood,
      overthinkingLevel,
      dateDisplay,
      cuteSticker: '🧸🤎',
      tags: ['checkin', mood]
    });
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      isNightMode 
        ? 'bg-[#181410] text-[#EFE5DC] selection:bg-[#3E2B1E] selection:text-[#FDF6E3]' 
        : 'bg-[#FAF6F0] text-[#3E2723] selection:bg-[#D5B9B2]'
    }`}>
      
      {/* Header Navigation */}
      <HeaderNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        journalCount={entries.length}
        streakDays={streakDays}
        isAmbientPlaying={isAmbientPlaying}
        onToggleAmbientModal={() => setIsAmbientModalOpen(true)}
        user={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onOpenSecurityModal={() => setIsSecurityModalOpen(true)}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        onOpenWelcomeModal={() => setIsWelcomeModalOpen(true)}
        onOpenThemeModal={() => setIsThemeModalOpen(true)}
        userName={effectiveUserName}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            onNavigate={setActiveTab}
            entries={entries}
            onOpenEntryDetail={setSelectedEntryDetail}
            todayMood={todayMood}
            onQuickMoodSelect={handleQuickMoodSelect}
            onSaveEntry={handleSaveEntry}
            userName={effectiveUserName}
          />
        )}

        {activeTab === 'journal-anxiety' && (
          <AnxietyReliefJournal
            onSaveEntry={handleSaveEntry}
            entries={entries}
            onDeleteEntry={handleDeleteEntry}
            onOpenEntryDetail={setSelectedEntryDetail}
            userName={effectiveUserName}
          />
        )}

        {activeTab === 'journal-gratitude' && (
          <GratitudeAndMuhasabah
            onSaveEntry={handleSaveEntry}
            entries={entries}
            onDeleteEntry={handleDeleteEntry}
            onOpenEntryDetail={setSelectedEntryDetail}
            userName={effectiveUserName}
          />
        )}

        {activeTab === 'breathing' && (
          <BreathingDhikr />
        )}

        {activeTab === 'spiritual' && (
          <SpiritualToolkit />
        )}

        {activeTab === 'ai-companion' && (
          <AiCompanion currentMood={todayMood} userName={effectiveUserName} />
        )}

        {activeTab === 'quran-jar' && (
          <QuranJar />
        )}

        {activeTab === 'medals' && (
          <ConsistencyMedals 
            entries={entries} 
            onNavigateJournal={() => setActiveTab('journal-anxiety')} 
          />
        )}

        {activeTab === 'history' && (
          <MoodHistoryChart
            entries={entries}
            onDeleteEntry={handleDeleteEntry}
            onOpenEntryDetail={setSelectedEntryDetail}
            streakDays={streakDays}
          />
        )}
      </main>

      {/* Footer */}
      <footer className={`border-t py-6 text-center text-xs font-cute space-y-1 transition-colors duration-300 ${
        isNightMode
          ? 'bg-[#14100D] border-[#382B21] text-[#A89484]'
          : 'bg-[#F5EBE0] border-[#E3D5CA] text-[#8D6E63]'
      }`}>
        <p className={`font-bold flex items-center justify-center gap-1.5 ${
          isNightMode ? 'text-[#D4A373]' : 'text-[#5D4037]'
        }`}>
          <span>Sakinaa Space 🌸 — Ruang Hangat Penenang Overthinking & Anxiety</span>
        </p>
        <p>
          "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram" (QS. Ar-Ra'd: 28) 🤍✨
        </p>
      </footer>

      {/* Ambient Sound Control Popover Modal */}
      <AmbientSoundModal
        isOpen={isAmbientModalOpen}
        onClose={() => setIsAmbientModalOpen(false)}
        isAmbientPlaying={isAmbientPlaying}
        setIsAmbientPlaying={setIsAmbientPlaying}
      />

      {/* Journal Entry Detail Modal */}
      <EntryDetailModal
        entry={selectedEntryDetail}
        onClose={() => setSelectedEntryDetail(null)}
        onDelete={handleDeleteEntry}
      />

      {/* Privacy & Security Status Modal */}
      <PrivacySecurityModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
        user={currentUser}
        entriesCount={entries.length}
        entries={entries}
        onClearLocalData={handleClearLocalData}
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
        userName={userName}
        onUpdateUserName={handleUpdateUserName}
      />

      {/* Theme Color Selector Modal */}
      <ThemeSelectorModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
      />

      {/* Cute Welcome Greeting Modal */}
      <WelcomeCuteModal
        isOpen={isWelcomeModalOpen}
        onClose={handleCloseWelcomeModal}
        user={currentUser}
        onLogin={handleLogin}
        userName={userName}
        onUpdateUserName={handleUpdateUserName}
      />

    </div>
  );
}
