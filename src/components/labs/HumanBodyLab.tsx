import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

const ACTIVITIES = [
  { id: 'sleep', emoji: '😴', label: { en: 'Sleeping', id: 'Tidur Pulas' }, bpm: 64, breaths: 13, desc: { en: 'Resting muscles need low oxygen → Calm, steady heart rate!', id: 'Otot beristirahat → Detak jantung tenang & napas perlahan!' } },
  { id: 'sit', emoji: '📖', label: { en: 'Reading in Class', id: 'Belajar di Kelas' }, bpm: 80, breaths: 16, desc: { en: 'Normal resting heart rate pumping oxygen smoothly to your brain!', id: 'Denyut istirahat normal mengantar oksigen lancar ke otak!' } },
  { id: 'walk', emoji: '🚶', label: { en: 'Brisk Walking', id: 'Jalan Cepat' }, bpm: 105, breaths: 24, desc: { en: 'Leg muscles activate → Heart pumps faster & lungs breathe deeper!', id: 'Otot kaki bekerja → Jantung memompa lebih cepat & napas lebih dalam!' } },
  { id: 'sprint', emoji: '🏃', label: { en: 'Sprinting / Soccer!', id: 'Lari Kencang / Bola!' }, bpm: 148, breaths: 38, desc: { en: 'Maximum muscle energy needed → Heart & lungs team up at full speed!', id: 'Energi otot maksimal → Jantung & paru-paru bekerja super cepat!' } },
];

const BODY_SYSTEMS = [
  { id: 'skeletal', emoji: '🦴', title: { en: 'Skeletal & Muscular', id: 'Sistem Gerak (Rangka & Otot)' }, path: { en: 'Brain/Nerves → Antagonistic Muscles pull → 5 Joint types bend → 206 Bones move!', id: 'Otak/Saraf → Otot Antagonis menarik → 5 Jenis Sendi menekuk → 206 Tulang bergerak!' } },
  { id: 'respiratory', emoji: '🫁', title: { en: 'Respiratory System', id: 'Sistem Pernapasan' }, path: { en: 'Nose → Trachea → Bronchi → Lungs (300M Alveoli swap O₂ & CO₂ via Diaphragm!)', id: 'Hidung → Trakea → Bronkus → Paru-paru (300 Juta Alveolus tukar O₂ & CO₂!)' } },
  { id: 'digestive', emoji: '🍎', title: { en: 'Digestive System', id: 'Sistem Pencernaan' }, path: { en: 'Mouth (Amylase) → Esophagus → Stomach (HCl) → 6m Small Intestine (Villi!) → Large Intestine', id: 'Mulut (Ptialin) → Kerongkongan → Lambung (HCl) → Usus Halus (Vili!) → Usus Besar' } },
  { id: 'circulatory', emoji: '❤️', title: { en: 'Circulatory System', id: 'Sistem Peredaran Darah' }, path: { en: '4-Chamber Heart pumps O₂ blood via Arteries → 1-Cell Capillaries → returns via Valved Veins!', id: 'Jantung 4 Ruang memompa darah lewat Arteri → Kapiler → kembali lewat Vena berkatup!' } },
];

const PLATE_ITEMS = [
  { id: 'carb', emoji: '🍚', label: { en: 'Carbs (Rice/Oats)', id: 'Karbohidrat (Nasi/Jagung)' }, role: { en: 'Main daily energy fuel!', id: 'Sumber tenaga utama!' } },
  { id: 'protein', emoji: '🐟', label: { en: 'Protein (Fish/Tempe)', id: 'Protein (Ikan/Tempe/Telur)' }, role: { en: 'Builds muscles & heals cells!', id: 'Membangun otot & sel tubuh!' } },
  { id: 'veggie', emoji: '🥦', label: { en: 'Veggies (Spinach/Carrot)', id: 'Sayuran (Bayam/Wortel)' }, role: { en: 'Vitamins, minerals & fiber!', id: 'Vitamin, mineral & serat!' } },
  { id: 'fruit', emoji: '🍌', label: { en: 'Fruits (Banana/Papaya)', id: 'Buah (Pisang/Pepaya)' }, role: { en: 'Vitamin C & immunity boost!', id: 'Vitamin C & daya tahan tubuh!' } },
  { id: 'water', emoji: '💧', label: { en: 'Clean Water (6–8 cups)', id: 'Air Putih (6–8 gelas)' }, role: { en: 'Hydrates blood & smooth digestion!', id: 'Melancarkan darah & pencernaan!' } },
];

export const HumanBodyLab: React.FC<{
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [labTab, setLabTab] = useState<'vitals' | 'muscles'>('vitals');
  const [activityId, setActivityId] = useState('sit');
  const [sysId, setSysId] = useState('circulatory');
  const [visitedSystems, setVisitedSystems] = useState<string[]>(['circulatory']);

  // Tab 2: Antagonistic Arm Muscle + Isi Piringku Meal Builder
  const [armFlexed, setArmFlexed] = useState(true);
  const [plate, setPlate] = useState<string[]>(['carb', 'protein']);

  const selectSystem = (id: string) => {
    setSysId(id);
    setVisitedSystems((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onInteract?.();
  };

  const togglePlateItem = (id: string) => {
    setPlate((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    onInteract?.();
  };

  const act = ACTIVITIES.find((a) => a.id === activityId) || ACTIVITIES[1];
  const sys = BODY_SYSTEMS.find((s) => s.id === sysId) || BODY_SYSTEMS[3];
  const pulseDuration = (60 / act.bpm).toFixed(2);
  const ecgCycles = act.bpm >= 140 ? 6 : act.bpm >= 100 ? 4 : 3;

  // Build crisp ECG heartbeat trace matching current BPM speed
  const ecgPath = Array.from({ length: ecgCycles })
    .map((_, idx) => {
      const seg = 560 / ecgCycles;
      const x = 20 + idx * seg;
      return `L${(x + seg * 0.25).toFixed(1)},36 L${(x + seg * 0.34).toFixed(1)},28 L${(x + seg * 0.42).toFixed(1)},36 L${(x + seg * 0.48).toFixed(1)},42 L${(x + seg * 0.54).toFixed(1)},8 L${(x + seg * 0.6).toFixed(1)},52 L${(x + seg * 0.66).toFixed(1)},36 L${(x + seg * 0.82).toFixed(1)},26 L${(x + seg * 0.92).toFixed(1)},36 L${(x + seg).toFixed(1)},36`;
    })
    .join(' ');

  const quests = [
    {
      id: 'body-q1',
      title: { en: 'Race Heartbeat Above 140 BPM!', id: 'Pacu Detak Jantung > 140 BPM!' },
      hint: { en: 'Switch activity to "Sprinting / Soccer!" and watch the pulse!', id: 'Pilih aktivitas "Lari Kencang / Bola!" dan amati detaknya!' },
      achieved: activityId === 'sprint',
    },
    {
      id: 'body-q2',
      title: { en: 'Measure Deep Resting Pulse (< 70 BPM)', id: 'Ukur Denyut Istirahat (< 70 BPM)' },
      hint: { en: 'Select "Sleeping / Tidur Pulas" to compare low oxygen demand!', id: 'Pilih "Tidur Pulas" untuk membandingkan kebutuhan oksigen rendah!' },
      achieved: activityId === 'sleep',
    },
    {
      id: 'body-q3',
      title: { en: 'Inspect All 4 Human Body Systems', id: 'Periksa Semua 4 Sistem Tubuh Manusia' },
      hint: { en: `Tap Skeletal, Respiratory, Digestive & Circulatory (${visitedSystems.length}/4).`, id: `Ketuk Sistem Gerak, Pernapasan, Pencernaan & Darah (${visitedSystems.length}/4).` },
      achieved: visitedSystems.length >= 4,
    },
  ];

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FEE2E2] text-[#991B1B] border border-[#C53030]">
            🫀 <Bi inline lang={lang} text={{ en: 'Human Heart, Lungs, Muscles & Nutrition Lab (Grade 6)', id: 'Lab Jantung, Paru-Paru, Otot & Gizi (Kelas 6)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Test Exercise Heart Rate, Antagonistic Muscles & Balanced Diet!', id: 'Uji Detak Jantung Olahraga, Otot Bisep–Trisep & Isi Piringku!' }} />
          </h3>
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* 2-Tab Studio Switch */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { setLabTab('vitals'); onInteract?.(); }}
          className={`px-4 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
            labTab === 'vitals' ? 'bg-[#C53030] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FEE2E2]'
          }`}
        >
          ❤️ {lang === 'id' ? '1. Monitor ECG, Paru & 4 Sistem' : '1. ECG Pulse, Lungs & 4 Systems'}
        </button>
        <button
          type="button"
          onClick={() => { setLabTab('muscles'); onInteract?.(); }}
          className={`px-4 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
            labTab === 'muscles' ? 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#E5F6DF]'
          }`}
        >
          💪 {lang === 'id' ? '2. Otot Bisep–Trisep & Isi Piringku' : '2. Arm Muscles & Balanced Plate'}
        </button>
      </div>

      {labTab === 'vitals' && (
        <div className="space-y-5">
          {/* Activity Simulator + Live ECG Trace */}
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#1E293B] text-white p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ACTIVITIES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => { setActivityId(a.id); onInteract?.(); }}
                  className={`py-2.5 px-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 cursor-pointer transition ${
                    activityId === a.id
                      ? 'bg-[#F7CB3D] text-[#1F2933] border-white shadow-[3px_3px_0px_#EE7B24]'
                      : 'bg-[#334155] text-white border-white/25 hover:bg-[#475569]'
                  }`}
                >
                  {a.emoji} {lang === 'id' ? a.label.id : a.label.en}
                </button>
              ))}
            </div>

            {/* Live ECG Monitor Strip */}
            <div className="rounded-xl bg-[#090F1D] border border-[#38BDF8]/40 px-3 py-2">
              <div className="flex items-center justify-between text-[11px] font-fun font-bold text-[#4ADE80] mb-1">
                <span>📈 LIVE ECG PULSE MONITOR</span>
                <span>{act.bpm} BPM • {act.breaths} breaths/min</span>
              </div>
              <svg viewBox="0 0 600 60" className="w-full h-12 select-none">
                <line x1="10" y1="36" x2="590" y2="36" stroke="#1E293B" strokeWidth="1.5" />
                <path
                  d={`M12,36 ${ecgPath}`}
                  fill="none"
                  stroke={act.bpm >= 140 ? '#FB7185' : '#4ADE80'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="16 6"
                  className="animate-dash-flow"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-center">
              <div className="rounded-2xl bg-[#0F172A] border border-white/20 p-4">
                <div
                  className="text-5xl inline-block"
                  style={{ animation: `pulse ${pulseDuration}s ease-in-out infinite` }}
                >
                  ❤️
                </div>
                <div className="font-fun font-bold text-3xl text-[#FB7185] mt-1">{act.bpm} BPM</div>
                <div className="text-xs text-[#CBD5E1] font-bold">Heart Rate / Detak Jantung</div>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-white/20 p-4">
                <div
                  className="text-5xl inline-block"
                  style={{ animation: `pulse ${(60 / act.breaths).toFixed(2)}s ease-in-out infinite` }}
                >
                  🫁
                </div>
                <div className="font-fun font-bold text-3xl text-[#38BDF8] mt-1">{act.breaths} / min</div>
                <div className="text-xs text-[#CBD5E1] font-bold">Breaths / Napas per Menit</div>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-white/20 p-4 text-left">
                <div className="text-xs font-fun font-bold uppercase text-[#F7CB3D]">💡 Why Does It Change?</div>
                <p className="text-xs sm:text-sm font-semibold mt-1 text-[#F8FAFC]">
                  <Bi inline lang={lang} text={act.desc} />
                </p>
              </div>
            </div>
          </div>

          {/* 4 Systems Interactive Pathway */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {BODY_SYSTEMS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSystem(s.id)}
                  className={`p-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                    sysId === s.id ? 'bg-[#C53030] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FEE2E2]'
                  }`}
                >
                  {s.emoji} {lang === 'id' ? s.title.id : s.title.en}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFF8D6] p-4 font-bold text-sm sm:text-base">
              <span className="text-xl mr-2">{sys.emoji}</span>
              <Bi inline lang={lang} text={sys.path} />
            </div>
          </div>
        </div>
      )}

      {labTab === 'muscles' && (
        <div className="space-y-5">
          {/* ANTAGONISTIC BICEPS-TRICEPS ARM SIMULATOR */}
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-editorial font-bold text-base sm:text-lg text-[#1F2933]">
                💪 <Bi inline lang={lang} text={{ en: 'Antagonistic Arm Pair: Muscles ONLY Pull!', id: 'Pasangan Otot Antagonis: Otot HANYA Menarik!' }} />
              </h4>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { setArmFlexed(true); onInteract?.(); }}
                  className={`px-3.5 py-1.5 rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                    armFlexed ? 'bg-[#C53030] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white'
                  }`}
                >
                  💪 {lang === 'id' ? 'Tekuk Lengan (Flex)' : 'Flex Arm Up'}
                </button>
                <button
                  type="button"
                  onClick={() => { setArmFlexed(false); onInteract?.(); }}
                  className={`px-3.5 py-1.5 rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                    !armFlexed ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white'
                  }`}
                >
                  ⬇️ {lang === 'id' ? 'Luruskan (Extend)' : 'Straighten Arm'}
                </button>
              </div>
            </div>

            <svg viewBox="0 0 680 220" className="w-full h-auto rounded-xl border-2 border-[#1F2933] bg-[#FFFDF7] select-none">
              {/* Shoulder Ball-and-Socket + Humerus Upper Arm Bone */}
              <circle cx="164" cy="48" r="22" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
              <rect x="150" y="54" width="28" height="114" rx="12" fill="#F1F5F9" stroke="#475569" strokeWidth="3" />
              {/* Elbow Hinge Joint */}
              <circle cx="164" cy="170" r="18" fill="#FDE047" stroke="#1F2933" strokeWidth="3" />

              {/* Forearm Bone (Rotates Up on Flex, Straightens Down/Right on Extend!) */}
              <g
                style={{
                  transformOrigin: '164px 170px',
                  transform: `rotate(${armFlexed ? -52 : 8}deg)`,
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect x="164" y="158" width="136" height="24" rx="11" fill="#F1F5F9" stroke="#475569" strokeWidth="3" />
                <circle cx="308" cy="170" r="16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
              </g>

              {/* BICEPS (Front — Contracts/Bulges when Flexed!) */}
              <ellipse
                cx="198"
                cy="112"
                rx={armFlexed ? 26 : 14}
                ry={armFlexed ? 40 : 48}
                fill={armFlexed ? '#DC2626' : '#FDA4AF'}
                stroke="#7F1D1D"
                strokeWidth="3"
              />
              {/* TRICEPS (Back — Contracts/Bulges when Extended!) */}
              <ellipse
                cx="128"
                cy="112"
                rx={armFlexed ? 13 : 24}
                ry={armFlexed ? 48 : 40}
                fill={armFlexed ? '#FDA4AF' : '#DC2626'}
                stroke="#7F1D1D"
                strokeWidth="3"
              />

              {/* Clear Status Panels on Right */}
              <rect x="366" y="24" width="290" height="74" rx="14" fill={armFlexed ? '#FEE2E2' : '#F1F5F9'} stroke={armFlexed ? '#DC2626' : '#64748B'} strokeWidth="2.5" />
              <text x="511" y="54" textAnchor="middle" fill="#991B1B" fontSize="14.5" fontWeight="900">
                1. BICEPS ({lang === 'id' ? 'Otot Bisep Depan' : 'Front Muscle'})
              </text>
              <text x="511" y="78" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="800">
                {armFlexed
                  ? lang === 'id' ? '🔴 KONTRAKSI (Memendek & Menarik!)' : '🔴 CONTRACTS (Shortens & Pulls Up!)'
                  : lang === 'id' ? '⚪ RELAKSASI (Memanjang santai)' : '⚪ RELAXES (Lengthens smoothly)'}
              </text>

              <rect x="366" y="118" width="290" height="74" rx="14" fill={!armFlexed ? '#DBEAFE' : '#F1F5F9'} stroke={!armFlexed ? '#2563EB' : '#64748B'} strokeWidth="2.5" />
              <text x="511" y="148" textAnchor="middle" fill="#1E3A8A" fontSize="14.5" fontWeight="900">
                2. TRICEPS ({lang === 'id' ? 'Otot Trisep Belakang' : 'Back Muscle'})
              </text>
              <text x="511" y="172" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="800">
                {!armFlexed
                  ? lang === 'id' ? '🔵 KONTRAKSI (Menarik Lurus!)' : '🔵 CONTRACTS (Pulls Straight!)'
                  : lang === 'id' ? '⚪ RELAKSASI (Memanjang santai)' : '⚪ RELAXES (Lengthens smoothly)'}
              </text>
            </svg>
          </div>

          {/* ISI PIRINGKU BALANCED NUTRITION BUILDER */}
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#E5F6DF] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-editorial font-bold text-base sm:text-lg text-[#14532D]">
                🍽️ <Bi inline lang={lang} text={{ en: '“Isi Piringku” Balanced Meal Builder (Tap All 5 Essential Groups!)', id: 'Penyusun Gizi Seimbang “Isi Piringku” (Pilih Semua 5 Kelompok!)' }} />
              </h4>
              <span className="px-3 py-1 rounded-full font-fun font-bold text-xs bg-white border-2 border-[#1F2933] text-[#14532D]">
                {plate.length} / 5 {plate.length === 5 ? '🌟 Balanced!' : 'Selected'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {PLATE_ITEMS.map((item) => {
                const on = plate.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePlateItem(item.id)}
                    className={`p-3 rounded-xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                      on ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
                    }`}
                  >
                    <div className="text-2xl">{item.emoji}</div>
                    <div className="font-fun font-bold text-xs mt-1 text-[#1F2933]">
                      {lang === 'id' ? item.label.id : item.label.en}
                    </div>
                    <div className="text-[11px] font-semibold opacity-85 mt-0.5">
                      {lang === 'id' ? item.role.id : item.role.en}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 text-xs sm:text-sm font-bold text-[#14532D]">
              {plate.length === 5 ? (
                <Bi inline lang={lang} text={{
                  en: '🏆 PERFECT “Isi Piringku” Meal! Carbs fuel muscles, Protein builds cells, Veggies & Fruits supply vitamins/fiber, and Water keeps blood flowing smoothly!',
                  id: '🏆 MENU “Isi Piringku” SEMPURNA! Karbohidrat beri tenaga, Protein bangun sel, Sayur & Buah pasok vitamin/serat, dan Air melancarkan aliran darah!',
                }} />
              ) : (
                <Bi inline lang={lang} text={{
                  en: `Add ${5 - plate.length} more food group(s) above to build a 100% balanced healthy meal!`,
                  id: `Tambahkan ${5 - plate.length} kelompok gizi lagi di atas untuk melengkapi menu sehat seimbang!`,
                }} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
