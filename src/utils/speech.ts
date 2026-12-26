// Safe zero-dependency Web Speech API helper for bilingual English & Indonesian read-aloud
export const speakText = (text: string, locale: 'en-US' | 'id-ID' = 'en-US') => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = locale === 'en-US' ? 0.92 : 0.96;
    utterance.pitch = 1.04;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore in unsupported browsers
  }
};

export const stopSpeaking = () => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
};
