import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, AlertCircle, Sparkles, Check, Loader2 } from 'lucide-react';

interface VoiceRecorderButtonProps {
  onAppendTranscript: (text: string) => void;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}

// Extend Window interface for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const VoiceRecorderButton: React.FC<VoiceRecorderButtonProps> = ({
  onAppendTranscript,
  label = 'Bicara dari Hati 🎙️',
  className = '',
  size = 'md',
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const startListening = () => {
    setErrorMessage(null);
    setInterimTranscript('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      setErrorMessage('Browser ini belum mendukung fitur Voice-to-Text Speech Recognition.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'id-ID'; // Set to Bahasa Indonesia by default

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result[0]) {
            currentTranscript += result[0].transcript;
          }
        }
        setInterimTranscript(currentTranscript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMessage('Izin mikrofon ditolak. Izinkan akses mikrofon di browser untuk fitur ini.');
        } else if (event.error === 'no-speech') {
          setErrorMessage('Tidak ada suara terdeteksi. Coba bicara lebih dekat ke mikrofon.');
        } else {
          setErrorMessage(`Terjadi kendala perekaman suara: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (err) {
      console.error('Failed to initialize speech recognition', err);
      setErrorMessage('Gagal membuka modul suara.');
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error('Error stopping recognition', err);
      }
    }
    setIsListening(false);

    // Append recorded text to parent input
    if (interimTranscript.trim()) {
      onAppendTranscript(interimTranscript.trim());
      setInterimTranscript('');
    }
  };

  const handleApplyNow = () => {
    if (interimTranscript.trim()) {
      onAppendTranscript(interimTranscript.trim());
      setInterimTranscript('');
    }
    stopListening();
  };

  if (!isSupported) {
    return (
      <div className={`inline-flex items-center gap-1.5 text-[11px] text-[#7D5A50] dark:text-[#C9B39B] italic font-cute ${className}`}>
        <MicOff className="w-3.5 h-3.5 text-gray-400" />
        <span>(Ketikan langsung via keyboard)</span>
      </div>
    );
  }

  return (
    <div className={`inline-block relative ${className}`}>
      {!isListening ? (
        <button
          type="button"
          onClick={startListening}
          className={`inline-flex items-center gap-2 rounded-full font-bold transition-all duration-200 active:scale-95 shadow-2xs border ${
            size === 'sm'
              ? 'px-3 py-1.5 text-[11px] bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373] text-[#4B3621] dark:text-[#FDF6E3] hover:bg-[#F4EDE4]'
              : 'px-4 py-2 text-xs bg-[#FFF9F0] dark:bg-[#2C2118] border-[#D4A373] text-[#4B3621] dark:text-[#FDF6E3] hover:bg-[#F4EDE4] hover:shadow-xs'
          }`}
          title="Rekam curahan hatimu dengan suara (Voice-to-Text Bahasa Indonesia)"
        >
          <Mic className="w-3.5 h-3.5 text-[#D4A373] animate-pulse" />
          <span>{label}</span>
        </button>
      ) : (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#FFF3E0] dark:bg-[#2A1F18] border-2 border-[#E65100] p-2.5 rounded-2xl shadow-md animate-fade-in">
          
          <div className="flex items-center gap-2 px-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
            <span className="text-xs font-bold text-[#E65100] dark:text-[#FFB74D] flex items-center gap-1">
              <Volume2 className="w-3.5 h-3.5 animate-bounce" />
              Mendengarkan suara...
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handleApplyNow}
              className="bg-[#4B3621] text-[#FDF6E3] hover:bg-[#382818] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all shadow-2xs"
            >
              <Check className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Masukkan Teks</span>
            </button>
            <button
              type="button"
              onClick={stopListening}
              className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
            >
              Batal
            </button>
          </div>

          {interimTranscript && (
            <div className="w-full text-xs italic bg-white dark:bg-[#1E1813] text-[#4B3621] dark:text-[#FDF6E3] p-2 rounded-xl border border-[#D4A373]/40 mt-1">
              "{interimTranscript}"
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div className="mt-1 text-[11px] text-red-600 dark:text-red-400 flex items-center gap-1 font-cute">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
