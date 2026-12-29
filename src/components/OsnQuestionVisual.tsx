import React from 'react';
import { LangMode } from '../types/curriculum';

interface OsnVisualProps {
  visualId: string;
  lang: LangMode;
}

export const OsnQuestionVisual: React.FC<OsnVisualProps> = ({ visualId, lang }) => {
  const isId = lang === 'id';

  switch (visualId) {
    // 1. Heating Curve of Ice (-10°C -> 0°C -> 100°C)
    case 'chart-heating-curve':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Grafik Pemanasan Es Batu (Suhu vs. Waktu)' : 'Heating Curve of Ice (Temperature vs. Time)'}
          </text>
          {/* Grid lines */}
          {[60, 100, 140, 180, 220].map((y) => (
            <line key={y} x1="76" y1={y} x2="590" y2={y} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
          ))}
          {/* Axes */}
          <line x1="76" y1="42" x2="76" y2="236" stroke="#1F2933" strokeWidth="2.5" />
          <line x1="76" y1="236" x2="596" y2="236" stroke="#1F2933" strokeWidth="2.5" />
          {/* Y-axis ticks */}
          <text x="68" y="65" textAnchor="end" fontSize="11.5" fontWeight="800" fill="#DC2626">100°C</text>
          <text x="68" y="125" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#475569">50°C</text>
          <text x="68" y="185" textAnchor="end" fontSize="11.5" fontWeight="800" fill="#0284C7">0°C</text>
          <text x="68" y="225" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#475569">−10°C</text>
          {/* X-axis ticks (0..16 min, step 2 -> 64px per 2 min) */}
          {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((m, i) => (
            <g key={m}>
              <line x1={76 + i * 64} y1="236" x2={76 + i * 64} y2="242" stroke="#1F2933" strokeWidth="2" />
              <text x={76 + i * 64} y="256" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">{m}</text>
            </g>
          ))}
          <text x="336" y="274" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1F2933">
            {isId ? 'Waktu Pemanasan (menit)' : 'Heating Time (minutes)'}
          </text>
          {/* Highlight Zone B-C (2..6 min) */}
          <rect x="140" y="150" width="128" height="86" fill="#FEF08A" fillOpacity="0.45" />
          {/* Curve A-B-C-D-E */}
          <polyline
            points="76,220 140,180 268,180 460,60 588,60"
            fill="none"
            stroke="#EA580C"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {[
            { x: 76, y: 220, lbl: 'A', dx: 10, dy: -6 },
            { x: 140, y: 180, lbl: 'B', dx: 0, dy: -12 },
            { x: 268, y: 180, lbl: 'C', dx: 0, dy: -12 },
            { x: 460, y: 60, lbl: 'D', dx: -8, dy: -10 },
            { x: 588, y: 60, lbl: 'E', dx: -4, dy: -10 },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.x} cy={pt.y} r="5.5" fill="#1D476E" stroke="#FFFFFF" strokeWidth="2" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1D476E">{pt.lbl}</text>
            </g>
          ))}
          <rect x="146" y="192" width="116" height="24" rx="12" fill="#1F2933" />
          <text x="204" y="208" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FEF08A">
            {isId ? 'Ruas B–C (0°C)' : 'Segment B–C (0°C)'}
          </text>
        </svg>
      );

    // 2. Lever Equilibrium (Tuas: W=60N, Lb=2m, Lk=6m, F=?)
    case 'chart-lever-beam':
      return (
        <svg viewBox="0 0 640 240" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Sistem Tuas Seimbang (F · Lk = W · Lb)' : 'Balanced Lever System (Effort · Arm = Load · Arm)'}
          </text>
          {/* Ground */}
          <line x1="40" y1="206" x2="600" y2="206" stroke="#64748B" strokeWidth="3" />
          {/* Fulcrum triangle at x=210 */}
          <polygon points="210,136 184,206 236,206" fill="#EE7B24" stroke="#1F2933" strokeWidth="2.5" />
          <text x="210" y="224" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#9A3412">
            {isId ? 'Titik Tumpu' : 'Fulcrum'}
          </text>
          {/* Beam from x=90 to x=570 (Lb=120px = 2m, Lk=360px = 6m) */}
          <rect x="86" y="122" width="488" height="14" rx="5" fill="#F7CB3D" stroke="#1F2933" strokeWidth="2.5" />
          {/* Load crate at x=90 */}
          <rect x="66" y="70" width="60" height="52" rx="8" fill="#224E7A" stroke="#1F2933" strokeWidth="2.5" />
          <text x="96" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">W</text>
          <text x="96" y="113" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="900">60 N</text>
          {/* Effort arrow down at x=560 */}
          <line x1="560" y1="54" x2="560" y2="112" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <polygon points="560,120 550,104 570,104" fill="#DC2626" />
          <rect x="514" y="34" width="92" height="26" rx="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="560" y="51" textAnchor="middle" fill="#991B1B" fontSize="12.5" fontWeight="900">F = ? N</text>
          {/* Dimension brackets */}
          <line x1="96" y1="156" x2="206" y2="156" stroke="#1D476E" strokeWidth="2.5" />
          <text x="151" y="174" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1D476E">Lb = 2 m</text>
          <line x1="214" y1="156" x2="560" y2="156" stroke="#15803D" strokeWidth="2.5" />
          <text x="387" y="174" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#15803D">Lk = 6 m</text>
        </svg>
      );

    // 3. Graduated Cylinder Meniscus & Stone Volume (45 mL -> 72 mL)
    case 'chart-meniscus':
      return (
        <svg viewBox="0 0 640 260" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Pengukuran Volume Batu Tak Beraturan (Gelas Ukur)' : 'Measuring Irregular Stone Volume (Water Displacement)'}
          </text>
          {/* LEFT Cylinder: 45 mL */}
          <g transform="translate(115, 42)">
            <text x="65" y="12" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369A1">
              {isId ? '1. Sebelum Batu' : '1. Before Stone'}
            </text>
            <rect x="26" y="22" width="78" height="168" rx="6" fill="#F8FAFC" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="16" y="190" width="98" height="10" rx="4" fill="#64748B" stroke="#1F2933" strokeWidth="2" />
            {/* Water up to 45 mL (scale 0..100 mL mapped y=188 down to y=38 -> 1.5px per mL; 45mL -> y=120.5) */}
            <path d="M28,116 Q65,124 102,116 L102,188 L28,188 Z" fill="#38BDF8" fillOpacity="0.65" />
            {[20, 40, 60, 80].map((v) => {
              const y = 188 - v * 1.5;
              return (
                <g key={v}>
                  <line x1="28" y1={y} x2="46" y2={y} stroke="#1F2933" strokeWidth="2" />
                  <text x="20" y={y + 4} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#334155">{v}</text>
                </g>
              );
            })}
            <line x1="28" y1="120.5" x2="112" y2="120.5" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="116" y="124" fontSize="12" fontWeight="900" fill="#DC2626">45 mL</text>
          </g>
          {/* Arrow */}
          <text x="318" y="142" textAnchor="middle" fontSize="26" fontWeight="900" fill="#EE7B24">➜</text>
          {/* RIGHT Cylinder: 72 mL + Stone */}
          <g transform="translate(385, 42)">
            <text x="65" y="12" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803D">
              {isId ? '2. Setelah Batu Masuk' : '2. With Stone Submerged'}
            </text>
            <rect x="26" y="22" width="78" height="168" rx="6" fill="#F8FAFC" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="16" y="190" width="98" height="10" rx="4" fill="#64748B" stroke="#1F2933" strokeWidth="2" />
            {/* 72 mL -> y = 188 - 108 = 80 */}
            <path d="M28,76 Q65,84 102,76 L102,188 L28,188 Z" fill="#38BDF8" fillOpacity="0.65" />
            {/* Irregular stone at bottom */}
            <path d="M40,186 L36,166 L54,154 L78,158 L92,172 L86,186 Z" fill="#78716C" stroke="#1F2933" strokeWidth="2" />
            {[20, 40, 60, 80].map((v) => {
              const y = 188 - v * 1.5;
              return (
                <g key={v}>
                  <line x1="28" y1={y} x2="46" y2={y} stroke="#1F2933" strokeWidth="2" />
                  <text x="20" y={y + 4} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#334155">{v}</text>
                </g>
              );
            })}
            <line x1="28" y1="80" x2="112" y2="80" stroke="#15803D" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="116" y="84" fontSize="12" fontWeight="900" fill="#15803D">72 mL</text>
          </g>
        </svg>
      );

    // 4. Plant Growth vs Sunlight Hours (Etiolation Trap!)
    case 'chart-plant-growth':
      return (
        <svg viewBox="0 0 640 265" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Tinggi Kecambah Kacang Hijau (Hari ke-14) vs. Cahaya' : 'Mung Bean Height (Day 14) vs. Daily Sunlight'}
          </text>
          <line x1="70" y1="45" x2="70" y2="215" stroke="#1F2933" strokeWidth="2.5" />
          <line x1="70" y1="215" x2="590" y2="215" stroke="#1F2933" strokeWidth="2.5" />
          {[
            { x: 115, h: 147, cm: '21 cm', fill: '#FEF08A', stroke: '#CA8A04', lbl: isId ? 'Pot A (0 jam • Gelap)' : 'Pot A (0h • Dark)', note: isId ? 'Pucat & lemah' : 'Pale & weak' },
            { x: 245, h: 98, cm: '14 cm', fill: '#86EFAC', stroke: '#15803D', lbl: isId ? 'Pot B (3 jam)' : 'Pot B (3h Sun)', note: isId ? 'Hijau muda' : 'Light green' },
            { x: 375, h: 126, cm: '18 cm', fill: '#22C55E', stroke: '#14532D', lbl: isId ? 'Pot C (6 jam)' : 'Pot C (6h Sun)', note: isId ? 'Hijau kokoh!' : 'Sturdy green!' },
            { x: 505, h: 105, cm: '15 cm', fill: '#4ADE80', stroke: '#15803D', lbl: isId ? 'Pot D (10 jam)' : 'Pot D (10h Sun)', note: isId ? 'Daun tebal' : 'Thick leaves' },
          ].map((b) => (
            <g key={b.lbl}>
              <rect x={b.x} y={215 - b.h} width="76" height={b.h} rx="8" fill={b.fill} stroke={b.stroke} strokeWidth="2.5" />
              <text x={b.x + 38} y={215 - b.h - 8} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1F2933">{b.cm}</text>
              <text x={b.x + 38} y="233" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1F2933">{b.lbl}</text>
              <text x={b.x + 38} y="249" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{b.note}</text>
            </g>
          ))}
        </svg>
      );

    // 5. Echo Cliff Distance (t = 3.0 s, v = 340 m/s)
    case 'chart-echo-cliff':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#E0F2FE] to-[#F0F9FF]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Eksperimen Gema Tebing Batu (v = 340 m/s, t = 3,0 detik)' : 'Canyon Wall Echo Experiment (v = 340 m/s, t = 3.0 s)'}
          </text>
          {/* Ground */}
          <rect x="0" y="176" width="640" height="44" fill="#86EFAC" />
          {/* Cliff on right */}
          <path d="M510,44 L640,44 L640,176 L494,176 L502,112 Z" fill="#94A3B8" stroke="#1F2933" strokeWidth="2.5" />
          <text x="572" y="118" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">
            {isId ? 'Tebing Batu' : 'Rock Cliff'}
          </text>
          {/* Scout on left */}
          <circle cx="96" cy="118" r="18" fill="#FDE68A" stroke="#1F2933" strokeWidth="2.5" />
          <rect x="82" y="138" width="28" height="38" rx="8" fill="#EE7B24" stroke="#1F2933" strokeWidth="2.5" />
          <text x="96" y="198" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1F2933">📣 {isId ? 'Pengamat' : 'Scout'}</text>
          {/* Outgoing sound wave */}
          <line x1="128" y1="98" x2="486" y2="98" stroke="#2563EB" strokeWidth="3.5" strokeDasharray="8 6" />
          <polygon points="494,98 478,90 478,106" fill="#2563EB" />
          <text x="310" y="88" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1D4ED8">
            {isId ? 'Bunyi datang → (pergi)' : 'Outgoing sound →'}
          </text>
          {/* Returning echo wave */}
          <line x1="490" y1="138" x2="132" y2="138" stroke="#DC2626" strokeWidth="3.5" strokeDasharray="8 6" />
          <polygon points="124,138 140,130 140,146" fill="#DC2626" />
          <text x="310" y="156" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B91C1C">
            {isId ? '← Gema pantul (pulang) • Total waktu t = 3,0 s' : '← Reflected echo • Total round-trip t = 3.0 s'}
          </text>
          {/* Distance s = ? */}
          <line x1="116" y1="194" x2="494" y2="194" stroke="#1F2933" strokeWidth="2.5" />
          <rect x="256" y="182" width="106" height="24" rx="12" fill="#1F2933" />
          <text x="309" y="198" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="900">s = ? m</text>
        </svg>
      );

    // 6. Mixed Series-Parallel 4-Bulb Circuit (L1 main, L2 top, L3+L4 bottom)
    case 'chart-mixed-circuit':
      return (
        <svg viewBox="0 0 640 245" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Rangkaian Campuran 4 Lampu (Jika L3 Putus!)' : 'Mixed 4-Bulb Circuit (If Bulb L3 Breaks!)'}
          </text>
          {/* Main wire rectangle + parallel branch */}
          <polyline points="90,150 90,72 550,72 550,206 90,206 90,168" fill="none" stroke="#1F2933" strokeWidth="3.5" />
          <polyline points="260,72 260,152 510,152 510,72" fill="none" stroke="#1F2933" strokeWidth="3.5" />
          {/* Battery on left */}
          <line x1="68" y1="150" x2="112" y2="150" stroke="#DC2626" strokeWidth="5" />
          <line x1="78" y1="168" x2="102" y2="168" stroke="#1F2933" strokeWidth="4" />
          <text x="54" y="164" textAnchor="end" fontSize="12" fontWeight="900" fill="#DC2626">6V</text>
          {/* L1 on main top stem */}
          <g transform="translate(175, 72)">
            <circle r="20" fill="#FEF08A" stroke="#1F2933" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1F2933">L1</text>
          </g>
          {/* L2 on upper branch */}
          <g transform="translate(385, 72)">
            <circle r="20" fill="#FEF08A" stroke="#1F2933" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1F2933">L2</text>
          </g>
          {/* L3 (broken!) & L4 on lower branch */}
          <g transform="translate(335, 152)">
            <circle r="20" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#991B1B">L3 ✕</text>
          </g>
          <g transform="translate(435, 152)">
            <circle r="20" fill="#F1F5F9" stroke="#1F2933" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1F2933">L4</text>
          </g>
          <text x="335" y="190" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#DC2626">
            {isId ? 'L3 Putus / Rusak!' : 'L3 Burns Out!'}
          </text>
        </svg>
      );

    // 7. Thermometer Scale Conversion (°C vs °R)
    case 'chart-thermometer-scales':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Perbandingan Skala Termometer Celcius (°C) vs. Réaumur (°R)' : 'Celsius (°C) vs. Réaumur (°R) Thermometer Scales'}
          </text>
          {/* Celsius bar */}
          <g transform="translate(150, 44)">
            <text x="45" y="14" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0284C7">Celcius (°C)</text>
            <rect x="30" y="26" width="30" height="140" rx="15" fill="#E0F2FE" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="35" y="102" width="20" height="60" rx="10" fill="#EF4444" />
            <text x="72" y="38" fontSize="12" fontWeight="900" fill="#DC2626">100°C ({isId ? 'Didih' : 'Boil'})</text>
            <text x="72" y="108" fontSize="13" fontWeight="900" fill="#1D476E">40°C</text>
            <text x="72" y="162" fontSize="12" fontWeight="900" fill="#0284C7">0°C ({isId ? 'Beku' : 'Freeze'})</text>
          </g>
          <text x="320" y="138" textAnchor="middle" fontSize="22" fontWeight="900" fill="#EE7B24">⇄</text>
          {/* Reaumur bar */}
          <g transform="translate(380, 44)">
            <text x="45" y="14" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">Réaumur (°R)</text>
            <rect x="30" y="26" width="30" height="140" rx="15" fill="#FEF3C7" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="35" y="102" width="20" height="60" rx="10" fill="#EA580C" />
            <text x="72" y="38" fontSize="12" fontWeight="900" fill="#DC2626">80°R ({isId ? 'Didih' : 'Boil'})</text>
            <text x="72" y="108" fontSize="13.5" fontWeight="900" fill="#DC2626">? °R</text>
            <text x="72" y="162" fontSize="12" fontWeight="900" fill="#0284C7">0°R ({isId ? 'Beku' : 'Freeze'})</text>
          </g>
        </svg>
      );

    // 8. Food Web Ripple Effect (Snakes drop 90%)
    case 'chart-foodweb-ripple':
      return (
        <svg viewBox="0 0 640 235" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Jaring Makanan Sawah (Populasi Ular Turun 90%!)' : 'Sawah Food Web (Snake Population Drops 90%!)'}
          </text>
          {/* Arrows */}
          <line x1="126" y1="128" x2="210" y2="82" stroke="#15803D" strokeWidth="3" />
          <line x1="126" y1="138" x2="210" y2="178" stroke="#15803D" strokeWidth="3" />
          <line x1="298" y1="76" x2="352" y2="76" stroke="#0284C7" strokeWidth="3" />
          <line x1="418" y1="84" x2="452" y2="122" stroke="#EA580C" strokeWidth="3" />
          <line x1="298" y1="180" x2="452" y2="144" stroke="#EA580C" strokeWidth="3" />
          <line x1="518" y1="132" x2="554" y2="132" stroke="#7C2D12" strokeWidth="3" />
          {/* Nodes */}
          {[
            { x: 76, y: 132, w: 96, bg: '#DCFCE7', b: '#15803D', t: isId ? '🌾 Padi' : '🌾 Rice' },
            { x: 254, y: 76, w: 100, bg: '#FEF9C3', b: '#CA8A04', t: isId ? '🦗 Belalang' : '🦗 Locust' },
            { x: 254, y: 182, w: 100, bg: '#FEF9C3', b: '#CA8A04', t: isId ? '🐭 Tikus' : '🐭 Rat' },
            { x: 392, y: 76, w: 90, bg: '#E0F2FE', b: '#0284C7', t: isId ? '🐸 Katak' : '🐸 Frog' },
            { x: 484, y: 132, w: 92, bg: '#FEE2E2', b: '#DC2626', t: isId ? '🐍 Ular ↓90%' : '🐍 Snake ↓90%' },
            { x: 586, y: 132, w: 82, bg: '#EDE9FE', b: '#6D28D9', t: isId ? '🦅 Elang' : '🦅 Eagle' },
          ].map((n) => (
            <g key={n.t}>
              <rect x={n.x - n.w / 2} y={n.y - 20} width={n.w} height="40" rx="12" fill={n.bg} stroke={n.b} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1F2933">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    // 9. Movable + Fixed Pulley System (MA = 2, W = 120 N -> F = 60 N)
    case 'chart-pulley-system':
      return (
        <svg viewBox="0 0 640 245" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Sistem Katrol Bebas + Katrol Tetap (Gesekan Diabaikan)' : 'Movable + Fixed Pulley System (Frictionless)'}
          </text>
          {/* Ceiling beam */}
          <rect x="130" y="38" width="380" height="14" rx="4" fill="#475569" />
          {/* Ropes: ceiling x=210 -> around movable pulley (250,136) -> up to fixed pulley (330,82) -> down to hand (370,170) */}
          <line x1="218" y1="52" x2="218" y2="136" stroke="#D97706" strokeWidth="4" />
          <line x1="282" y1="136" x2="298" y2="82" stroke="#D97706" strokeWidth="4" />
          <line x1="362" y1="82" x2="362" y2="165" stroke="#DC2626" strokeWidth="4" />
          <polygon points="362,175 353,159 371,159" fill="#DC2626" />
          {/* Fixed pulley */}
          <line x1="330" y1="52" x2="330" y2="82" stroke="#1F2933" strokeWidth="4" />
          <circle cx="330" cy="82" r="32" fill="#E2E8F0" stroke="#1F2933" strokeWidth="3" />
          <circle cx="330" cy="82" r="8" fill="#475569" />
          {/* Movable pulley */}
          <circle cx="250" cy="136" r="32" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <circle cx="250" cy="136" r="8" fill="#0369A1" />
          {/* Load hanging from movable pulley */}
          <line x1="250" y1="144" x2="250" y2="180" stroke="#1F2933" strokeWidth="3.5" />
          <rect x="210" y="180" width="80" height="48" rx="8" fill="#224E7A" stroke="#1F2933" strokeWidth="2.5" />
          <text x="250" y="202" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">W = 120 N</text>
          <text x="250" y="219" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="800">{isId ? 'Karung Beras' : 'Rice Sack'}</text>
          {/* Effort label */}
          <rect x="384" y="128" width="110" height="34" rx="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="439" y="150" textAnchor="middle" fill="#991B1B" fontSize="13.5" fontWeight="900">F = ? N</text>
          {/* 2 supporting rope count badge */}
          <text x="148" y="114" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0369A1">
            {isId ? '2 tali penopang' : '2 lifting ropes'}
          </text>
        </svg>
      );

    // 10. Distance–Time Motion Graph (200m in 25s -> 8 m/s)
    case 'chart-distance-time':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Grafik Jarak vs. Waktu Pesepeda (Hitung Kelajuan Rata-Rata!)' : 'Cyclist Distance vs. Time Graph (Find Average Speed!)'}
          </text>
          {[56, 98, 140, 182, 224].map((y) => (
            <line key={y} x1="76" y1={y} x2="580" y2={y} stroke="#CBD5E1" strokeDasharray="4 4" />
          ))}
          <line x1="76" y1="42" x2="76" y2="224" stroke="#1F2933" strokeWidth="2.5" />
          <line x1="76" y1="224" x2="588" y2="224" stroke="#1F2933" strokeWidth="2.5" />
          {[
            { y: 56, t: '200 m' },
            { y: 156.8, t: '80 m' },
            { y: 224, t: '0 m' },
          ].map((tk) => (
            <text key={tk.t} x="68" y={tk.y + 4} textAnchor="end" fontSize="11.5" fontWeight="800" fill="#334155">{tk.t}</text>
          ))}
          {[0, 5, 10, 15, 20, 25].map((s, i) => (
            <g key={s}>
              <line x1={76 + i * 96} y1="224" x2={76 + i * 96} y2="230" stroke="#1F2933" strokeWidth="2" />
              <text x={76 + i * 96} y="245" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#334155">{s} s</text>
            </g>
          ))}
          <text x="330" y="264" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1F2933">
            {isId ? 'Total Waktu Tempuh (detik)' : 'Total Elapsed Time (seconds)'}
          </text>
          {/* Path: (0,0)->(76,224), (10,80)->(268,156.8), (15,80)->(364,156.8), (25,200)->(556,56) */}
          <polyline points="76,224 268,156.8 364,156.8 556,56" fill="none" stroke="#2563EB" strokeWidth="4" />
          <circle cx="268" cy="156.8" r="5.5" fill="#EE7B24" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="364" cy="156.8" r="5.5" fill="#EE7B24" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="556" cy="56" r="6" fill="#15803D" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="268" y="122" width="96" height="24" rx="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          <text x="316" y="138" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400E">
            {isId ? 'Istirahat (5 s)' : 'Rest Stop (5 s)'}
          </text>
          <text x="536" y="48" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803D">(25 s, 200 m)</text>
        </svg>
      );

    // 11. Dichotomous Key (Kunci Determinasi)
    case 'chart-dichotomous-key':
      return (
        <svg viewBox="0 0 640 245" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Kunci Determinasi Dikotom Hewan Vertebrata' : 'Vertebrate Dichotomous Classification Key'}
          </text>
          {/* Tree lines */}
          <polyline points="118,128 164,128 164,74 206,74" fill="none" stroke="#1F2933" strokeWidth="2.5" />
          <polyline points="164,128 164,182 206,182" fill="none" stroke="#1F2933" strokeWidth="2.5" />
          <polyline points="384,182 418,182 418,144 452,144" fill="none" stroke="#1F2933" strokeWidth="2.5" />
          <polyline points="418,182 418,214 452,214" fill="none" stroke="#1F2933" strokeWidth="2.5" />
          {/* Root */}
          <rect x="18" y="104" width="102" height="48" rx="12" fill="#E3F1FA" stroke="#224E7A" strokeWidth="2.5" />
          <text x="69" y="125" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1D476E">{isId ? 'Bertulang' : 'Has'}</text>
          <text x="69" y="142" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1D476E">{isId ? 'Belakang' : 'Backbone'}</text>
          {/* Warm-blooded */}
          <rect x="206" y="50" width="178" height="48" rx="12" fill="#FFF0DB" stroke="#EA580C" strokeWidth="2.2" />
          <text x="295" y="71" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#9A3412">
            {isId ? '1a. Berdarah Panas' : '1a. Warm-Blooded'}
          </text>
          <text x="295" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            {isId ? 'Mamalia / Burung' : 'Mammals / Birds'}
          </text>
          {/* Cold-blooded */}
          <rect x="206" y="158" width="178" height="48" rx="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.2" />
          <text x="295" y="179" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#14532D">
            {isId ? '1b. Berdarah Dingin' : '1b. Cold-Blooded'}
          </text>
          <text x="295" y="196" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            {isId ? 'Suhu ikut lingkungan' : 'Temp matches surroundings'}
          </text>
          {/* Leaf X */}
          <rect x="452" y="118" width="172" height="48" rx="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.8" />
          <text x="538" y="139" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">
            {isId ? '2a. Sisik kering + Paru' : '2a. Dry scales + Lungs'}
          </text>
          <text x="538" y="156" textAnchor="middle" fontSize="12" fontWeight="900" fill="#DC2626">➜ {isId ? 'HEWAN X = ?' : 'ANIMAL X = ?'}</text>
          {/* Leaf Y */}
          <rect x="452" y="188" width="172" height="48" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          <text x="538" y="209" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0C4A6E">
            {isId ? '2b. Kulit lembap/lendir' : '2b. Moist slimy skin'}
          </text>
          <text x="538" y="226" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">➜ {isId ? 'Katak (Amfibi)' : 'Frog (Amphibian)'}</text>
        </svg>
      );

    // 12. Plane Mirror Reflection Angle Trap (30° to surface -> 60° to Normal!)
    case 'chart-reflection-angle':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Hukum Pemantulan Cermin Datar (Perhatikan Garis Normal!)' : 'Law of Reflection on a Plane Mirror (Watch the Normal Line!)'}
          </text>
          {/* Flat mirror surface at y=184 */}
          <rect x="80" y="184" width="480" height="14" rx="4" fill="#38BDF8" stroke="#1F2933" strokeWidth="2.5" />
          <text x="320" y="216" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0C4A6E">
            {isId ? 'Permukaan Cermin Datar' : 'Flat Plane Mirror Surface'}
          </text>
          {/* Normal line perpendicular at x=320 */}
          <line x1="320" y1="48" x2="320" y2="184" stroke="#64748B" strokeWidth="2.5" strokeDasharray="6 5" />
          <text x="320" y="42" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#475569">
            {isId ? 'Garis Normal (90°)' : 'Normal Line (90°)'}
          </text>
          {/* Incident ray at 30° from mirror (60° from normal) */}
          <line x1="126" y1="72" x2="320" y2="184" stroke="#EA580C" strokeWidth="4" />
          <polygon points="236,136 218,134 226,120" fill="#EA580C" />
          <text x="165" y="74" fontSize="11.5" fontWeight="900" fill="#C2410C">{isId ? 'Sinar Datang' : 'Incident Ray'}</text>
          {/* Reflected ray */}
          <line x1="320" y1="184" x2="514" y2="72" stroke="#2563EB" strokeWidth="4" />
          <polygon points="434,118 416,119 424,133" fill="#2563EB" />
          <text x="470" y="74" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1D4ED8">{isId ? 'Sinar Pantul' : 'Reflected Ray'}</text>
          {/* Angle 30° from mirror surface on LEFT */}
          <path d="M242,184 A78,78 0 0,1 253,145" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <text x="218" y="172" fontSize="13" fontWeight="900" fill="#EA580C">30°</text>
          {/* Target angle r from Normal on RIGHT */}
          <path d="M320,124 A60,60 0 0,1 372,154" fill="none" stroke="#2563EB" strokeWidth="3" />
          <text x="356" y="128" fontSize="14" fontWeight="900" fill="#1D4ED8">r = ?°</text>
        </svg>
      );

    // 13. Biology: Plant Cell vs Animal Cell Microscopic Comparison (OSN-K)
    case 'chart-plant-vs-animal-cell':
      return (
        <svg viewBox="0 0 640 250" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Pengamatan Mikroskop: Preparat Sel X vs. Sel Y' : 'Microscope Observation: Slide Cell X vs. Cell Y'}
          </text>
          {/* Cell X (Plant Cell - rigid hexagonal wall, chloroplasts, large vacuole) */}
          <g transform="translate(46, 42)">
            <text x="122" y="14" textAnchor="middle" fontSize="13" fontWeight="900" fill="#15803D">
              {isId ? 'Preparat Sel X' : 'Slide Cell X'}
            </text>
            <rect x="20" y="24" width="204" height="148" rx="18" fill="#166534" stroke="#1F2933" strokeWidth="3" />
            <rect x="30" y="34" width="184" height="128" rx="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
            {/* Large central vacuole */}
            <rect x="52" y="54" width="106" height="72" rx="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <text x="105" y="94" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0C4A6E">
              {isId ? 'Vakuola Besar' : 'Large Vacuole'}
            </text>
            {/* Nucleus */}
            <circle cx="182" cy="76" r="19" fill="#C084FC" stroke="#6B21A8" strokeWidth="2" />
            <text x="182" y="80" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">
              {isId ? 'Inti' : 'Nucleus'}
            </text>
            {/* Green chloroplasts */}
            {[
              [48, 44],
              [142, 44],
              [52, 144],
              [122, 144],
              [184, 128],
            ].map(([cx, cy], idx) => (
              <ellipse key={idx} cx={cx} cy={cy} rx="12" ry="6" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
            ))}
            <text x="122" y="190" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532D">
              {isId ? 'Dinding sel kaku + Kloroplas hijau' : 'Rigid cell wall + Green chloroplasts'}
            </text>
          </g>
          {/* Divider */}
          <line x1="320" y1="48" x2="320" y2="232" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 5" />
          {/* Cell Y (Animal Cell - flexible membrane, no wall, no chloroplasts) */}
          <g transform="translate(352, 42)">
            <text x="122" y="14" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">
              {isId ? 'Preparat Sel Y' : 'Slide Cell Y'}
            </text>
            <ellipse cx="122" cy="98" rx="96" ry="68" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
            {/* Central Nucleus */}
            <circle cx="122" cy="96" r="24" fill="#A855F7" stroke="#581C87" strokeWidth="2.2" />
            <text x="122" y="100" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
              {isId ? 'Inti Sel' : 'Nucleus'}
            </text>
            {/* Tiny mitochondria */}
            <ellipse cx="66" cy="76" rx="13" ry="6" fill="#FB923C" stroke="#9A3412" strokeWidth="1.5" />
            <ellipse cx="176" cy="118" rx="13" ry="6" fill="#FB923C" stroke="#9A3412" strokeWidth="1.5" />
            <circle cx="80" cy="130" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            <text x="122" y="190" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
              {isId ? 'Membran lentur • Tanpa dinding sel/kloroplas' : 'Flexible membrane • No cell wall/chloroplasts'}
            </text>
          </g>
        </svg>
      );

    // 14. Chemistry: 0-14 pH Scale & Household Acid-Base Spectrum (OSN-K)
    case 'chart-ph-scale':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Skala pH Larutan Asam (0–6), Netral (7), dan Basa (8–14)' : 'pH Scale: Acidic (0–6), Neutral (7), and Alkaline/Base (8–14)'}
          </text>
          {/* 15 pH tiles (0..14) */}
          {[
            '#DC2626', '#EF4444', '#F97316', '#FB923C', '#F59E0B', '#FACC15', '#A3E635',
            '#22C55E',
            '#14B8A6', '#06B6D4', '#0EA5E9', '#2563EB', '#4F46E5', '#7C3AED', '#6B21A8',
          ].map((col, idx) => {
            const x = 35 + idx * 38;
            return (
              <g key={idx}>
                <rect x={x} y="64" width="36" height="44" rx="6" fill={col} stroke="#1F2933" strokeWidth="1.8" />
                <text x={x + 18} y="91" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={idx >= 4 && idx <= 6 ? '#1F2933' : '#FFFFFF'}>
                  {idx}
                </text>
              </g>
            );
          })}
          {/* Region brackets */}
          <text x="168" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#DC2626">
            ← {isId ? 'ASAM KUAT — ASAM LEMAH' : 'STRONG ACID — WEAK ACID'}
          </text>
          <text x="319" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803D">
            {isId ? 'NETRAL' : 'NEUTRAL'}
          </text>
          <text x="476" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1D4ED8">
            {isId ? 'BASA LEMAH — BASA KUAT' : 'WEAK BASE — STRONG BASE'} →
          </text>
          {/* Example cards underneath */}
          {[
            { x: 92, p: 'pH 1–2', t: isId ? 'Asam Lambung (HCl)' : 'Stomach Acid (HCl)', bg: '#FEE2E2', b: '#DC2626' },
            { x: 244, p: 'pH 3', t: isId ? 'Cuka & Jeruk' : 'Vinegar & Lemon', bg: '#FFEDD5', b: '#EA580C' },
            { x: 374, p: 'pH 7', t: isId ? 'Air Murni' : 'Pure Water', bg: '#DCFCE7', b: '#15803D' },
            { x: 528, p: 'pH 9–10', t: isId ? 'Antasida / Obat Maag' : 'Antacid Medicine', bg: '#DBEAFE', b: '#2563EB' },
          ].map((ex) => (
            <g key={ex.t}>
              <rect x={ex.x - 66} y="136" width="132" height="56" rx="12" fill={ex.bg} stroke={ex.b} strokeWidth="2.2" />
              <text x={ex.x} y="158" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1F2933">{ex.p}</text>
              <text x={ex.x} y="177" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">{ex.t}</text>
            </g>
          ))}
        </svg>
      );

    // 15. Biology: 4-Chamber Human Heart Wall Thickness (OSN-K)
    case 'chart-blood-heart':
      return (
        <svg viewBox="0 0 640 250" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Penampang 4 Ruang Jantung Manusia (Perhatikan Tebal Otot!)' : '4-Chamber Human Heart Cross-Section (Watch Wall Thickness!)'}
          </text>
          {/* Heart chambers box */}
          {/* Right Atrium (viewer's left) */}
          <rect x="198" y="54" width="114" height="66" rx="16" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="3.5" />
          <text x="255" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E3A8A">
            {isId ? '1. Serambi Kanan' : '1. Right Atrium'}
          </text>
          <text x="255" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1E40AF">
            {isId ? 'Darah kaya CO₂' : 'CO₂-rich blood'}
          </text>
          {/* Left Atrium (viewer's right) */}
          <rect x="328" y="54" width="114" height="66" rx="16" fill="#FECACA" stroke="#DC2626" strokeWidth="3.5" />
          <text x="385" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill="#7F1D1D">
            {isId ? '3. Serambi Kiri' : '3. Left Atrium'}
          </text>
          <text x="385" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#991B1B">
            {isId ? 'Darah kaya O₂' : 'O₂-rich blood'}
          </text>
          {/* Right Ventricle (medium muscle wall) */}
          <rect x="198" y="130" width="114" height="84" rx="18" fill="#93C5FD" stroke="#1E40AF" strokeWidth="5.5" />
          <text x="255" y="168" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E3A8A">
            {isId ? '2. Bilik Kanan' : '2. Right Ventricle'}
          </text>
          <text x="255" y="188" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1E3A8A">
            ➜ {isId ? 'Ke Paru-Paru' : 'To Lungs'}
          </text>
          {/* Left Ventricle (EXTRA THICK muscular wall!) */}
          <rect x="328" y="130" width="118" height="86" rx="18" fill="#FCA5A5" stroke="#991B1B" strokeWidth="11" />
          <text x="387" y="168" textAnchor="middle" fontSize="12" fontWeight="900" fill="#7F1D1D">
            {isId ? '4. Bilik Kiri' : '4. Left Ventricle'}
          </text>
          <text x="387" y="188" textAnchor="middle" fontSize="10" fontWeight="900" fill="#7F1D1D">
            ➜ {isId ? 'Seluruh Tubuh!' : 'Whole Body!'}
          </text>
          {/* Callout pointing to thick wall */}
          <line x1="454" y1="176" x2="500" y2="176" stroke="#991B1B" strokeWidth="2.5" />
          <rect x="500" y="150" width="124" height="52" rx="12" fill="#FEF08A" stroke="#B45309" strokeWidth="2.2" />
          <text x="562" y="172" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400E">
            {isId ? 'Dinding Otot' : 'Thickest Muscle'}
          </text>
          <text x="562" y="190" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626">
            {isId ? 'PALING TEBAL!' : 'WALL OF ALL!'}
          </text>
          {/* Left label */}
          <rect x="20" y="150" width="152" height="46" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="96" y="170" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0C4A6E">
            {isId ? 'Otot sedang' : 'Medium muscle wall'}
          </text>
          <text x="96" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
            {isId ? '(jarak dekat ke paru)' : '(short trip to lungs)'}
          </text>
        </svg>
      );

    // 16. Biology: Complete vs Incomplete Metamorphosis (Nymph / Nimfa short-answer!)
    case 'chart-metamorphosis':
      return (
        <svg viewBox="0 0 640 240" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Perbandingan Metamorfosis Sempurna vs. Tidak Sempurna' : 'Complete vs. Incomplete Insect Metamorphosis'}
          </text>
          {/* Row 1: Complete (Butterfly) */}
          <text x="36" y="64" fontSize="12" fontWeight="900" fill="#15803D">
            🦋 {isId ? 'Sempurna (Kupu-kupu / Nyamuk): 4 Tahap' : 'Complete (Butterfly / Mosquito): 4 Stages'}
          </text>
          {[
            { x: 36, t: isId ? '1. Telur' : '1. Egg', bg: '#FEF9C3' },
            { x: 184, t: isId ? '2. Larva / Ulat' : '2. Larva', bg: '#DCFCE7' },
            { x: 332, t: isId ? '3. Pupa / Kepompong' : '3. Pupa', bg: '#E0F2FE' },
            { x: 484, t: isId ? '4. Imago (Dewasa)' : '4. Adult', bg: '#EDE9FE' },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="74" width="124" height="36" rx="10" fill={s.bg} stroke="#1F2933" strokeWidth="2" />
              <text x={s.x + 62} y="96" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1F2933">{s.t}</text>
              {i < 3 && <text x={s.x + 136} y="97" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803D">→</text>}
            </g>
          ))}
          {/* Row 2: Incomplete (Grasshopper / Cockroach) */}
          <text x="36" y="150" fontSize="12" fontWeight="900" fill="#B45309">
            🦗 {isId ? 'Tidak Sempurna (Belalang / Kecoak): 3 Tahap (Tanpa Pupa!)' : 'Incomplete (Grasshopper / Cockroach): 3 Stages (No Pupa!)'}
          </text>
          <rect x="64" y="162" width="144" height="44" rx="12" fill="#FEF9C3" stroke="#1F2933" strokeWidth="2.2" />
          <text x="136" y="189" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1F2933">
            {isId ? '1. Telur' : '1. Egg'}
          </text>
          <text x="230" y="190" textAnchor="middle" fontSize="20" fontWeight="900" fill="#EA580C">→</text>
          <rect x="252" y="160" width="152" height="48" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3" strokeDasharray="6 3" />
          <text x="328" y="182" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#991B1B">
            {isId ? '2. TAHAP X = ?' : '2. STAGE X = ?'}
          </text>
          <text x="328" y="198" textAnchor="middle" fontSize="10" fontWeight="800" fill="#7F1D1D">
            {isId ? '(Mirip induk, belum bersayap penuh)' : '(Looks like mini adult)'}
          </text>
          <text x="426" y="190" textAnchor="middle" fontSize="20" fontWeight="900" fill="#EA580C">→</text>
          <rect x="448" y="162" width="148" height="44" rx="12" fill="#FFF0DB" stroke="#EA580C" strokeWidth="2.2" />
          <text x="522" y="189" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#9A3412">
            {isId ? '3. Imago (Dewasa)' : '3. Adult (Imago)'}
          </text>
        </svg>
      );

    // 17. Chemistry: Simple Distillation Apparatus (Pemisahan Air Murni dari Air Laut)
    case 'chart-distillation':
      return (
        <svg viewBox="0 0 640 245" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Rangkaian Alat Pemisahan Air Murni dari Air Garam (Beda Titik Didih)' : 'Apparatus Separating Pure Water from Saltwater (Boiling Point Method)'}
          </text>
          {/* Heat flame under flask */}
          <path d="M120,214 Q130,192 140,214 Q130,222 120,214 Z" fill="#F97316" stroke="#DC2626" strokeWidth="1.8" />
          <text x="130" y="232" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#C2410C">
            {isId ? 'Pemanas (100°C)' : 'Burner (100°C)'}
          </text>
          {/* Boiling flask */}
          <circle cx="130" cy="160" r="40" fill="#BAE6FD" stroke="#1F2933" strokeWidth="2.5" />
          <rect x="118" y="92" width="24" height="34" fill="#E0F2FE" stroke="#1F2933" strokeWidth="2.5" />
          <text x="130" y="164" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0C4A6E">
            {isId ? 'Air + Garam' : 'Saltwater'}
          </text>
          <text x="130" y="179" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">
            {isId ? '(Garam tertinggal)' : '(Salt stays)'}
          </text>
          {/* Vapor tube up & angled down through condenser */}
          <polyline points="130,92 130,68 212,68 442,138" fill="none" stroke="#64748B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="130,92 130,68 212,68 442,138" fill="none" stroke="#E0F2FE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Condenser cooling jacket */}
          <polygon points="240,66 416,120 406,144 230,90" fill="#38BDF8" fillOpacity="0.45" stroke="#0284C7" strokeWidth="2.5" />
          <text x="330" y="76" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369A1">
            ❄️ {isId ? 'Kondensor Pendingin (Uap → Cair)' : 'Cooling Condenser (Steam → Liquid)'}
          </text>
          {/* Receiving Erlenmeyer flask */}
          <polygon points="462,140 486,140 510,206 438,206" fill="#E0F2FE" stroke="#1F2933" strokeWidth="2.5" />
          <polygon points="446,184 502,184 510,206 438,206" fill="#38BDF8" fillOpacity="0.7" />
          <circle cx="474" cy="158" r="3.5" fill="#0284C7" />
          <circle cx="474" cy="172" r="3.5" fill="#0284C7" />
          <rect x="444" y="212" width="160" height="24" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
          <text x="524" y="228" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#14532D">
            💧 {isId ? 'Destilat (Air Tawar Murni)' : 'Pure Water Distillate'}
          </text>
        </svg>
      );

    // 18. Biology: Trophic Energy Pyramid (10% Rule: 10,000 -> 1,000 -> 100 -> 10 kcal)
    case 'chart-energy-pyramid':
      return (
        <svg viewBox="0 0 640 250" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7]">
          <text x="320" y="24" textAnchor="middle" fill="#1D476E" fontSize="14" fontWeight="900">
            {isId ? 'Piramida Energi Ekosistem (Aturan 10% Transfer Energi Trofik)' : 'Ecosystem Energy Pyramid (10% Trophic Energy Transfer Law)'}
          </text>
          {/* Level 4 (Top): Consumer III */}
          <polygon points="274,44 366,44 398,86 242,86" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.5" />
          <text x="320" y="70" textAnchor="middle" fontSize="11" fontWeight="900" fill="#4C1D95">
            🦅 {isId ? 'Konsumen III: 10 kkal' : 'Consumer III: 10 kcal'}
          </text>
          {/* Level 3: Consumer II = ? */}
          <polygon points="242,86 398,86 438,132 202,132" fill="#FEF08A" stroke="#DC2626" strokeWidth="3" />
          <text x="320" y="114" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#991B1B">
            🐸 {isId ? 'Konsumen II: ? kkal' : 'Consumer II: ? kcal'}
          </text>
          {/* Level 2: Consumer I */}
          <polygon points="202,132 438,132 480,178 160,178" fill="#BBF7D0" stroke="#15803D" strokeWidth="2.5" />
          <text x="320" y="160" textAnchor="middle" fontSize="12" fontWeight="900" fill="#14532D">
            🦗 {isId ? 'Konsumen I (Herbivora): 1.000 kkal' : 'Consumer I (Herbivores): 1,000 kcal'}
          </text>
          {/* Level 1 (Base): Producers */}
          <polygon points="160,178 480,178 524,226 116,226" fill="#4ADE80" stroke="#14532D" strokeWidth="2.5" />
          <text x="320" y="207" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#052E16">
            🌾 {isId ? 'Produsen (Tumbuhan Hijau): 10.000 kkal' : 'Producers (Green Plants): 10,000 kcal'}
          </text>
          {/* Side annotation: 90% heat loss */}
          <text x="562" y="138" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#EA580C">
            {isId ? '90% hilang' : '90% lost'}
          </text>
          <text x="562" y="154" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#EA580C">
            {isId ? 'sbg panas' : 'as heat'}
          </text>
          <text x="76" y="138" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#15803D">
            {isId ? 'Hanya 10%' : 'Only 10%'}
          </text>
          <text x="76" y="154" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#15803D">
            {isId ? 'naik level!' : 'moves up!'}
          </text>
        </svg>
      );

    default:
      return null;
  }
};
