import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  RefreshCw, 
  Smile, 
  ShieldCheck, 
  Heart,
  MessageSquare,
  HelpCircle
} from 'lucide-react';
import { AiChatMessage, MoodType } from '../types';

interface AiCompanionProps {
  currentMood: MoodType | null;
  userName?: string;
}

export const AiCompanion: React.FC<AiCompanionProps> = ({ currentMood, userName = 'Sahabat' }) => {
  const [messages, setMessages] = useState<AiChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Assalamu’alaikum Wr. Wb. ${userName}... 🌸✨\n\nSelamat datang di Sakinaa Space! Aku Sahabat Sakinaa AI, teman curhat hangatmu. Tempat paling aman buat ${userName} tumpahin semua overthinking dan rasa cemas tanpa takut dihakimi.\n\nKalau pikiran ${userName} lagi berisik banget atau dadamu terasa agak sesak hari ini, ceritakan aja yaa. Kita rebahan pikiran bareng-bareng ditemani doa dan kelembutan Allah SWT 🧸🍵🤍`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Update initial welcome message if userName changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            ...prev[0],
            text: `Assalamu’alaikum Wr. Wb. ${userName}... 🌸✨\n\nSelamat datang di Sakinaa Space! Aku Sahabat Sakinaa AI, teman curhat hangatmu. Tempat paling aman buat ${userName} tumpahin semua overthinking dan rasa cemas tanpa takut dihakimi.\n\nKalau pikiran ${userName} lagi berisik banget atau dadamu terasa agak sesak hari ini, ceritakan aja yaa. Kita rebahan pikiran bareng-bareng ditemani doa dan kelembutan Allah SWT 🧸🍵🤍`
          }
        ];
      }
      return prev;
    });
  }, [userName]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Aku cemas banget mikirin masa depan...',
    'Dada terasa sesak karena overthinking.',
    'Gimana cara ikhlas saat rencana gagal?',
    'Minta doa penenang hati malam ini.',
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const userMessageText = textToSend || input;
    if (!userMessageText.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: userMessageText,
          userName: userName,
          mood: currentMood || 'overthinking',
          overthinkingLevel: 3,
          history: messages.slice(-4), // Send last 4 messages for context
        }),
      });

      if (!response.ok) {
        throw new Error('Gagal terhubung dengan server.');
      }

      const data = await response.json();

      const aiMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || 'Terima kasih sudah bercerita. Percayalah, Allah selalu bersamamu dan mendengarkan setiap desah napasmu...',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Companion Error:', err);
      // Gentle fallback answer so UI never breaks
      const fallbackMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: 'Aku mengerti banget betapa lelahnya pikiranmu saat ini... 🌸\n\nIngatlah wahai sahabatku, Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya (QS. Al-Baqarah: 286). Cobalah tarik napas dalam 4 detik, lalu bayangkan kamu menyerahkan semua kerumitan ini ke dalam genggaman-Nya.\n\nDoa untukmu saat ini: "Ya Allah, lapangkanlah dadanya dan karuniakan ketenangan di atas setiap rasa cemasnya. Aamiin."',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-[#4B3621] p-6 sm:p-8 rounded-[32px] border border-[#E6D5B8] space-y-3 text-[#FDF6E3] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center font-bold text-2xl shadow-sm">
            🤖
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#FDF6E3]">
                Sahabat Sakinah AI
              </h2>
              <span className="text-xs bg-[#FDF6E3] text-[#4B3621] border border-[#D4A373] px-3 py-0.5 rounded-full font-bold">
                Online & Empati
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#FDF6E3]/80 font-cute">
              Teman curhat & muhasabah berbasis Gemini AI. Memberi validasi emosi hangat & hikmah Islami yang sejuk.
            </p>
          </div>
        </div>
      </div>

      {/* Main Chat Card Container */}
      <div className="bg-white/80 rounded-[32px] border border-[#E6D5B8] shadow-sm flex flex-col h-[520px] overflow-hidden">
        
        {/* Messages List Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isAi = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-8 h-8 rounded-xl bg-[#4B3621] text-[#FDF6E3] flex items-center justify-center text-sm shrink-0 font-bold">
                    س
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-1.5`}>
                  <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    isAi 
                      ? 'bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8] font-cute shadow-2xs'
                      : 'bg-[#4B3621] text-[#FDF6E3] font-sans shadow-2xs'
                  }`}>
                    {msg.text}
                  </div>
                  <div className={`text-[10px] text-[#7D5A50] ${isAi ? 'text-left pl-1' : 'text-right pr-1'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {!isAi && (
                  <div className="w-8 h-8 rounded-xl bg-[#D4A373] text-[#4B3621] flex items-center justify-center text-xs shrink-0 font-bold">
                    Kamu
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-[#4B3621] text-[#FDF6E3] flex items-center justify-center text-sm shrink-0 font-bold">
                س
              </div>
              <div className="bg-[#F4EDE4] border border-[#E6D5B8] px-4 py-3 rounded-2xl text-xs text-[#7D5A50] font-cute flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin text-[#D4A373]" />
                <span>Sahabat Sakinah sedang menyusun jawaban hangat...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-[#F4EDE4]/60 border-t border-[#E6D5B8] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-[#7D5A50] shrink-0">Inspirasi Curhat:</span>
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(qp)}
              className="px-3 py-1 bg-white hover:bg-[#F4EDE4] text-[#4B3621] border border-[#E6D5B8] rounded-xl text-xs font-cute whitespace-nowrap transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-[#F4EDE4] border-t border-[#E6D5B8] flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ketik curhatan atau apa yang membuat pikiranmu berisik..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#E6D5B8] text-xs sm:text-sm text-[#4B3621] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-[#D4A373] hover:bg-[#c39262] disabled:bg-[#E6D5B8] text-[#4B3621] font-bold p-3 sm:px-6 rounded-2xl transition-all shadow-md flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-[#4B3621]" />
            <span className="hidden sm:inline text-xs font-bold">Kirim</span>
          </button>
        </form>

      </div>

    </div>
  );
};
