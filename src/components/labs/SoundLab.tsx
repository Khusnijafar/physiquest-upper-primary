import React, { useState, useRef } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';
import { Volume2 } from 'lucide-react';

interface SoundLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const MEDIUMS = [
  { id: 'solid', name: { en: 'Solid (Steel)', id: 'Padat (Baja)' }, speed: '5,000 m/s', rank: { en: '1st — FASTEST!', id: 'Ke-1 — TERCEPAT!' }, gap: 22, color: '#EE7B24' },
  { id: 'liquid', name: { en: 'Liquid (Water)', id: 'Cair (Air)' }, speed: '1,480 m/s', rank: { en: '2nd — Fast', id: 'Ke-2 — Cepat' }, gap: 40, color: '#3B74A8' },
  { id: 'gas', name: { en: 'Gas (Air)', id: 'Gas (Udara)' }, speed: '340 m/s', rank: { en: '3rd — Slower', id: 'Ke-3 — Lebih Lambat' }, gap: 70, color: '#579B3C' },
  { id: 'vacuum', name: { en: 'Space (Vacuum)', id: 'Ruang Hampa' }, speed: '0 m/s (Silent!)', rank: { en: 'NO SOUND!', id: 'TIDAK ADA BUNYI!' }, gap: 0, color: '#1F2933' },
];

export const SoundLab: React.FC<SoundLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [pitchHz, setPitchHz] = useState(440);
  const [volumePct, setVolumePct] = useState(65);
  const [mediumId, setMediumId] = useState('solid');
  const [playing, setPlaying] = useState(false);
  const [hasPlayedTone, setHasPlayedTone] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const quests = [
    {
      id: 'sound-q1',
      title: { en: 'Create a HIGH & LOUD Wave', id: 'Buat Gelombang TINGGI & KERAS' },
      hint: { en: 'Raise Pitch to ≥ 720 Hz AND Volume to ≥ 80%!', id: 'Naikkan Nada ≥ 720 Hz DAN Volume ≥ 80%!' },
      achieved: pitchHz >= 720 && volumePct >= 80,
    },
    {
      id: 'sound-q2',
      title: { en: 'Prove Space Is Silent (Vacuum)', id: 'Buktikan Luar Angkasa Hening' },
      hint: { en: 'Select "Space (Vacuum)" in the Medium tester below!', id: 'Pilih "Ruang Hampa" pada penguji medium di bawah!' },
      achieved: mediumId === 'vacuum',
    },
    {
      id: 'sound-q3',
      title: { en: 'Hear Your Custom Sound Wave', id: 'Dengarkan Gelombang Bunyimu' },
      hint: { en: 'Click the "Play Tone! / Bunyikan Nada!" button!', id: 'Klik tombol "Bunyikan Nada!" di pojok kanan atas!' },
      achieved: hasPlayedTone,
    },
  ];

  const medium = MEDIUMS.find((m) => m.id === mediumId) || MEDIUMS[0];

  // Build SVG sine wave path
  const freqCycles = 1.5 + ((pitchHz - 160) / 740) * 7;
  const ampPx = (volumePct / 100) * 62;
  const points: string[] = [];
  for (let x = 0; x <= 640; x += 6) {
    const y = 95 + Math.sin((x / 640) * Math.PI * 2 * freqCycles) * ampPx;
    points.push(`${x === 0 ? 'M' : 'L'} ${x + 30} ${y.toFixed(1)}`);
  }
  const wavePath = points.join(' ');

  const playNote = () => {
    setHasPlayedTone(true);
    onInteract?.();
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitchHz, ctx.currentTime);
      const vol = (volumePct / 100) * 0.28;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.01, vol), ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.68);
      setPlaying(true);
      setTimeout(() => setPlaying(false), 680);
    } catch {
      // Ignore audio block in headless browsers
    }
  };

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#3B74A8]">
            🎸 <Bi inline lang={lang} text={{ en: 'Live Sound Wave & Pitch Synthesizer', id: 'Studio Gelombang Bunyi & Tinggi Nada' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'See & Hear Pitch vs. Volume!', id: 'Lihat & Dengarkan Tinggi Nada vs. Volume!' }} />
          </h3>
        </div>
        <button
          onClick={playNote}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer transition ${
            playing ? 'bg-[#F7CB3D] text-[#1F2933] scale-95' : 'bg-[#224E7A] hover:bg-[#1A3D61] text-white'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <Bi inline lang={lang} text={{ en: 'Play Tone!', id: 'Bunyikan Nada!' }} />
        </button>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* Wave Display */}
      <div className="rounded-2xl border-2 border-[#2A343D] bg-[#162C46] p-3">
        <svg viewBox="0 0 700 190" className="w-full h-auto select-none">
          <line x1="30" y1="95" x2="670" y2="95" stroke="#9EC8DB" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.5" />
          <path d={wavePath} fill="none" stroke="#F7CB3D" strokeWidth="5" strokeLinecap="round" />
          <text x="36" y="26" fill="#FCE068" fontSize="13" fontWeight="800">
            Pitch: {pitchHz} Hz ({pitchHz < 300 ? 'LOW / Rendah' : pitchHz > 600 ? 'HIGH / Tinggi' : 'MEDIUM / Sedang'})
          </text>
          <text x="664" y="26" textAnchor="end" fill="#7DD3FC" fontSize="13" fontWeight="800">
            Volume: {volumePct}% ({volumePct < 35 ? 'Soft / Pelan' : volumePct > 75 ? 'Loud / Keras' : 'Medium'})
          </text>
        </svg>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#FFF6E5] border-2 border-[#2A343D] p-4">
          <label className="block font-fun font-bold text-sm mb-2">
            🎵 <Bi inline lang={lang} text={{ en: `Pitch (Vibration Speed): ${pitchHz} Hz`, id: `Tinggi Nada (Frekuensi): ${pitchHz} Hz` }} />
          </label>
          <input
            type="range"
            min={160}
            max={900}
            step={20}
            value={pitchHz}
            onChange={(e) => { setPitchHz(Number(e.target.value)); onInteract?.(); }}
            className="w-full accent-[#EE7B24] cursor-pointer"
          />
          <p className="text-xs font-semibold opacity-80 mt-1">
            <Bi inline lang={lang} text={{ en: 'More waves packed closely = faster vibrations = HIGHER pitch!', id: 'Gelombang makin rapat = getaran lebih cepat = NADA LEBIH TINGGI!' }} />
          </p>
        </div>

        <div className="rounded-xl bg-[#EEF6FA] border-2 border-[#2A343D] p-4">
          <label className="block font-fun font-bold text-sm mb-2">
            🔊 <Bi inline lang={lang} text={{ en: `Volume (Wave Height): ${volumePct}%`, id: `Volume (Amplitudo): ${volumePct}%` }} />
          </label>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={volumePct}
            onChange={(e) => { setVolumePct(Number(e.target.value)); onInteract?.(); }}
            className="w-full accent-[#224E7A] cursor-pointer"
          />
          <p className="text-xs font-semibold opacity-80 mt-1">
            <Bi inline lang={lang} text={{ en: 'Taller wave peaks = bigger vibrations = LOUDER volume!', id: 'Puncak gelombang makin tinggi = getaran lebih besar = VOLUME LEBIH KERAS!' }} />
          </p>
        </div>
      </div>

      {/* Medium Particle Visualizer */}
      <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#2A343D] p-4">
        <h4 className="font-fun font-bold text-base mb-3">
          🏎️ <Bi inline lang={lang} text={{ en: 'Sound Speed Through Mediums (Tap to Inspect Particles!)', id: 'Kecepatan Bunyi di Berbagai Medium (Ketuk untuk Lihat Partikel!)' }} />
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          {MEDIUMS.map((m) => (
            <button
              key={m.id}
              onClick={() => { setMediumId(m.id); onInteract?.(); }}
              className={`p-2.5 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#2A343D] cursor-pointer transition ${
                mediumId === m.id ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
              }`}
            >
              {lang === 'id' ? m.name.id : m.name.en}
            </button>
          ))}
        </div>

        <div className="rounded-xl border-2 border-[#2A343D] bg-white p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 w-full">
            <div className="h-14 rounded-lg bg-[#162C46] flex items-center justify-around px-4 overflow-hidden">
              {medium.id === 'vacuum' ? (
                <span className="text-sm font-fun font-bold text-[#9EC8DB]">🌌 Empty Space — Zero Particles — Total Silence!</span>
              ) : (
                Array.from({ length: medium.id === 'solid' ? 18 : medium.id === 'liquid' ? 10 : 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-4 h-4 rounded-full inline-block animate-bounce"
                    style={{
                      backgroundColor: medium.color,
                      animationDelay: `${i * (medium.id === 'solid' ? 0.04 : medium.id === 'liquid' ? 0.1 : 0.22)}s`,
                      animationDuration: medium.id === 'solid' ? '0.6s' : medium.id === 'liquid' ? '1s' : '1.6s',
                    }}
                  />
                ))
              )}
            </div>
          </div>
          <div className="text-center sm:text-right shrink-0">
            <div className="font-fun font-bold text-lg text-[#224E7A]">{medium.speed}</div>
            <div className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0DB] text-[#B84710] inline-block mt-1">
              {lang === 'id' ? medium.rank.id : medium.rank.en}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
