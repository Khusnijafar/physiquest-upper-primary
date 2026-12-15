import React from 'react';
import { LangMode, UserProgress } from '../types/curriculum';
import { BookOpen, Compass, FlaskConical, Trophy, Award, Languages } from 'lucide-react';

export type NavTab = 'home' | 'chapter' | 'labs' | 'tests' | 'glossary';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  lang: LangMode;
  onChangeLang: (lang: LangMode) => void;
  progress: UserProgress;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  lang,
  onChangeLang,
  progress,
}) => {
  const rank =
    progress.xp >= 600
      ? { en: 'Grand Physicist', id: 'Fisikawan Juara', icon: '🏆' }
      : progress.xp >= 300
        ? { en: 'Lab Scientist', id: 'Ilmuwan Lab', icon: '🔬' }
        : progress.xp >= 100
          ? { en: 'Science Scout', id: 'Penjelajah Sains', icon: '🧭' }
          : { en: 'Junior Explorer', id: 'Penjelajah Cilik', icon: '🌟' };

  const navItems: Array<{ id: NavTab; icon: React.ReactNode; en: string; idLabel: string }> = [
    { id: 'home', icon: <Compass className="w-4 h-4" />, en: 'Explore', idLabel: 'Beranda' },
    { id: 'chapter', icon: <BookOpen className="w-4 h-4" />, en: 'Chapters', idLabel: 'Bab Materi' },
    { id: 'labs', icon: <FlaskConical className="w-4 h-4" />, en: 'Virtual Labs', idLabel: 'Lab Virtual' },
    { id: 'tests', icon: <Trophy className="w-4 h-4" />, en: 'Test Arena', idLabel: 'Uji Pemahaman' },
    { id: 'glossary', icon: <Award className="w-4 h-4" />, en: 'Dictionary', idLabel: 'Kamus & Piala' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF5E8]/95 backdrop-blur-md border-b-[3px] border-[#1F2933] shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] flex items-center justify-center text-xl group-hover:rotate-6 transition">
            ☀️
          </div>
          <div>
            <div className="font-editorial font-extrabold text-lg sm:text-xl leading-none tracking-tight text-[#1F2933]">
              Physi<span className="text-[#D95B24]">Quest</span>!
            </div>
            <div className="text-[10px] sm:text-[11px] font-fun font-bold text-[#224E7A] leading-tight">
              Merdeka × Cambridge • Upper Primary
            </div>
          </div>
        </button>

        {/* Nav Links */}
        <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-0.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EE7B24] text-white border-[#1F2933] shadow-[2px_3px_0px_#1F2933]'
                    : 'bg-[#FFFDF7] text-[#1F2933] border-transparent hover:border-[#1F2933] hover:bg-[#FFF5D6]'
                }`}
              >
                {item.icon}
                <span>
                  {lang === 'id' ? item.idLabel : lang === 'en' ? item.en : `${item.en}`}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher & XP */}
        <div className="flex items-center gap-2">
          {/* Bilingual Switcher */}
          <div
            className="inline-flex items-center rounded-xl border-2 border-[#1F2933] bg-[#FFFDF7] p-0.5 shadow-[2px_2px_0px_#1F2933]"
            title="Switch Language Mode / Ganti Bahasa"
          >
            <Languages className="w-3.5 h-3.5 ml-1.5 mr-1 text-[#224E7A] hidden sm:block" />
            {(['bilingual', 'id', 'en'] as LangMode[]).map((m) => (
              <button
                key={m}
                onClick={() => onChangeLang(m)}
                className={`px-2 py-1 rounded-lg font-fun font-bold text-[11px] sm:text-xs transition cursor-pointer ${
                  lang === m
                    ? 'bg-[#224E7A] text-white'
                    : 'text-[#1F2933] hover:bg-[#E3F1FA]'
                }`}
              >
                {m === 'bilingual' ? 'EN+ID' : m.toUpperCase()}
              </button>
            ))}
          </div>

          {/* XP Badge */}
          <button
            onClick={() => onNavigate('glossary')}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] font-fun font-bold text-xs cursor-pointer hover:bg-[#F5B82E]"
            title="View Trophy Room"
          >
            <span>{rank.icon}</span>
            <span>{progress.xp} XP</span>
          </button>
        </div>
      </div>
    </header>
  );
};
