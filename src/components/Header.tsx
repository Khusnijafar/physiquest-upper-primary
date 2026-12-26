import React from 'react';
import { LangMode, UserProgress } from '../types/curriculum';
import { getActiveAvatar } from '../data/gamification';
import { BookOpen, Compass, FlaskConical, Trophy, Award, Languages, Volume2, VolumeX } from 'lucide-react';

export type NavTab = 'home' | 'chapter' | 'labs' | 'tests' | 'glossary';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  lang: LangMode;
  onChangeLang: (lang: LangMode) => void;
  progress: UserProgress;
  soundMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  lang,
  onChangeLang,
  progress,
  soundMuted,
  onToggleMute,
}) => {
  const avatar = getActiveAvatar(progress.xp, progress.selectedAvatarId);

  const navItems: Array<{ id: NavTab; icon: React.ReactNode; en: string; idLabel: string; shortEn: string; shortId: string }> = [
    { id: 'home', icon: <Compass className="w-4 h-4 sm:w-4 sm:h-4" />, en: 'Explore', idLabel: 'Beranda', shortEn: 'Home', shortId: 'Beranda' },
    { id: 'chapter', icon: <BookOpen className="w-4 h-4 sm:w-4 sm:h-4" />, en: 'Chapters', idLabel: 'Bab IPAS', shortEn: 'Chapters', shortId: 'Bab' },
    { id: 'labs', icon: <FlaskConical className="w-4 h-4 sm:w-4 sm:h-4" />, en: '12 Labs', idLabel: '12 Lab', shortEn: 'Labs', shortId: 'Lab' },
    { id: 'tests', icon: <Trophy className="w-4 h-4 sm:w-4 sm:h-4" />, en: 'Test Arena', idLabel: 'Uji Paham', shortEn: 'Tests', shortId: 'Tes' },
    { id: 'glossary', icon: <Award className="w-4 h-4 sm:w-4 sm:h-4" />, en: 'Dictionary', idLabel: 'Kamus & Rapor', shortEn: 'Badges', shortId: 'Rapor' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FAF5E8]/95 backdrop-blur-md border-b-[3px] border-[#1F2933] shadow-sm">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-5 py-2 flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Brand */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 sm:gap-2 group cursor-pointer text-left shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] flex items-center justify-center text-base sm:text-xl group-hover:rotate-6 transition">
              🌏
            </div>
            <div>
              <div className="font-editorial font-extrabold text-[15px] sm:text-xl leading-none tracking-tight text-[#1F2933]">
                IPAS<span className="text-[#D95B24]">Quest</span>!
              </div>
              <div className="text-[9px] sm:text-[11px] font-fun font-bold text-[#224E7A] leading-tight">
                Kls 4–6 • Merdeka × Cambridge
              </div>
            </div>
          </button>

          {/* Desktop Navigation (hidden on small mobile where Bottom Nav handles navigation cleanly!) */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#EE7B24] text-white border-[#1F2933] shadow-[2px_3px_0px_#1F2933]'
                      : 'bg-[#FFFDF7] text-[#1F2933] border-transparent hover:border-[#1F2933] hover:bg-[#FFF5D6]'
                  }`}
                >
                  {item.icon}
                  <span>{lang === 'id' ? item.idLabel : item.en}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Always-visible Bilingual Switcher, Sound FX Toggle & Avatar/XP Badge */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div
              className="inline-flex items-center rounded-xl border-2 border-[#1F2933] bg-[#FFFDF7] p-0.5 shadow-[2px_2px_0px_#1F2933]"
              title="Switch Language Mode / Ganti Bahasa"
            >
              <Languages className="w-3.5 h-3.5 ml-1.5 mr-1 text-[#224E7A] hidden lg:block" />
              {(['bilingual', 'id', 'en'] as LangMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => onChangeLang(m)}
                  className={`px-1.5 sm:px-2.5 min-h-[32px] sm:min-h-[34px] rounded-lg font-fun font-bold text-[10px] sm:text-xs transition cursor-pointer ${
                    lang === m
                      ? 'bg-[#224E7A] text-white'
                      : 'text-[#1F2933] hover:bg-[#E3F1FA]'
                  }`}
                >
                  {m === 'bilingual' ? 'EN+ID' : m.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={
                soundMuted
                  ? lang === 'id' ? 'Suara Efek Mati (Ketuk untuk Nyalakan)' : 'Sound FX Muted (Tap to Unmute)'
                  : lang === 'id' ? 'Suara Efek Nyala (Ketuk untuk Matikan)' : 'Sound FX On (Tap to Mute)'
              }
              className={`w-9 h-9 rounded-xl border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] flex items-center justify-center cursor-pointer transition shrink-0 ${
                soundMuted ? 'bg-[#E2E8F0] text-[#64748B]' : 'bg-[#FFFDF7] text-[#224E7A] hover:bg-[#E3F1FA]'
              }`}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onNavigate('glossary')}
              className="inline-flex items-center gap-1 px-2 sm:px-3 min-h-[36px] rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] font-fun font-bold text-[11px] sm:text-xs cursor-pointer hover:bg-[#F5B82E] shrink-0"
              title={`${lang === 'id' ? avatar.title.id : avatar.title.en} • 🔥 ${progress.streakDays}d streak`}
            >
              <span>{avatar.emoji}</span>
              <span>{progress.xp} XP</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (App-like >= 52px tap targets!) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#FFFDF7]/98 backdrop-blur-md border-t-[3px] border-[#1F2933] px-1.5 py-1.5 shadow-[0_-4px_12px_rgba(0,0,0,0.12)] print:hidden"
      >
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[48px] rounded-xl font-fun font-bold text-[10px] gap-0.5 transition cursor-pointer ${
                  active
                    ? 'bg-[#EE7B24] text-white border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933]'
                    : 'text-[#1F2933] hover:bg-[#FFF5D6]'
                }`}
              >
                {item.icon}
                <span>{lang === 'id' ? item.shortId : item.shortEn}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
