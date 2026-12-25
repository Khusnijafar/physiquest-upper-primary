import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';

const HISTORY_EVENTS = [
  { year: '1600s', emoji: '🌶️', title: { en: 'Spice Islands Trade', id: 'Jalur Rempah Nusantara' }, detail: { en: 'Maluku’s cloves & nutmeg attract European explorers across the Indian Ocean, sparking resistance by regional heroes like Pattimura & Hasanuddin.', id: 'Cengkeh & pala Maluku menarik penjelajah Eropa hingga memicu perlawanan heroik Pattimura, Diponegoro, Cut Nyak Dien & Hasanuddin.' } },
  { year: '1908', emoji: '📚', title: { en: 'Budi Utomo Awakening', id: 'Kebangkitan Nasional (Budi Utomo)' }, detail: { en: 'Indonesian students establish Budi Utomo on 20 May 1908, shifting the struggle toward modern education & national unity!', id: 'Pelajar Indonesia mendirikan Budi Utomo pada 20 Mei 1908, memulai perjuangan lewat pendidikan & persatuan bangsa!' } },
  { year: '1928', emoji: '✊', title: { en: 'Sumpah Pemuda (Youth Pledge)', id: 'Sumpah Pemuda (28 Okt 1928)' }, detail: { en: 'Youth from Sumatra, Java, Sulawesi, Ambon & beyond vow: One Homeland, One Nation, One Unifying Language — Bahasa Indonesia!', id: 'Pemuda dari seluruh Nusantara berikrar: Satu Tanah Air, Satu Bangsa, dan Satu Bahasa Persatuan — Bahasa Indonesia!' } },
  { year: '1945', emoji: '🇮🇩', title: { en: 'Proclamation of Independence!', id: 'Proklamasi Kemerdekaan (17 Agt 1945)' }, detail: { en: 'Ir. Soekarno & Drs. Moh. Hatta proclaim Indonesia’s Independence at Jl. Pegangsaan Timur 56, Jakarta!', id: 'Ir. Soekarno & Drs. Moh. Hatta memproklamasikan Kemerdekaan Indonesia di Jl. Pegangsaan Timur 56 Jakarta!' } },
  { year: '1967', emoji: '🌏', title: { en: 'Co-Founding ASEAN', id: 'Pendirian ASEAN (8 Agt 1967)' }, detail: { en: 'Indonesia joins Malaysia, Thailand, Singapore & the Philippines in Bangkok to build peaceful Southeast Asian cooperation!', id: 'Indonesia bersama Malaysia, Thailand, Singapura & Filipina mendirikan ASEAN demi perdamaian Asia Tenggara!' } },
];

export const IndonesiaWorldLab: React.FC<{ lang: LangMode; onInteract?: () => void }> = ({ lang, onInteract }) => {
  const [wibHour, setWibHour] = useState(7);
  const [histIdx, setHistIdx] = useState(3);

  const formatClock = (h: number) => `${String(h % 24).padStart(2, '0')}:00`;
  const witaHour = (wibHour + 1) % 24;
  const witHour = (wibHour + 2) % 24;
  const ev = HISTORY_EVENTS[histIdx];

  return (
    <div className="space-y-5">
      {/* PART 1: INTERACTIVE 3 TIME ZONES CONVERTER */}
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3ECFA] text-[#1D3E63] border border-[#1D4E89]">
            🕒 <Bi inline lang={lang} text={{ en: 'Indonesia 3 Time Zones Live Simulator (WIB / WITA / WIT)', id: 'Simulator 3 Zona Waktu Indonesia (WIB / WITA / WIT)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Slide the Clock Across Indonesia’s 5,100 km Archipelago!', id: 'Geser Jam & Bandingkan Waktu di Seluruh Nusantara!' }} />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFF0DB] p-4">
            <div className="text-xs font-fun font-bold text-[#B84710]">WIB (UTC +7) • Barat</div>
            <div className="font-fun font-bold text-3xl text-[#1F2933] mt-1">{formatClock(wibHour)}</div>
            <div className="text-xs font-semibold mt-1">Sumatra, Jawa, Kalbar, Kalteng</div>
          </div>
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFF8D6] p-4">
            <div className="text-xs font-fun font-bold text-[#9A6500]">WITA (UTC +8) • Tengah (+1h)</div>
            <div className="font-fun font-bold text-3xl text-[#1F2933] mt-1">{formatClock(witaHour)}</div>
            <div className="text-xs font-semibold mt-1">Bali, NTB, NTT, Sulawesi, Kaltim</div>
          </div>
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#E3F1FA] p-4">
            <div className="text-xs font-fun font-bold text-[#1D476E]">WIT (UTC +9) • Timur (+2h)</div>
            <div className="font-fun font-bold text-3xl text-[#1F2933] mt-1">{formatClock(witHour)}</div>
            <div className="text-xs font-semibold mt-1">Maluku & Seluruh Papua</div>
          </div>
        </div>

        <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4">
          <label className="block font-fun font-bold text-sm mb-2">
            ⏰ <Bi inline lang={lang} text={{ en: `Change Jakarta (WIB) Clock: ${formatClock(wibHour)}`, id: `Geser Waktu Jakarta (WIB): ${formatClock(wibHour)}` }} />
          </label>
          <input
            type="range"
            min={0}
            max={23}
            value={wibHour}
            onChange={(e) => { setWibHour(Number(e.target.value)); onInteract?.(); }}
            className="w-full accent-[#224E7A] cursor-pointer"
          />
          <p className="text-xs font-semibold opacity-80 mt-1">
            <Bi inline lang={lang} text={{ en: 'Because Earth rotates West → East, Papua (WIT) greets sunrise 2 hours earlier than Jakarta (WIB)!', id: 'Karena Bumi berotasi Barat → Timur, Papua (WIT) melihat matahari terbit 2 jam lebih awal dari Jakarta (WIB)!' }} />
          </p>
        </div>
      </div>

      {/* PART 2: INTERACTIVE HISTORY TIMELINE */}
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
        <h4 className="font-editorial font-extrabold text-xl">
          🇮🇩 <Bi inline lang={lang} text={{ en: 'Interactive Indonesian History & ASEAN Timeline', id: 'Linimasa Interaktif Sejarah Kemerdekaan & ASEAN' }} />
        </h4>

        <div className="grid grid-cols-5 gap-2">
          {HISTORY_EVENTS.map((h, i) => (
            <button
              key={h.year}
              onClick={() => { setHistIdx(i); onInteract?.(); }}
              className={`py-2.5 px-2 rounded-xl border-2 border-[#1F2933] text-center cursor-pointer transition ${
                histIdx === i ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-[#FAF5E8] hover:bg-[#FFF8D6]'
              }`}
            >
              <div className="text-xl">{h.emoji}</div>
              <div className="font-fun font-bold text-xs sm:text-sm mt-0.5">{h.year}</div>
            </button>
          ))}
        </div>

        <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFF8D6] p-5 flex items-start gap-4">
          <div className="text-4xl bg-white w-16 h-16 rounded-2xl border-2 border-[#1F2933] flex items-center justify-center shrink-0">
            {ev.emoji}
          </div>
          <div>
            <div className="font-fun font-bold text-xs text-[#B84710] uppercase">Milestone • {ev.year}</div>
            <h5 className="font-editorial font-extrabold text-xl mt-0.5">
              <Bi lang={lang} text={ev.title} idClassName="text-sm text-[#224E7A] italic" />
            </h5>
            <p className="text-xs sm:text-sm font-semibold text-[#334155] mt-1.5">
              <Bi lang={lang} text={ev.detail} idClassName="text-xs italic opacity-85 mt-1" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
