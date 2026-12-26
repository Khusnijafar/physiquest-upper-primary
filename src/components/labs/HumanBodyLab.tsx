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
  { id: 'skeletal', emoji: '🦴', title: { en: 'Skeletal & Muscular', id: 'Sistem Gerak (Rangka & Otot)' }, path: { en: 'Brain/Nerves → Muscles pull → Joints bend → 206 Bones move!', id: 'Otak/Saraf → Otot berkontraksi → Sendi menekuk → 206 Tulang bergerak!' } },
  { id: 'respiratory', emoji: '🫁', title: { en: 'Respiratory System', id: 'Sistem Pernapasan' }, path: { en: 'Nose → Trachea → Bronchi → Lungs (Alveoli swap O₂ & CO₂!)', id: 'Hidung → Trakea → Bronkus → Paru-paru (Alveolus tukar O₂ & CO₂!)' } },
  { id: 'digestive', emoji: '🍎', title: { en: 'Digestive System', id: 'Sistem Pencernaan' }, path: { en: 'Mouth → Esophagus → Stomach → Small Intestine (nutrients!) → Large Intestine', id: 'Mulut → Kerongkongan → Lambung → Usus Halus (serap sari!) → Usus Besar' } },
  { id: 'circulatory', emoji: '❤️', title: { en: 'Circulatory System', id: 'Sistem Peredaran Darah' }, path: { en: 'Heart pumps O₂ blood via Arteries → Capillaries → returns via Veins!', id: 'Jantung memompa darah ber-O₂ lewat Arteri → Kapiler → kembali lewat Vena!' } },
];

export const HumanBodyLab: React.FC<{
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [activityId, setActivityId] = useState('sit');
  const [sysId, setSysId] = useState('circulatory');
  const [visitedSystems, setVisitedSystems] = useState<string[]>(['circulatory']);

  const selectSystem = (id: string) => {
    setSysId(id);
    setVisitedSystems((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onInteract?.();
  };

  const act = ACTIVITIES.find((a) => a.id === activityId) || ACTIVITIES[1];
  const sys = BODY_SYSTEMS.find((s) => s.id === sysId) || BODY_SYSTEMS[3];
  const pulseDuration = (60 / act.bpm).toFixed(2);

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
            🫀 <Bi inline lang={lang} text={{ en: 'Human Heart, Lungs & Body Systems Lab (Grade 6)', id: 'Lab Jantung, Paru-Paru & Sistem Tubuh (Kelas 6)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Test Exercise Heart Rate & Inspect All 4 Body Systems!', id: 'Uji Detak Jantung Saat Olahraga & Cek 4 Sistem Tubuh!' }} />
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

      {/* Activity Simulator */}
      <div className="rounded-2xl border-2 border-[#1F2933] bg-[#1E293B] text-white p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ACTIVITIES.map((a) => (
            <button
              key={a.id}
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
            <div className="text-5xl animate-bounce" style={{ animationDuration: `${(60 / act.breaths / 2).toFixed(2)}s` }}>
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
  );
};
