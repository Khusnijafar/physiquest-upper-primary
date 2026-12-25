import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';

const BUDGET_ITEMS = [
  { id: 'rice', emoji: '🍚', name: { en: 'Healthy Lunch & Water', id: 'Makan Sehat & Air Bersih' }, type: 'primary' as const },
  { id: 'uniform', emoji: '👕', name: { en: 'School Clothes', id: 'Pakaian Layak' }, type: 'primary' as const },
  { id: 'house', emoji: '🏠', name: { en: 'Safe Family Home', id: 'Rumah Tempat Tinggal' }, type: 'primary' as const },
  { id: 'books', emoji: '📚', name: { en: 'Study Books & Backpack', id: 'Buku Pelajaran & Tas' }, type: 'secondary' as const },
  { id: 'bike', emoji: '🚲', name: { en: 'Bicycle to School', id: 'Sepeda ke Sekolah' }, type: 'secondary' as const },
  { id: 'console', emoji: '🎮', name: { en: 'Rare Game Skin', id: 'Skin Game Langka' }, type: 'tertiary' as const },
  { id: 'diamond', emoji: '💎', name: { en: 'Luxury Toy Watch', id: 'Jam Mainan Mewah' }, type: 'tertiary' as const },
];

const HERITAGE_CARDS = [
  { id: 'gadang', emoji: '🏯', region: 'Sumatera Barat', name: 'Rumah Gadang & Tari Piring', desc: { en: 'Minangkabau buffalo-horn curved roofs designed to shed heavy tropical rain!', id: 'Atap melengkung bagai tanduk kerbau khas Minangkabau yang kokoh menghadapi hujan tropis!' } },
  { id: 'subak', emoji: '🌾', region: 'Bali', name: 'Sistem Irigasi Subak', desc: { en: 'UNESCO World Heritage community water-sharing keeping Balinese rice terraces fertile!', id: 'Warisan Dunia UNESCO untuk pembagian air sawah terasering Bali secara adil dan harmonis!' } },
  { id: 'batik', emoji: '🎨', region: 'Jawa Tengah / DIY', name: 'Batik Tulis & Rumah Joglo', desc: { en: 'Wax-resist cloth art with deep philosophy & spacious Joglo timber architecture!', id: 'Seni kain batik tulis penuh makna filosofis & arsitektur kayu Rumah Joglo!' } },
  { id: 'honai', emoji: '🛖', region: 'Papua', name: 'Rumah Honai & Tari Sajojo', desc: { en: 'Warm dome-shaped wooden huts keeping families cozy in Papua’s misty mountain highlands!', id: 'Rumah kayu berkubah hangat di dataran tinggi pegunungan Papua yang sejuk!' } },
  { id: 'pinisi', emoji: '⛵', region: 'Sulawesi Selatan', name: 'Kapal Pinisi & Rumah Tongkonan', desc: { en: 'Legendary wooden sailing ships built by Bugis-Makassar master mariners!', id: 'Kapal layar kayu legendaris karya pelaut ulung Bugis-Makassar yang mendunia!' } },
];

export const CultureEconomyLab: React.FC<{ lang: LangMode; onInteract?: () => void }> = ({ lang, onInteract }) => {
  const [subTab, setSubTab] = useState<'needs' | 'heritage'>('needs');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeHeritage, setActiveHeritage] = useState(HERITAGE_CARDS[0]);

  const correctCount = BUDGET_ITEMS.filter((it) => answers[it.id] === it.type).length;

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
            🎭 <Bi inline lang={lang} text={{ en: 'Social Studies Studio: Economy & Nusantara Heritage', id: 'Studio IPS: Ekonomi Cerdas & Warisan Budaya Nusantara' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Sort Needs vs. Wants & Explore Nusantara Culture!', id: 'Kelompokkan Kebutuhan & Jelajahi Budaya Nusantara!' }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setSubTab('needs'); onInteract?.(); }}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'needs' ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            💰 Needs vs. Wants
          </button>
          <button
            onClick={() => { setSubTab('heritage'); onInteract?.(); }}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'heritage' ? 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            🏝️ Nusantara Culture
          </button>
        </div>
      </div>

      {subTab === 'needs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-[#FFF8D6] border-2 border-[#1F2933] px-4 py-2.5 text-sm font-fun font-bold">
            <span>🎯 <Bi inline lang={lang} text={{ en: 'Classify each item: Primary (Primer), Secondary (Sekunder), or Want (Tersier)!', id: 'Klasifikasikan tiap benda: Primer, Sekunder, atau Tersier!' }} /></span>
            <span className="px-3 py-0.5 rounded-full bg-white border border-[#1F2933] text-[#2B6E2A]">
              {correctCount} / {BUDGET_ITEMS.length} ✓
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BUDGET_ITEMS.map((item) => {
              const picked = answers[item.id];
              const isRight = picked === item.type;
              return (
                <div key={item.id} className={`rounded-2xl border-2 border-[#1F2933] p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 ${
                  picked ? (isRight ? 'bg-[#E5F6DF]' : 'bg-[#FEE2E2]') : 'bg-[#FAF5E8]'
                }`}>
                  <div className="font-fun font-bold text-sm">
                    <span className="text-xl mr-2">{item.emoji}</span>
                    {lang === 'id' ? item.name.id : item.name.en}
                  </div>
                  <div className="flex gap-1.5">
                    {(['primary', 'secondary', 'tertiary'] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setAnswers((prev) => ({ ...prev, [item.id]: cat })); onInteract?.(); }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-fun font-bold border border-[#1F2933] cursor-pointer ${
                          picked === cat ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#FFF8D6]'
                        }`}
                      >
                        {cat === 'primary' ? 'Primer' : cat === 'secondary' ? 'Sekunder' : 'Tersier'}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'heritage' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {HERITAGE_CARDS.map((h) => (
              <button
                key={h.id}
                onClick={() => { setActiveHeritage(h); onInteract?.(); }}
                className={`p-3 rounded-2xl border-2 border-[#1F2933] text-center cursor-pointer transition ${
                  activeHeritage.id === h.id ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                <div className="text-3xl">{h.emoji}</div>
                <div className="font-fun font-bold text-xs mt-1">{h.region}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="text-6xl bg-white w-24 h-24 rounded-2xl border-2 border-[#1F2933] flex items-center justify-center shrink-0">
              {activeHeritage.emoji}
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                🇮🇩 {activeHeritage.region}
              </span>
              <h4 className="font-editorial font-extrabold text-2xl mt-1">{activeHeritage.name}</h4>
              <p className="text-sm font-semibold text-[#334155] mt-1">
                <Bi lang={lang} text={activeHeritage.desc} idClassName="text-xs italic opacity-85 mt-1" />
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
