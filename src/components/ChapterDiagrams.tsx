import React, { useState } from 'react';
import { LangMode } from '../types/curriculum';
import { Bi } from './CollageDecor';

interface DiagramProps {
  diagramId: string;
  lang: LangMode;
}

// =========================================================================
// 1. PLANT ORGANS, ROOT TYPES, XYLEM/PHLOEM & 4 LEAF VENATIONS (Bab 1)
// =========================================================================
const PlantOrgansTypesDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [view, setView] = useState<'roots' | 'transport' | 'leaves'>('roots');

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
          🖼️ <Bi inline lang={lang} text={{ en: 'Interactive Visual Diagram — Tap to Switch!', id: 'Diagram Visual Interaktif — Ketuk untuk Ganti!' }} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'roots', label: { en: '🌱 2 Root Types', id: '🌱 2 Jenis Akar' } },
            { id: 'transport', label: { en: '🎋 Xylem vs Phloem', id: '🎋 Xilem vs Floem' } },
            { id: 'leaves', label: { en: '🍃 4 Leaf Veins', id: '🍃 4 Tulang Daun' } },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setView(t.id)}
              className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                view === t.id ? 'bg-[#3A7D34] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E5F6DF]'
              }`}
            >
              {lang === 'id' ? t.label.id : t.label.en}
            </button>
          ))}
        </div>
      </div>

      {view === 'roots' && (
        <svg viewBox="0 0 680 215" className="w-full h-auto rounded-xl border border-[#1F2933]/25 bg-[#FFFDF7] select-none">
          {/* Left: Taproot */}
          <rect x="0" y="95" width="335" height="120" fill="#8C5A34" opacity="0.22" />
          <line x1="0" y1="95" x2="680" y2="95" stroke="#3A7D34" strokeWidth="5" />
          <line x1="340" y1="12" x2="340" y2="205" stroke="#1F2933" strokeWidth="2" strokeDasharray="6 6" opacity="0.35" />

          {/* Taproot stem & leaves */}
          <rect x="160" y="34" width="14" height="62" rx="4" fill="#3A7D34" stroke="#1F2933" strokeWidth="2" />
          <ellipse cx="140" cy="48" rx="22" ry="10" fill="#4B9E3E" stroke="#1F2933" strokeWidth="2" transform="rotate(-25 140 48)" />
          <ellipse cx="194" cy="48" rx="22" ry="10" fill="#4B9E3E" stroke="#1F2933" strokeWidth="2" transform="rotate(25 194 48)" />
          {/* Main deep taproot */}
          <path d="M167,96 L167,188" stroke="#92400E" strokeWidth="10" strokeLinecap="round" />
          <path d="M167,120 L130,138 M167,140 L205,158 M167,158 L138,176 M167,170 L195,186" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <text x="168" y="22" textAnchor="middle" fill="#1D5A20" fontSize="13" fontWeight="900">
            {lang === 'id' ? 'AKAR TUNGGANG (Dikotil)' : 'TAPROOT (Dicot Plants)'}
          </text>
          <text x="168" y="206" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="800">
            {lang === 'id' ? '1 akar utama kokoh • Contoh: Mangga, Wortel, Kacang' : '1 deep main root • Ex: Mango, Carrot, Beans'}
          </text>

          {/* Right: Fibrous Root */}
          <rect x="345" y="95" width="335" height="120" fill="#8C5A34" opacity="0.22" />
          {/* Grass/rice blades */}
          <path d="M510,95 Q490,45 462,36 M510,95 Q505,40 510,28 M510,95 Q532,48 560,38" fill="none" stroke="#3A7D34" strokeWidth="6" strokeLinecap="round" />
          {/* Spreading fibrous roots */}
          {[-75, -55, -38, -20, -4, 14, 32, 50, 70].map((dx, i) => (
            <path
              key={i}
              d={`M510,96 Q${510 + dx * 0.6},${132 + (i % 3) * 8} ${510 + dx},${168 + (i % 2) * 14}`}
              fill="none"
              stroke="#B45309"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
          <text x="510" y="22" textAnchor="middle" fill="#1D476E" fontSize="13" fontWeight="900">
            {lang === 'id' ? 'AKAR SERABUT (Monokotil)' : 'FIBROUS ROOTS (Monocot Plants)'}
          </text>
          <text x="510" y="206" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="800">
            {lang === 'id' ? 'Banyak serabut halus menyebar • Contoh: Padi, Jagung, Kelapa' : 'Many spreading fine roots • Ex: Rice, Corn, Coconut'}
          </text>
        </svg>
      )}

      {view === 'transport' && (
        <svg viewBox="0 0 680 215" className="w-full h-auto rounded-xl border border-[#1F2933]/25 bg-[#FFFDF7] select-none">
          {/* Stem Cross-section Cylinder */}
          <rect x="260" y="28" width="160" height="162" rx="18" fill="#D9F99D" stroke="#1F2933" strokeWidth="3" />
          {/* Left Tube: Xylem (Water UP) */}
          <rect x="285" y="42" width="44" height="134" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <line x1="307" y1="164" x2="307" y2="58" stroke="#0284C7" strokeWidth="5" strokeDasharray="8 6" className="animate-dash-flow" />
          <polygon points="297,64 317,64 307,46" fill="#0284C7" />
          {/* Right Tube: Phloem (Food UP & DOWN) */}
          <rect x="351" y="42" width="44" height="134" rx="12" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          <line x1="373" y1="54" x2="373" y2="160" stroke="#D97706" strokeWidth="5" strokeDasharray="8 6" className="animate-dash-flow" />
          <polygon points="363,154 383,154 373,172" fill="#D97706" />

          {/* Left Callout */}
          <rect x="18" y="46" width="222" height="118" rx="14" fill="#E3F1FA" stroke="#224E7A" strokeWidth="2.5" />
          <text x="129" y="72" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">💧 XILEM (Xylem)</text>
          <text x="129" y="96" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Arah: NAIK ↑ (Satu Arah)' : 'Direction: UPWARD ↑ (One-Way)'}
          </text>
          <text x="129" y="118" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Membawa Air & Mineral' : 'Carries Water & Minerals'}
          </text>
          <text x="129" y="138" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'dari Akar → menuju Daun' : 'from Roots → up to Leaves'}
          </text>

          {/* Right Callout */}
          <rect x="440" y="46" width="222" height="118" rx="14" fill="#FFF3CC" stroke="#D97706" strokeWidth="2.5" />
          <text x="551" y="72" textAnchor="middle" fill="#9A3412" fontSize="14" fontWeight="900">🍬 FLOEM (Phloem)</text>
          <text x="551" y="96" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Arah: Ke Seluruh Tubuh ↕' : 'Direction: All Plant Parts ↕'}
          </text>
          <text x="551" y="118" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Menyalurkan Gula/Karbohidrat' : 'Delivers Glucose Food'}
          </text>
          <text x="551" y="138" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'hasil Fotosintesis dari Daun' : 'made in Leaves to Roots & Fruit'}
          </text>

          <text x="340" y="206" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="800">
            {lang === 'id' ? 'Ingat cepat: Xilem = Air (naik), Floem = Food (makanan)!' : 'Memory trick: Phloem starts with "F" sound → carries FOOD!'}
          </text>
        </svg>
      )}

      {view === 'leaves' && (
        <svg viewBox="0 0 680 215" className="w-full h-auto rounded-xl border border-[#1F2933]/25 bg-[#FFFDF7] select-none">
          {/* 1. Menyirip (Pinnate) */}
          <g transform="translate(88, 92)">
            <ellipse cx="0" cy="0" rx="54" ry="26" fill="#4B9E3E" stroke="#1F2933" strokeWidth="2.5" />
            <line x1="-54" y1="0" x2="50" y2="0" stroke="#DCFCE7" strokeWidth="3" />
            {[-30, -12, 6, 24].map((x) => (
              <g key={x} stroke="#DCFCE7" strokeWidth="2">
                <line x1={x} y1="0" x2={x + 12} y2="-16" />
                <line x1={x} y1="0" x2={x + 12} y2="16" />
              </g>
            ))}
            <text x="0" y="54" textAnchor="middle" fill="#1D5A20" fontSize="12" fontWeight="900">1. Menyirip (Pinnate)</text>
            <text x="0" y="72" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Mangga, Jambu, Nangka</text>
          </g>

          {/* 2. Menjari (Palmate) */}
          <g transform="translate(256, 92)">
            {[-50, -25, 0, 25, 50].map((deg) => (
              <ellipse key={deg} cx="0" cy="-22" rx="11" ry="28" fill="#5BB344" stroke="#1F2933" strokeWidth="2" transform={`rotate(${deg} 0 10)`} />
            ))}
            {[-50, -25, 0, 25, 50].map((deg) => (
              <line key={deg} x1="0" y1="10" x2="0" y2="-40" stroke="#DCFCE7" strokeWidth="2" transform={`rotate(${deg} 0 10)`} />
            ))}
            <text x="0" y="54" textAnchor="middle" fill="#1D5A20" fontSize="12" fontWeight="900">2. Menjari (Palmate)</text>
            <text x="0" y="72" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Pepaya, Singkong, Jarak</text>
          </g>

          {/* 3. Sejajar (Parallel) */}
          <g transform="translate(424, 92)">
            <path d="M-56,12 Q0,-26 56,-10 Q0,28 -56,12 Z" fill="#65A30D" stroke="#1F2933" strokeWidth="2.5" />
            <path d="M-46,8 Q0,-12 46,-6" fill="none" stroke="#ECFCCB" strokeWidth="2" />
            <path d="M-46,12 Q0,-2 46,-2" fill="none" stroke="#ECFCCB" strokeWidth="2" />
            <path d="M-40,15 Q0,8 40,2" fill="none" stroke="#ECFCCB" strokeWidth="2" />
            <text x="0" y="54" textAnchor="middle" fill="#1D5A20" fontSize="12" fontWeight="900">3. Sejajar (Parallel)</text>
            <text x="0" y="72" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Padi, Jagung, Kelapa</text>
          </g>

          {/* 4. Melengkung (Curved) */}
          <g transform="translate(592, 92)">
            <path d="M0,-34 C38,-22 42,20 0,32 C-42,20 -38,-22 0,-34 Z" fill="#2E8B57" stroke="#1F2933" strokeWidth="2.5" />
            <line x1="0" y1="-32" x2="0" y2="30" stroke="#D1FAE5" strokeWidth="2.5" />
            <path d="M0,26 Q24,4 0,-26 M0,26 Q-24,4 0,-26" fill="none" stroke="#D1FAE5" strokeWidth="2" />
            <text x="0" y="54" textAnchor="middle" fill="#1D5A20" fontSize="12" fontWeight="900">4. Melengkung (Curved)</text>
            <text x="0" y="72" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Daun Sirih, Eceng Gondok</text>
          </g>
        </svg>
      )}
    </div>
  );
};

// =========================================================================
// 2. COMPLETE FLOWER ANATOMY LABELED DIAGRAM (Cambridge 5Bs.01 + Merdeka)
// =========================================================================
const FlowerAnatomyDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-2">
      <div className="font-fun font-bold text-xs uppercase text-[#B84710]">
        🌺 <Bi inline lang={lang} text={{ en: 'Labeled Diagram: Parts of a Complete Flower (Cambridge 5Bs.01)', id: 'Diagram Berlabel: Bagian Bunga Sempurna (Merdeka × Cambridge)' }} />
      </div>
      <svg viewBox="0 0 700 265" className="w-full h-auto rounded-xl border border-[#1F2933]/20 bg-gradient-to-b from-[#FFFDF7] to-[#F7F3E3] select-none">
        {/* Stem / Pedicel */}
        <rect x="342" y="198" width="16" height="58" rx="4" fill="#3A7D34" stroke="#1F2933" strokeWidth="2" />

        {/* Colorful Petals */}
        <ellipse cx="268" cy="112" rx="68" ry="38" fill="#FB7185" stroke="#1F2933" strokeWidth="2.5" transform="rotate(-24 268 112)" />
        <ellipse cx="432" cy="112" rx="68" ry="38" fill="#FB7185" stroke="#1F2933" strokeWidth="2.5" transform="rotate(24 432 112)" />
        <ellipse cx="305" cy="78" rx="56" ry="36" fill="#FDA4AF" stroke="#1F2933" strokeWidth="2.5" transform="rotate(-55 305 78)" />
        <ellipse cx="395" cy="78" rx="56" ry="36" fill="#FDA4AF" stroke="#1F2933" strokeWidth="2.5" transform="rotate(55 395 78)" />

        {/* Green Sepals (Kelopak) */}
        <path d="M350,198 Q290,205 266,178 Q305,172 342,188 Z" fill="#4B9E3E" stroke="#1F2933" strokeWidth="2" />
        <path d="M350,198 Q410,205 434,178 Q395,172 358,188 Z" fill="#4B9E3E" stroke="#1F2933" strokeWidth="2" />

        {/* Male Stamens (Benang Sari: Filament + Anther) */}
        <path d="M324,168 Q288,120 278,80" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="277" cy="74" rx="14" ry="8" fill="#FACC15" stroke="#1F2933" strokeWidth="2" transform="rotate(-18 277 74)" />
        <path d="M376,168 Q412,120 422,80" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="423" cy="74" rx="14" ry="8" fill="#FACC15" stroke="#1F2933" strokeWidth="2" transform="rotate(18 423 74)" />

        {/* Female Pistil / Carpel (Putik: Stigma + Style + Ovary + Ovules) */}
        <ellipse cx="350" cy="164" rx="28" ry="32" fill="#86EFAC" stroke="#1F2933" strokeWidth="2.5" />
        <rect x="341" y="72" width="18" height="68" rx="8" fill="#86EFAC" stroke="#1F2933" strokeWidth="2.5" />
        <ellipse cx="350" cy="68" rx="20" ry="10" fill="#22C55E" stroke="#1F2933" strokeWidth="2.5" />
        {/* Tiny Ovules inside Ovary */}
        <circle cx="342" cy="158" r="5" fill="#FEF08A" stroke="#1F2933" strokeWidth="1.5" />
        <circle cx="358" cy="158" r="5" fill="#FEF08A" stroke="#1F2933" strokeWidth="1.5" />
        <circle cx="342" cy="172" r="5" fill="#FEF08A" stroke="#1F2933" strokeWidth="1.5" />
        <circle cx="358" cy="172" r="5" fill="#FEF08A" stroke="#1F2933" strokeWidth="1.5" />

        {/* LEFT LABELS (Male & Outer Parts) */}
        <line x1="185" y1="68" x2="262" y2="73" stroke="#1F2933" strokeWidth="2" />
        <rect x="14" y="42" width="172" height="44" rx="10" fill="#FEF9C3" stroke="#D97706" strokeWidth="2" />
        <text x="100" y="61" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="900">🌼 Stamen (Benang Sari)</text>
        <text x="100" y="77" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Jantan • Penghasil serbuk sari' : 'Male • Anther makes pollen'}
        </text>

        <line x1="185" y1="124" x2="220" y2="120" stroke="#1F2933" strokeWidth="2" />
        <rect x="14" y="102" width="172" height="42" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="100" y="121" textAnchor="middle" fill="#9F1239" fontSize="11.5" fontWeight="900">🌸 Petals (Mahkota)</text>
        <text x="100" y="136" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Warna cerah penarik serangga' : 'Bright colors attract pollinators'}
        </text>

        <line x1="185" y1="192" x2="278" y2="188" stroke="#1F2933" strokeWidth="2" />
        <rect x="14" y="170" width="172" height="42" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
        <text x="100" y="189" textAnchor="middle" fill="#166534" fontSize="11.5" fontWeight="900">🌿 Sepals (Kelopak)</text>
        <text x="100" y="204" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Melindungi kuncup bunga' : 'Protects flower bud before bloom'}
        </text>

        {/* RIGHT LABELS (Female Pistil Parts) */}
        <line x1="370" y1="68" x2="508" y2="62" stroke="#1F2933" strokeWidth="2" />
        <rect x="508" y="38" width="178" height="44" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
        <text x="597" y="57" textAnchor="middle" fill="#14532D" fontSize="11.5" fontWeight="900">✨ Stigma (Kepala Putik)</text>
        <text x="597" y="73" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Lengket penangkap serbuk sari' : 'Sticky top catches pollen grains'}
        </text>

        <line x1="378" y1="164" x2="508" y2="152" stroke="#1F2933" strokeWidth="2" />
        <rect x="508" y="126" width="178" height="50" rx="10" fill="#E3F1FA" stroke="#224E7A" strokeWidth="2" />
        <text x="597" y="145" textAnchor="middle" fill="#1D476E" fontSize="11.5" fontWeight="900">🍎 Ovary & Ovules</text>
        <text x="597" y="160" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Bakal buah → Buah' : 'Ovary swells into Fruit'}
        </text>
        <text x="597" y="172" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Bakal biji → Biji baru!' : 'Ovules become new Seeds!'}
        </text>

        <line x1="358" y1="226" x2="508" y2="226" stroke="#1F2933" strokeWidth="2" />
        <rect x="508" y="206" width="178" height="40" rx="10" fill="#FAF5E8" stroke="#1F2933" strokeWidth="2" />
        <text x="597" y="224" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">🎋 Pedicel (Tangkai)</text>
        <text x="597" y="238" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
          {lang === 'id' ? 'Menghubungkan bunga ke batang' : 'Supports flower on the stem'}
        </text>
      </svg>
    </div>
  );
};

// =========================================================================
// 3. 5-STAGE FLOWERING PLANT LIFE CYCLE DIAGRAM (Cambridge 5Bp.02)
// =========================================================================
const PlantLifeCycleDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const stages = [
    { num: 1, emoji: '🌰', x: 110, y: 120, color: '#FEF3C7', border: '#D97706', en: '1. Dormant Seed', id: '1. Biji (Seed)', subEn: 'Holds baby embryo + food', subId: 'Berisi embrio + cadangan' },
    { num: 2, emoji: '🌱', x: 250, y: 45, color: '#DCFCE7', border: '#16A34A', en: '2. Germination', id: '2. Perkecambahan', subEn: 'Needs Water+Warmth+O₂', subId: 'Butuh Air+Hangat+O₂' },
    { num: 3, emoji: '🌿', x: 450, y: 45, color: '#D1FAE5', border: '#059669', en: '3. Seedling & Growth', id: '3. Tumbuhan Muda', subEn: 'Leaves start photosynthesis!', subId: 'Daun mulai fotosintesis!' },
    { num: 4, emoji: '🌻', x: 590, y: 120, color: '#FCE7F3', border: '#DB2777', en: '4. Flowering & Pollination', id: '4. Berbunga & Serbuk', subEn: 'Pollination → Fertilisation', subId: 'Penyerbukan → Pembuahan' },
    { num: 5, emoji: '🍎', x: 350, y: 195, color: '#FFE4E6', border: '#E11D48', en: '5. Fruit & Seed Dispersal', id: '5. Buah & Sebar Biji', subEn: 'Wind, Water, Animals, Burst!', subId: 'Angin, Air, Hewan, Letupan!' },
  ];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-2">
      <div className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
        🔄 <Bi inline lang={lang} text={{ en: 'Flowering Plant Life Cycle (Cambridge Stage 5 • 5Bp.02)', id: 'Siklus Hidup 5 Tahap Tumbuhan Berbunga (Cambridge 5Bp.02)' }} />
      </div>
      <svg viewBox="0 0 700 245" className="w-full h-auto rounded-xl border border-[#1F2933]/20 bg-[#FAF5E8] select-none">
        {/* Connecting Cycle Track */}
        <ellipse cx="350" cy="120" rx="240" ry="78" fill="none" stroke="#3A7D34" strokeWidth="4" strokeDasharray="10 7" className="animate-dash-flow" />

        {/* Center badge */}
        <rect x="266" y="96" width="168" height="48" rx="14" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2.5" />
        <text x="350" y="117" textAnchor="middle" fill="#1D5A20" fontSize="12" fontWeight="900">
          {lang === 'id' ? 'SIKLUS HIDUP' : 'LIFE CYCLE'}
        </text>
        <text x="350" y="134" textAnchor="middle" fill="#D95B24" fontSize="11" fontWeight="800">
          {lang === 'id' ? 'Tumbuhan Berbunga ↻' : 'Flowering Plants ↻'}
        </text>

        {/* Stage Nodes */}
        {stages.map((s) => (
          <g key={s.num} transform={`translate(${s.x}, ${s.y})`}>
            <rect x="-88" y="-32" width="176" height="64" rx="14" fill={s.color} stroke={s.border} strokeWidth="2.5" />
            <text x="0" y="-9" textAnchor="middle" fontSize="18">{s.emoji}</text>
            <text x="0" y="9" textAnchor="middle" fill="#1F2933" fontSize="11" fontWeight="900">
              {lang === 'id' ? s.id : s.en}
            </text>
            <text x="0" y="23" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
              {lang === 'id' ? s.subId : s.subEn}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const ChapterDiagram: React.FC<DiagramProps> = ({ diagramId, lang }) => {
  switch (diagramId) {
    case 'plant-organs-types':
      return <PlantOrgansTypesDiagram lang={lang} />;
    case 'flower-anatomy':
      return <FlowerAnatomyDiagram lang={lang} />;
    case 'plant-life-cycle':
      return <PlantLifeCycleDiagram lang={lang} />;
    default:
      return null;
  }
};
