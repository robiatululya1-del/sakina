// Web Audio API Synthesizer for Relaxing Background Ambiance (Rain, Ocean Waves, Soft Wind, Soft Drone Pad)

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private activeNodes: { [key: string]: { stop: () => void; setVolume: (v: number) => void } } = {};

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Generate pink noise buffer for realistic rain/wind
  private createNoiseBuffer(duration = 5): AudioBuffer {
    this.initContext();
    const bufferSize = this.ctx!.sampleRate * duration;
    const buffer = this.ctx!.createBuffer(1, bufferSize, this.ctx!.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      data[i] *= 0.11; // scale volume
      b6 = white * 0.115926;
    }
    return buffer;
  }

  public playSound(type: 'rain' | 'waves' | 'wind' | 'pad', volume = 0.3) {
    this.initContext();
    if (!this.ctx) return;

    this.stopSound(type); // stop existing if playing

    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
    gainNode.connect(this.ctx.destination);

    if (type === 'rain') {
      const noiseBuffer = this.createNoiseBuffer(4);
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      // Lowpass filter to simulate rain drops on soft roof/leaves
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      noise.connect(filter);
      filter.connect(gainNode);
      noise.start();

      this.activeNodes[type] = {
        stop: () => {
          try { noise.stop(); } catch (e) {}
        },
        setVolume: (v: number) => {
          if (this.ctx) gainNode.gain.setValueAtTime(v, this.ctx.currentTime);
        }
      };
    } else if (type === 'waves') {
      const noiseBuffer = this.createNoiseBuffer(5);
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, this.ctx.currentTime);

      // LFO to modulate filter frequency like ocean waves coming in and out
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1, this.ctx.currentTime); // 10s per wave cycle

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(300, this.ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      noise.connect(filter);
      filter.connect(gainNode);
      noise.start();
      lfo.start();

      this.activeNodes[type] = {
        stop: () => {
          try { noise.stop(); lfo.stop(); } catch (e) {}
        },
        setVolume: (v: number) => {
          if (this.ctx) gainNode.gain.setValueAtTime(v, this.ctx.currentTime);
        }
      };
    } else if (type === 'pad') {
      // Warm warm lo-fi ambient chord (D major 9 soft sine pad)
      const freqs = [146.83, 220.00, 277.18, 369.99]; // D3, A3, C#4, F#4
      const oscs: OscillatorNode[] = [];

      freqs.forEach(freq => {
        const osc = this.ctx!.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);

        const oscGain = this.ctx!.createGain();
        oscGain.gain.setValueAtTime(0.1, this.ctx!.currentTime);

        osc.connect(oscGain);
        oscGain.connect(gainNode);
        osc.start();
        oscs.push(osc);
      });

      this.activeNodes[type] = {
        stop: () => {
          oscs.forEach(o => { try { o.stop(); } catch(e){} });
        },
        setVolume: (v: number) => {
          if (this.ctx) gainNode.gain.setValueAtTime(v, this.ctx.currentTime);
        }
      };
    }
  }

  public stopSound(type: string) {
    if (this.activeNodes[type]) {
      this.activeNodes[type].stop();
      delete this.activeNodes[type];
    }
  }

  public stopAll() {
    Object.keys(this.activeNodes).forEach(type => this.stopSound(type));
  }

  public isTypePlaying(type: string) {
    return !!this.activeNodes[type];
  }
}

export const ambientEngine = new AmbientAudioEngine();
