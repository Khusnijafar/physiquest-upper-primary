import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface CultureEconomyLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const BUDGET_ITEMS = [
  {
    id: 'rice', emoji: '🍚', name: { en: 'Healthy Lunch & Water', id: 'Makan Sehat & Air Bersih' }, type: 'primary' as const,
    reason: { en: 'Food & clean water (Pangan) are Primary Needs required to survive every day!', id: 'Pangan & air bersih adalah Kebutuhan Primer yang wajib dipenuhi agar tetap hidup!' },
  },
  {
    id: 'uniform', emoji: '👕', name: { en: 'Everyday Clothing', id: 'Pakaian Sehari-hari' }, type: 'primary' as const,
    reason: { en: 'Clothing (Sandang) protects our body from heat & rain — a core Primary Need!', id: 'Pakaian (Sandang) melindungi tubuh dari panas & hujan — termasuk Kebutuhan Primer!' },
  },
  {
    id: 'house', emoji: '🏠', name: { en: 'Safe Family Home', id: 'Rumah Tempat Tinggal' }, type: 'primary' as const,
    reason: { en: 'Shelter (Papan) keeps families safe — one of the 3 Primary Needs!', id: 'Rumah (Papan) melindungi keluarga — salah satu dari 3 Kebutuhan Primer!' },
  },
  {
    id: 'books', emoji: '📚', name: { en: 'Study Books & Backpack', id: 'Buku Pelajaran & Tas' }, type: 'secondary' as const,
    reason: { en: 'Books & backpacks support school learning comfortably — Secondary Need!', id: 'Buku & tas menunjang kenyamanan belajar setelah primer terpenuhi — Kebutuhan Sekunder!' },
  },
  {
    id: 'bike', emoji: '🚲', name: { en: 'Bicycle to School', id: 'Sepeda ke Sekolah' }, type: 'secondary' as const,
    reason: { en: 'A bicycle makes travel easier & healthier — Secondary Need!', id: 'Sepeda memudahkan perjalanan ke sekolah — termasuk Kebutuhan Sekunder!' },
  },
  {
    id: 'console', emoji: '🎮', name: { en: 'Rare Game Skin', id: 'Skin Game Langka' }, type: 'tertiary' as const,
    reason: { en: 'Digital game skins are fun luxury extras you can live without — Tertiary Want!', id: 'Skin game langka hanya kesenangan/kemewahan pelengkap — Keinginan (Tersier)!' },
  },
  {
    id: 'diamond', emoji: '💎', name: { en: 'Luxury Toy Watch', id: 'Jam Mainan Mewah' }, type: 'tertiary' as const,
    reason: { en: 'Luxury accessories are Tertiary Wants — always fulfill Needs first!', id: 'Aksesori mewah adalah Kebutuhan Tersier — selalu dahulukan Primer & Sekunder!' },
  },
];

interface PocketOption {
  id: string;
  emoji: string;
  category: 'need' | 'saving' | 'want';
  cost: number;
  label: { en: string; id: string };
}

const ALLOWANCE_LIMIT = 50000;
const POCKET_OPTIONS: PocketOption[] = [
  { id: 'lunch', emoji: '🍱', category: 'need', cost: 15000, label: { en: 'Nutritious School Lunch', id: 'Makan Siang Bergizi' } },
  { id: 'stationery', emoji: '✏️', category: 'need', cost: 10000, label: { en: 'Notebook & Pencils', id: 'Buku Tulis & Pensil' } },
  { id: 'save15', emoji: '🐷', category: 'saving', cost: 15000, label: { en: 'Savings Jar (Tabungan)', id: 'Celengan Tabungan' } },
  { id: 'share5', emoji: '💛', category: 'saving', cost: 5000, label: { en: 'Class Sharing Box (Berbagi)', id: 'Kotak Berbagi Kelas' } },
  { id: 'sticker', emoji: '✨', category: 'want', cost: 5000, label: { en: 'Small Fun Stickers', id: 'Stiker Lucu Kecil' } },
  { id: 'plush', emoji: '🧸', category: 'want', cost: 35000, label: { en: 'Expensive Collectible Toy', id: 'Mainan Koleksi Mahal' } },
];

// Authentic custom mini-SVG Nusantara cultural emblems
const HeritageEmblem: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'gadang':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16">
          <path d="M6,38 Q22,38 26,12 Q32,34 40,26 Q48,34 54,12 Q58,38 74,38 L66,46 L14,46 Z" fill="#B83227" stroke="#1F2933" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="46" width="48" height="20" fill="#D9A76A" stroke="#1F2933" strokeWidth="2.5" />
          <rect x="34" y="52" width="12" height="14" fill="#7C4A27" stroke="#1F2933" strokeWidth="2" />
          <line x1="22" y1="66" x2="22" y2="74" stroke="#1F2933" strokeWidth="3" />
          <line x1="58" y1="66" x2="58" y2="74" stroke="#1F2933" strokeWidth="3" />
        </svg>
      );
    case 'subak':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16">
          <path d="M8,64 Q40,50 72,64 L72,72 L8,72 Z" fill="#2E7D32" stroke="#1F2933" strokeWidth="2" />
          <path d="M12,50 Q40,38 68,50 L72,62 Q40,50 8,62 Z" fill="#559B38" stroke="#1F2933" strokeWidth="2" />
          <path d="M18,36 Q40,26 62,36 L68,48 Q40,38 12,48 Z" fill="#81C748" stroke="#1F2933" strokeWidth="2" />
          <path d="M36,24 Q42,40 38,68" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="62" cy="18" r="9" fill="#F7CB3D" stroke="#1F2933" strokeWidth="2" />
        </svg>
      );
    case 'batik':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16">
          <rect x="10" y="10" width="60" height="60" rx="10" fill="#7C3F19" stroke="#1F2933" strokeWidth="2.5" />
          <ellipse cx="40" cy="28" rx="8" ry="12" fill="#F7CB3D" stroke="#1F2933" strokeWidth="1.5" />
          <ellipse cx="40" cy="52" rx="8" ry="12" fill="#F7CB3D" stroke="#1F2933" strokeWidth="1.5" />
          <ellipse cx="28" cy="40" rx="12" ry="8" fill="#F7CB3D" stroke="#1F2933" strokeWidth="1.5" />
          <ellipse cx="52" cy="40" rx="12" ry="8" fill="#F7CB3D" stroke="#1F2933" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="5" fill="#EE7B24" stroke="#1F2933" strokeWidth="1.5" />
        </svg>
      );
    case 'honai':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16">
          <path d="M12,46 C12,18 68,18 68,46 Z" fill="#D98B3A" stroke="#1F2933" strokeWidth="2.5" />
          <rect x="20" y="46" width="40" height="24" fill="#8C5A34" stroke="#1F2933" strokeWidth="2.5" />
          <path d="M34,70 L34,54 Q40,49 46,54 L46,70 Z" fill="#1F2933" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16">
          <path d="M10,56 L70,56 L60,68 L20,68 Z" fill="#8C5A34" stroke="#1F2933" strokeWidth="2.5" />
          <line x1="34" y1="56" x2="34" y2="16" stroke="#1F2933" strokeWidth="3" />
          <line x1="52" y1="56" x2="52" y2="24" stroke="#1F2933" strokeWidth="3" />
          <polygon points="34,18 14,50 34,50" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2" />
          <polygon points="52,26 36,50 52,50" fill="#FCE068" stroke="#1F2933" strokeWidth="2" />
          <path d="M6,72 Q22,66 40,72 T74,72" fill="none" stroke="#224E7A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

const HERITAGE_CARDS = [
  { id: 'gadang', region: 'Sumatera Barat', name: 'Rumah Gadang & Tari Piring', desc: { en: 'Minangkabau buffalo-horn curved "gonjong" roofs designed to shed heavy tropical rain & wooden stilts for earthquake safety!', id: 'Atap "gonjong" melengkung bagai tanduk kerbau khas Minangkabau penahan hujan tropis & rumah panggung tahan gempa!' } },
  { id: 'subak', region: 'Bali', name: 'Sistem Irigasi Subak', desc: { en: 'UNESCO World Heritage community water-sharing keeping Balinese rice terraces fertile under Tri Hita Karana!', id: 'Warisan Dunia UNESCO untuk pembagian air sawah terasering Bali secara adil dan harmonis (Tri Hita Karana)!' } },
  { id: 'batik', region: 'Jawa Tengah / DIY', name: 'Batik Tulis & Rumah Joglo', desc: { en: 'Wax-resist cloth art with deep philosophy (Kawung & Parang motifs) & breezy open Joglo timber architecture!', id: 'Seni kain batik tulis penuh makna filosofis (motif Kawung & Parang) serta Rumah Joglo sejuk alami!' } },
  { id: 'honai', region: 'Papua', name: 'Rumah Honai & Tari Sajojo', desc: { en: 'Warm dome-shaped wooden huts trapping cozy hearth heat in Papua’s misty mountain highlands!', id: 'Rumah kayu berkubah hangat yang menjaga panas perapian di pegunungan Papua yang dingin!' } },
  { id: 'pinisi', region: 'Sulawesi Selatan', name: 'Kapal Pinisi & Tongkonan', desc: { en: 'Legendary wooden sailing ships built by Bugis-Makassar master mariners recognized by UNESCO!', id: 'Kapal layar kayu legendaris karya pelaut ulung Bugis-Makassar yang diakui Warisan Dunia UNESCO!' } },
];

const SUPPLY_CHAINS = [
  {
    id: 'rice-chain', emoji: '🌾', product: { en: 'Paddy Rice → Nasi Uduk', id: 'Padi Sawah → Nasi Uduk' },
    prod: { emoji: '👨‍🌾', en: 'Farmers grow & harvest golden rice paddy in villages', id: 'Petani menanam & memanen padi di sawah desa' },
    dist: { emoji: '🚚', en: 'Rice mills & cargo trucks deliver rice sacks to markets', id: 'Penggilingan & truk menyalurkan beras ke pasar kota' },
    cons: { emoji: '🍽️', en: 'Families cook warm rice for nutritious daily meals!', id: 'Keluarga memasak dan menyantap nasi bergizi!' },
  },
  {
    id: 'fish-chain', emoji: '🐟', product: { en: 'Ocean Tuna → Grilled Fish', id: 'Ikan Tuna Laut → Ikan Bakar' },
    prod: { emoji: '⛵', en: 'Coastal fishers catch fresh ocean tuna at dawn', id: 'Nelayan pesisir menangkap ikan tuna segar saat fajar' },
    dist: { emoji: '🧊', en: 'Cold-box vans & fish markets distribute fresh fish inland', id: 'Mobil boks es & pedagang pasar menyalurkan ikan ke kota' },
    cons: { emoji: '😋', en: 'Families enjoy protein-rich grilled fish at dinner!', id: 'Keluarga menikmati ikan bakar kaya protein!' },
  },
  {
    id: 'batik-chain', emoji: '🎨', product: { en: 'Batik Cloth → School Uniform', id: 'Kain Batik → Seragam Sekolah' },
    prod: { emoji: '🧵', en: 'Pekalongan artisans wax-draw & dye traditional Batik', id: 'Perajin Pekalongan membatik & mewarnai kain tradisional' },
    dist: { emoji: '🏪', en: 'Cooperatives & online shops ship Batik across Indonesia & abroad', id: 'Koperasi & toko mengirim batik ke seluruh Indonesia & ekspor' },
    cons: { emoji: '🎒', en: 'Students proudly wear Batik on Nusantara Culture Day!', id: 'Siswa bangga mengenakan Batik di sekolah!' },
  },
];

export const CultureEconomyLab: React.FC<CultureEconomyLabProps> = ({
  lang,
  onInteract,
  completedQuests,
  onQuestComplete,
}) => {
  const [subTab, setSubTab] = useState<'needs' | 'budget' | 'chain' | 'heritage'>('needs');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lastFeedback, setLastFeedback] = useState<{ ok: boolean; text: { en: string; id: string } } | null>(null);
  const [activeHeritage, setActiveHeritage] = useState(HERITAGE_CARDS[0]);
  const [seenHeritage, setSeenHeritage] = useState<string[]>(['gadang']);
  const [chainIdx, setChainIdx] = useState(0);
  const [seenChains, setSeenChains] = useState<number[]>([0]);
  const [pickedBudget, setPickedBudget] = useState<string[]>(['lunch']);

  const correctCount = BUDGET_ITEMS.filter((it) => answers[it.id] === it.type).length;
  const activeChain = SUPPLY_CHAINS[chainIdx];

  const totalSpent = POCKET_OPTIONS.filter((p) => pickedBudget.includes(p.id)).reduce((s, p) => s + p.cost, 0);
  const needsCovered = pickedBudget.includes('lunch') && pickedBudget.includes('stationery');
  const savedAmount = POCKET_OPTIONS.filter((p) => pickedBudget.includes(p.id) && p.category === 'saving').reduce((s, p) => s + p.cost, 0);
  const smartBudgetPassed = totalSpent <= ALLOWANCE_LIMIT && needsCovered && savedAmount >= 15000;

  const togglePocketItem = (id: string) => {
    onInteract?.();
    setPickedBudget((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const quests = [
    {
      id: 'culture-q1',
      title: { en: 'Sort All 7 Needs vs. Wants Correctly!', id: 'Kelompokkan 7 Kebutuhan vs. Keinginan dengan Tepat!' },
      hint: { en: `Sort all 7 items in the Needs vs. Wants tab (${correctCount}/7 correct).`, id: `Kelompokkan semua 7 item di tab Needs vs. Wants (${correctCount}/7 tepat).` },
      achieved: correctCount === BUDGET_ITEMS.length,
    },
    {
      id: 'culture-q2',
      title: { en: 'Pass the Rp 50.000 Smart Kid Budget!', id: 'Lulus Tantangan Anggaran Cerdas Rp 50.000!' },
      hint: { en: 'In Budget Planner: cover Lunch + Notebook, save ≥ Rp 15.000, and stay ≤ Rp 50.000!', id: 'Di Budget Planner: penuhi Makan + Buku, tabung ≥ Rp 15.000, total ≤ Rp 50.000!' },
      achieved: smartBudgetPassed,
    },
    {
      id: 'culture-q3',
      title: { en: 'Explore Nusantara Chains & Heritage!', id: 'Jelajahi Rantai Ekonomi & Warisan Nusantara!' },
      hint: { en: `Inspect ≥ 2 Supply Chains (${seenChains.length}/2) & ≥ 3 Heritage Icons (${seenHeritage.length}/3).`, id: `Buka ≥ 2 Rantai Ekonomi (${seenChains.length}/2) & ≥ 3 Budaya Nusantara (${seenHeritage.length}/3).` },
      achieved: seenChains.length >= 2 && seenHeritage.length >= 3,
    },
  ];

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
            🎭 <Bi inline lang={lang} text={{ en: 'Social Studies Studio: Economy, Budget & Nusantara Heritage', id: 'Studio IPS: Ekonomi Cerdas, Anggaran Anak & Budaya Nusantara' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Sort Needs, Plan a Rp 50k Budget & Explore Nusantara!', id: 'Kelompokkan Kebutuhan, Atur Uang Rp 50rb & Jelajahi Nusantara!' }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'needs', label: '💰 Needs vs. Wants' },
            { id: 'budget', label: '🐷 Rp 50k Budget' },
            { id: 'chain', label: '🚚 Supply Chain' },
            { id: 'heritage', label: '🏝️ Nusantara' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setSubTab(t.id as 'needs' | 'budget' | 'chain' | 'heritage'); onInteract?.(); }}
              className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                subTab === t.id ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guided Lab Quests (+25 XP each!) */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* TAB 1: NEEDS VS WANTS WITH EXPLANATIONS */}
      {subTab === 'needs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF8D6] border-2 border-[#1F2933] px-4 py-2.5 text-sm font-fun font-bold">
            <span>🎯 <Bi inline lang={lang} text={{ en: 'Sort each item into Primer, Sekunder, or Tersier — get instant feedback!', id: 'Pilih Primer, Sekunder, atau Tersier — lihat alasan langsung!' }} /></span>
            <span className="px-3 py-0.5 rounded-full bg-white border border-[#1F2933] text-[#2B6E2A]">
              {correctCount} / {BUDGET_ITEMS.length} ✓
            </span>
          </div>

          {lastFeedback && (
            <div className={`rounded-xl border-2 px-4 py-3 text-xs sm:text-sm font-bold ${
              lastFeedback.ok ? 'bg-[#E5F6DF] border-[#3A7D34] text-[#1D5A20]' : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
            }`}>
              {lastFeedback.ok ? '✅ ' : '💡 '}
              <Bi inline lang={lang} text={lastFeedback.text} />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BUDGET_ITEMS.map((item) => {
              const picked = answers[item.id];
              const isRight = picked === item.type;
              return (
                <div key={item.id} className={`rounded-2xl border-2 border-[#1F2933] p-3.5 space-y-2 ${
                  picked ? (isRight ? 'bg-[#E5F6DF]' : 'bg-[#FEE2E2]') : 'bg-[#FAF5E8]'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-fun font-bold text-sm">
                      <span className="text-xl mr-2">{item.emoji}</span>
                      {lang === 'id' ? item.name.id : item.name.en}
                    </div>
                    <div className="flex gap-1.5">
                      {(['primary', 'secondary', 'tertiary'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [item.id]: cat }));
                            setLastFeedback({ ok: cat === item.type, text: item.reason });
                            onInteract?.();
                          }}
                          className={`px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-fun font-bold border border-[#1F2933] cursor-pointer ${
                            picked === cat ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#FFF8D6]'
                          }`}
                        >
                          {cat === 'primary' ? 'Primer' : cat === 'secondary' ? 'Sekunder' : 'Tersier'}
                        </button>
                      ))}
                    </div>
                  </div>
                  {picked && (
                    <p className="text-[11px] font-semibold opacity-90">
                      {isRight ? '✓ ' : '✗ '}
                      {lang === 'id' ? item.reason.id : item.reason.en}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: SMART KID RP 50.000 ALLOWANCE BUDGET PLANNER */}
      {subTab === 'budget' && (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-fun font-bold text-sm text-[#1F2933]">
                🐷 <Bi inline lang={lang} text={{ en: 'Weekly Pocket Money Challenge: Rp 50.000 (50–30–20 Rule!)', id: 'Tantangan Uang Saku Mingguan: Rp 50.000 (Aturan 50–30–20!)' }} />
              </div>
              <span className={`px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] ${
                totalSpent > ALLOWANCE_LIMIT ? 'bg-[#FEE2E2] text-[#991B1B]' : 'bg-[#E5F6DF] text-[#1D5A20]'
              }`}>
                Rp {totalSpent.toLocaleString('id-ID')} / Rp 50.000
              </span>
            </div>

            {/* Live Budget Meter */}
            <div className="h-4 w-full rounded-full bg-white border-2 border-[#1F2933] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${totalSpent > ALLOWANCE_LIMIT ? 'bg-[#DC2626]' : smartBudgetPassed ? 'bg-[#3A7D34]' : 'bg-[#EE7B24]'}`}
                style={{ width: `${Math.min(100, (totalSpent / ALLOWANCE_LIMIT) * 100)}%` }}
              />
            </div>

            {/* Smart Status Feedback */}
            <div className={`rounded-xl border-2 px-4 py-2.5 text-xs sm:text-sm font-bold ${
              totalSpent > ALLOWANCE_LIMIT
                ? 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
                : smartBudgetPassed
                ? 'bg-[#E5F6DF] border-[#3A7D34] text-[#1D5A20]'
                : 'bg-[#FFF8D6] border-[#E5A910] text-[#8E5300]'
            }`}>
              {totalSpent > ALLOWANCE_LIMIT ? (
                <Bi inline lang={lang} text={{ en: '⚠️ Over budget! Remove an expensive Want so total stays ≤ Rp 50.000!', id: '⚠️ Melebihi Rp 50.000! Kurangi Keinginan mahal agar anggaran tetap cukup!' }} />
              ) : smartBudgetPassed ? (
                <Bi inline lang={lang} text={{ en: '🎉 Brilliant Financial Literacy! Needs covered, Savings ≥ Rp 15.000, and within Rp 50.000!', id: '🎉 Literasi Keuangan Hebat! Kebutuhan terpenuhi, Tabungan ≥ Rp 15.000, dan hemat di bawah Rp 50.000!' }} />
              ) : (
                <Bi inline lang={lang} text={{ en: '💡 Tip: Cover both School Lunch + Notebook AND put at least Rp 15.000 into Savings!', id: '💡 Tip: Pilih Makan Siang + Buku Tulis DAN sisihkan minimal Rp 15.000 ke Celengan Tabungan!' }} />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {POCKET_OPTIONS.map((opt) => {
              const selected = pickedBudget.includes(opt.id);
              const badgeColor =
                opt.category === 'need'
                  ? 'bg-[#E5F6DF] text-[#1D5A20]'
                  : opt.category === 'saving'
                  ? 'bg-[#E3F1FA] text-[#1D476E]'
                  : 'bg-[#FFF0DB] text-[#9A3412]';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => togglePocketItem(opt.id)}
                  className={`p-3.5 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                    selected ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-white hover:bg-[#FAF5E8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl">{opt.emoji}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-fun font-bold border border-[#1F2933]/30 ${badgeColor}`}>
                      {opt.category === 'need' ? 'Need / Kebutuhan' : opt.category === 'saving' ? 'Save / Tabung' : 'Want / Keinginan'}
                    </span>
                  </div>
                  <div className="font-fun font-bold text-sm mt-2">
                    {lang === 'id' ? opt.label.id : opt.label.en}
                  </div>
                  <div className="flex items-center justify-between mt-1.5 text-xs font-extrabold text-[#1D476E]">
                    <span>Rp {opt.cost.toLocaleString('id-ID')}</span>
                    <span>{selected ? '✓ Selected' : '+ Add'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ECONOMIC SUPPLY CHAIN SIMULATOR */}
      {subTab === 'chain' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SUPPLY_CHAINS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setChainIdx(idx);
                  setSeenChains((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
                  onInteract?.();
                }}
                className={`p-3 rounded-xl border-2 border-[#1F2933] font-fun font-bold text-xs sm:text-sm cursor-pointer ${
                  chainIdx === idx ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                {c.emoji} {lang === 'id' ? c.product.id : c.product.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="rounded-2xl border-2 border-[#3A7D34] bg-[#E5F6DF] p-5 space-y-2">
              <div className="text-4xl">{activeChain.prod.emoji}</div>
              <div className="font-fun font-bold text-xs uppercase text-[#1D5A20]">1. Production / Produksi</div>
              <p className="text-xs sm:text-sm font-bold"><Bi lang={lang} text={activeChain.prod} idClassName="text-xs italic opacity-85 mt-1" /></p>
            </div>
            <div className="rounded-2xl border-2 border-[#EE7B24] bg-[#FFF0DB] p-5 space-y-2">
              <div className="text-4xl">{activeChain.dist.emoji}</div>
              <div className="font-fun font-bold text-xs uppercase text-[#B84710]">2. Distribution / Distribusi</div>
              <p className="text-xs sm:text-sm font-bold"><Bi lang={lang} text={activeChain.dist} idClassName="text-xs italic opacity-85 mt-1" /></p>
            </div>
            <div className="rounded-2xl border-2 border-[#224E7A] bg-[#E3F1FA] p-5 space-y-2">
              <div className="text-4xl">{activeChain.cons.emoji}</div>
              <div className="font-fun font-bold text-xs uppercase text-[#1D476E]">3. Consumption / Konsumsi</div>
              <p className="text-xs sm:text-sm font-bold"><Bi lang={lang} text={activeChain.cons} idClassName="text-xs italic opacity-85 mt-1" /></p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AUTHENTIC NUSANTARA HERITAGE EMBLEMS */}
      {subTab === 'heritage' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {HERITAGE_CARDS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  setActiveHeritage(h);
                  setSeenHeritage((prev) => (prev.includes(h.id) ? prev : [...prev, h.id]));
                  onInteract?.();
                }}
                className={`p-3 rounded-2xl border-2 border-[#1F2933] flex flex-col items-center cursor-pointer transition ${
                  activeHeritage.id === h.id ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                <HeritageEmblem id={h.id} />
                <div className="font-fun font-bold text-xs mt-1 text-center">{h.region}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="bg-white w-24 h-24 rounded-2xl border-2 border-[#1F2933] flex items-center justify-center shrink-0">
              <HeritageEmblem id={activeHeritage.id} />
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
