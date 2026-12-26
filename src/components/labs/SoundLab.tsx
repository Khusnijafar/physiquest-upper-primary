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
  { id: 'solid', name: { en: 'Solid (Steel)', id: 'Padat (Baja)' }, speed: '5,000 m/s', rank: { en: '1st — FASTEST!', id: 'Ke-1 — TERCEPAT!' }, color: '#EE7B24' },
  { id: 'liquid', name: { en: 'Liquid (Water)', id: 'Cair (Air)' }, speed: '1,480 m/s', rank: { en: '2nd — Fast', id: 'Ke-2 — Cepat' }, color: '#3B74A8' },
  { id: 'gas', name: { en: 'Gas (Air)', id: 'Gas (Udara)' }, speed: '340 m/s', rank: { en: '3rd — Slower', id: 'Ke-3 — Lebih Lambat' }, color: '#579B3C' },
  { id: 'vacuum', name: { en: 'Space (Vacuum)', id: 'Ruang Hampa' }, speed: '0 m/s (Silent!)', rank: { en: 'NO SOUND!', id: 'TIDAK ADA BUNYI!' }, color: '#1F2933' },
];

const ANGKLUNG_TUBES = [
  { note: 'Do (Low)', hz: 260, heightClass: 'h-24', color: 'from-[#D97706] to-[#92400E]' },
  { note: 'Re', hz: 320, heightClass: 'h-20', color: 'from-[#EA580C] to-[#9A3412]' },
  { note: 'Mi', hz: 400, heightClass: 'h-16', color: 'from-[#EAB308] to-[#A16207]' },
  { note: 'Sol', hz: 560, heightClass: 'h-12', color: 'from-[#22C55E] to-[#15803D]' },
  { note: 'Do (High)', hz: 780, heightClass: 'h-9', color: 'from-[#38BDF8] to-[#0369A1]' },
];

export const SoundLab: React.FC<SoundLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [pitchHz, setPitchHz] = useState(440);
  const [volumePct, setVolumePct] = useState(65);
  const [mediumId, setMediumId] = useState('solid');
  const [playing, setPlaying] = useState(false);
  const [hasPlayedTone, setHasPlayedTone] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const estDb = Math.round(28 + volumePct * 0.72); // 35..100 dB scale
  const safetyLabel =
    estDb >= 85
      ? { en: '🔴 Caution (≥85 dB — Turn down!)', id: '🔴 Waspada (≥85 dB — Kecilkan!)', cls: 'bg-[#FEE2E2] text-[#991B1B] border-[#DC2626]' }
      : estDb >= 70
      ? { en: '🟡 Loud (70–84 dB)', id: '🟡 Cukup Keras (70–84 dB)', cls: 'bg-[#FFF8D6] text-[#9A6500] border-[#E5A910]' }
      : { en: '🟢 Safe Hearing (<70 dB)', id: '🟢 Aman untuk Telinga (<70 dB)', cls: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]' };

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
      hint: { en: 'Click "Play Tone!" or tap any Bamboo Angklung tube!', id: 'Klik "Bunyikan Nada!" atau ketuk tabung Angklung bambu!' },
      achieved: hasPlayedTone,
    },
  ];

  const medium = MEDIUMS.find((m) => m.id === mediumId) || MEDIUMS[0];

  // Build SVG sine wave path
  const freqCycles = 1.5 + ((pitchHz - 160) / 740) * 7;
  const ampPx = (volumePct / 100) * 60;
  const points: string[] = [];
  for (let x = 0; x <= 640; x += 6) {
    const y = 98 + Math.sin((x / 640) * Math.PI * 2 * freqCycles) * ampPx;
    points.push(`${x === 0 ? 'M' : 'L'} ${x + 30} ${y.toFixed(1)}`);
  }
  const wavePath = points.join(' ');

  const playTone = (hz = pitchHz) => {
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
      osc.frequency.setValueAtTime(hz, ctx.currentTime);
      const vol = (volumePct / 100) * 0.25;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.01, vol), ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.58);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.62);
      setPlaying(true);
      setTimeout(() => setPlaying(false), 600);
    } catch {
      // Ignore audio block in headless browsers
    }
  };

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#3B74A8]">
            🎸 <Bi inline lang={lang} text={{ en: '3D Sound Wave, Angklung Pitch & Decibel Studio', id: 'Studio 3D Gelombang Bunyi, Angklung & Desibel' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'See & Hear Pitch vs. Volume + Bamboo Tube Physics!', id: 'Lihat & Dengar Tinggi Nada, Volume & Fisika Angklung!' }} />
          </h3>
        </div>
        <button
          type="button"
          onClick={() => playTone(pitchHz)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer transition ${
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

      {/* Glowing Oscilloscope Wave Display */}
      <div className="rounded-2xl border-2 border-[#2A343D] bg-gradient-to-b from-[#0E1E33] to-[#162C46] p-3 space-y-2">
        <svg viewBox="0 0 700 192" className="w-full h-auto select-none">
          {/* Subtle Oscilloscope Grid */}
          {[40, 98, 156].map((gy) => (
            <line key={gy} x1="30" y1={gy} x2="670" y2={gy} stroke="#9EC8DB" strokeWidth={gy === 98 ? 1.8 : 1} strokeDasharray="6 6" opacity={gy === 98 ? 0.55 : 0.22} />
          ))}
          {/* Outer Glow + Crisp Core Sine Wave */}
          <path d={wavePath} fill="none" stroke="#F59E0B" strokeWidth="11" strokeLinecap="round" opacity="0.28" />
          <path d={wavePath} fill="none" stroke="#FDE047" strokeWidth="4.8" strokeLinecap="round" />
          <text x="36" y="24" fill="#FCE068" fontSize="13" fontWeight="900">
            Pitch: {pitchHz} Hz ({pitchHz < 300 ? 'LOW / Rendah' : pitchHz > 600 ? 'HIGH / Tinggi' : 'MEDIUM / Sedang'})
          </text>
          <text x="664" y="24" textAnchor="end" fill="#7DD3FC" fontSize="13" fontWeight="900">
            Volume: {volumePct}% (~{estDb} dB)
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 px-2">
          <span className="text-xs font-fun font-bold text-[#CBE2EE]">
            📊 <Bi inline lang={lang} text={{ en: `Estimated Decibel Meter: ~${estDb} dB`, id: `Perkiraan Meter Desibel: ~${estDb} dB` }} />
          </span>
          <span className={`px-3 py-0.5 rounded-full text-xs font-fun font-bold border ${safetyLabel.cls}`}>
            {lang === 'id' ? safetyLabel.id : safetyLabel.en}
          </span>
        </div>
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
            🔊 <Bi inline lang={lang} text={{ en: `Volume (Wave Height): ${volumePct}% (~${estDb} dB)`, id: `Volume (Amplitudo): ${volumePct}% (~${estDb} dB)` }} />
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

      {/* Interactive Indonesian Bamboo Angklung Pitch Rack */}
      <div className="rounded-xl bg-[#FFFDF2] border-2 border-[#2A343D] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-fun font-bold text-sm sm:text-base text-[#9A3412]">
            🎋 <Bi inline lang={lang} text={{ en: 'Tap the Sundanese Bamboo Angklung Rack (Shorter Tube = Higher Pitch!)', id: 'Ketuk Tabung Angklung Bambu (Tabung Lebih Pendek = Nada Lebih Tinggi!)' }} />
          </h4>
        </div>
        <div className="grid grid-cols-5 gap-2 items-end pt-2">
          {ANGKLUNG_TUBES.map((tube) => (
            <button
              key={tube.hz}
              type="button"
              onClick={() => {
                setPitchHz(tube.hz);
                playTone(tube.hz);
              }}
              className="flex flex-col items-center gap-1.5 group cursor-pointer"
            >
              <div
                className={`w-full max-w-[54px] ${tube.heightClass} rounded-t-xl rounded-b-md border-2 border-[#1F2933] bg-gradient-to-b ${tube.color} shadow-[2px_3px_0px_#1F2933] group-hover:-translate-y-1 transition flex items-center justify-center text-white font-fun font-bold text-[10px] sm:text-xs`}
              >
                {tube.hz}Hz
              </div>
              <span className="font-fun font-bold text-[10px] sm:text-xs text-[#1F2933] text-center leading-tight">
                {tube.note}
              </span>
            </button>
          ))}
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
              type="button"
              onClick={() => { setMediumId(m.id); onInteract?.(); }}
              className={`p-2.5 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#2A343D] cursor-pointer transition ${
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
                    className="w-4 h-4 rounded-full inline-block animate-pulse"
                    style={{
                      backgroundColor: medium.color,
                      animationDelay: `${i * (medium.id === 'solid' ? 0.05 : medium.id === 'liquid' ? 0.12 : 0.22)}s`,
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
