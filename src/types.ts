export type MoodType = 'tenang' | 'cemas' | 'overthinking' | 'sedih' | 'bersyukur' | 'lelah';

export type ThemeId = 'warm' | 'sage' | 'lavender' | 'ocean' | 'night';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  tagline: string;
  emoji: string;
  previewBg: string;
  previewPrimary: string;
  previewAccent: string;
  description: string;
}

export interface MoodOption {
  id: MoodType;
  label: string;
  emoji: string;
  color: string;
  bgClass: string;
  description: string;
}

export type JournalCategory = 'overthinking' | 'syukur' | 'muhasabah' | 'bebas';

export interface JournalEntry {
  id: string;
  createdAt: string; // ISO string
  dateDisplay: string;
  category: JournalCategory;
  title: string;
  content: string;
  mood: MoodType;
  overthinkingLevel: number; // 1 - 5
  // Tawakkal Map specific
  uncontrollableThoughts?: string;
  controllableActions?: string;
  spiritualReflections?: string;
  tags?: string[];
  cuteSticker?: string;
}

export interface IslamicQuote {
  id: string;
  surahOrSource: string;
  arabicText: string;
  transliteration: string;
  translationId: string;
  mentalHealthContext: string;
  category: 'anxiety' | 'overthinking' | 'hope' | 'peace' | 'patience';
  recommendedDua?: string;
}

export interface DhikrOption {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  meaningForAnxiety: string;
  targetCount: number;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
