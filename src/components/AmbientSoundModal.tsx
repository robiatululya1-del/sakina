import React, { useState } from 'react';
import { Volume2, VolumeX, X, CloudRain, Waves, Sparkles, Music } from 'lucide-react';
import { ambientEngine } from '../utils/ambientSound';

interface AmbientSoundModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAmbientPlaying: boolean;
  setIsAmbientPlaying: (playing: boolean) => void;
}

export const AmbientSoundModal: React.FC<AmbientSoundModalProps> = ({
  isOpen,
  onClose,
  isAmbientPlaying,
  setIsAmbientPlaying,
}) => {
  const [rainVol, setRainVol] = useState<number>(0.3);
  const [wavesVol, setWavesVol] = useState<number>(0.2);
  const [padVol, setPadVol] = useState<number>(0.25);

  const [activeRain, setActiveRain] = useState<boolean>(false);
  const [activeWaves, setActiveWaves] = useState<boolean>(false);
  const [activePad, setActivePad] = useState<boolean>(false);

  if (!isOpen) return null;

  const toggleSound = (type: 'rain' | 'waves' | 'pad', vol: number) => {
    if (type === 'rain') {
      if (activeRain) {
        ambientEngine.stopSound('rain');
        setActiveRain(false);
      } else {
        ambientEngine.playSound('rain', vol);
        setActiveRain(true);
      }
    } else if (type === 'waves') {
      if (activeWaves) {
        ambientEngine.stopSound('waves');
        setActiveWaves(false);
      } else {
        ambientEngine.playSound('waves', vol);
        setActiveWaves(true);
      }
    } else if (type === 'pad') {
      if (activePad) {
        ambientEngine.stopSound('pad');
        setActivePad(false);
      } else {
        ambientEngine.playSound('pad', vol);
        setActivePad(true);
      }
    }

    // Check overall status
    setTimeout(() => {
      const isAny = ambientEngine.isTypePlaying('rain') || ambientEngine.isTypePlaying('waves') || ambientEngine.isTypePlaying('pad');
      setIsAmbientPlaying(isAny);
    }, 100);
  };

  const handleStopAll = () => {
    ambientEngine.stopAll();
    setActiveRain(false);
    setActiveWaves(false);
    setActivePad(false);
    setIsAmbientPlaying(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDF6E3] rounded-[32px] border border-[#E6D5B8] shadow-2xl w-full max-w-md p-6 sm:p-7 space-y-6 relative animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E6D5B8]">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#D4A373]" />
            <h3 className="font-serif-title font-bold text-lg text-[#4B3621]">
              Suara Penenang Ambiance (Web Audio)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#F4EDE4] text-[#7D5A50]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#7D5A50] font-cute leading-relaxed">
          Dengarkan suara latar alami hasil sintesis audio langsung di browsermu tanpa koneksi internet tambahan.
        </p>

        {/* Sound Controls List */}
        <div className="space-y-4">
          
          {/* Rain Sound */}
          <div className="p-4 rounded-2xl bg-white/80 border border-[#E6D5B8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#4B3621] flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-[#D4A373]" />
                <span>Suara Hujan Rintik di Daun</span>
              </span>
              <button
                onClick={() => toggleSound('rain', rainVol)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  activeRain
                    ? 'bg-[#4B3621] text-[#FDF6E3]'
                    : 'bg-[#F4EDE4] text-[#7D5A50] border border-[#E6D5B8]'
                }`}
              >
                {activeRain ? 'Aktif' : 'Nyalakan'}
              </button>
            </div>

            {activeRain && (
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={rainVol}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setRainVol(v);
                  ambientEngine.playSound('rain', v);
                }}
                className="w-full h-1.5 bg-[#E6D5B8] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
              />
            )}
          </div>

          {/* Wave Sound */}
          <div className="p-4 rounded-2xl bg-white/80 border border-[#E6D5B8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#4B3621] flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#D4A373]" />
                <span>Suara Deburan Ombak Tenang</span>
              </span>
              <button
                onClick={() => toggleSound('waves', wavesVol)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  activeWaves
                    ? 'bg-[#4B3621] text-[#FDF6E3]'
                    : 'bg-[#F4EDE4] text-[#7D5A50] border border-[#E6D5B8]'
                }`}
              >
                {activeWaves ? 'Aktif' : 'Nyalakan'}
              </button>
            </div>

            {activeWaves && (
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={wavesVol}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setWavesVol(v);
                  ambientEngine.playSound('waves', v);
                }}
                className="w-full h-1.5 bg-[#E6D5B8] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
              />
            )}
          </div>

          {/* Warm Pad Sound */}
          <div className="p-4 rounded-2xl bg-white/80 border border-[#E6D5B8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#4B3621] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>Warm Oud / Lo-fi Drone Pad</span>
              </span>
              <button
                onClick={() => toggleSound('pad', padVol)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  activePad
                    ? 'bg-[#4B3621] text-[#FDF6E3]'
                    : 'bg-[#F4EDE4] text-[#7D5A50] border border-[#E6D5B8]'
                }`}
              >
                {activePad ? 'Aktif' : 'Nyalakan'}
              </button>
            </div>

            {activePad && (
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={padVol}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setPadVol(v);
                  ambientEngine.playSound('pad', v);
                }}
                className="w-full h-1.5 bg-[#E6D5B8] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
              />
            )}
          </div>

        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-between">
          <button
            onClick={handleStopAll}
            className="text-xs text-[#C62828] font-bold hover:underline flex items-center gap-1"
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>Matikan Semua Suara</span>
          </button>

          <button
            onClick={onClose}
            className="bg-[#D4A373] text-[#4B3621] text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#c39262]"
          >
            Selesai
          </button>
        </div>

      </div>
    </div>
  );
};
