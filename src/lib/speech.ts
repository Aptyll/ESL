/** Reads English aloud with the device's own voice. */
export interface Voice {
  speak(text: string, rate: number): Promise<void>;
}
declare global {
  interface Window {
    /** A host page can supply a better voice than the device's. */
    eslVoice?: Voice;
  }
}

export const NORMAL = 0.85;
export const SLOW = 0.6;

let turn = 0;
let broken = false;
const listeners = new Set<() => void>();
export const soundBroken = () => broken;
export const onSoundChange = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};
function setBroken(value: boolean) {
  if (broken === value) return;
  broken = value;
  listeners.forEach((l) => l());
}

export function stopSpeaking() {
  turn++;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/** Resolves when the words have been said, or when something newer is being said instead. */
export async function speak(text: string, rate = NORMAL): Promise<void> {
  stopSpeaking();
  const mine = turn;
  if (window.eslVoice) {
    try {
      await window.eslVoice.speak(text, rate);
      setBroken(false);
      return;
    } catch {
      if (mine !== turn) return;
    }
  }
  if (!('speechSynthesis' in window)) return setBroken(true);
  // Chrome cuts off clips longer than about 15 seconds, so a longer text is read one sentence at a time.
  const parts = text.length > 150 ? (text.match(/[^.!?]+(?:[.!?]+["”]?\s*|$)/g) ?? [text]) : [text];
  for (const part of parts) {
    if (mine !== turn) return;
    await say(part, rate);
  }
}

function say(text: string, rate: number) {
  return new Promise<void>((done) => {
    const u = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    u.lang = 'en-US';
    u.rate = rate;
    u.voice =
      voices.find((v) => v.lang === 'en-US' && v.localService) ?? voices.find((v) => v.lang.startsWith('en')) ?? null;
    u.onend = () => {
      setBroken(false);
      done();
    };
    u.onerror = (e) => {
      // "not-allowed" only means that the page has not been tapped yet.
      if (!['interrupted', 'canceled', 'not-allowed'].includes(e.error)) setBroken(true);
      done();
    };
    speechSynthesis.speak(u);
    // Some browsers never fire "end".
    setTimeout(done, 1500 + text.length * 160);
  });
}
