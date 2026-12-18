import { useCallback, useRef, useState } from "react";

export function useSound() {
  const audioRef = useRef(null);
  const muteRef = useRef(false);
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem("bm-mute") === "1";
    } catch {
      return false;
    }
  });
  muteRef.current = muted;

  const tone = useCallback((frequency, delay, duration, type, volume) => {
    if (muteRef.current) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioRef.current = audioRef.current || new AudioCtx();
      const audio = audioRef.current;
      if (audio.state === "suspended") audio.resume();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime + delay;
      oscillator.type = type || "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume || 0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    } catch {
      /* audio is optional */
    }
  }, []);

  const sfx = useCallback(
    (kind) => {
      if (kind === "tap") tone(520, 0, 0.06, "triangle", 0.1);
      else if (kind === "ok") {
        tone(660, 0, 0.14);
        tone(880, 0.12, 0.14);
        tone(1320, 0.24, 0.28);
      } else if (kind === "no") {
        tone(220, 0, 0.2, "sawtooth", 0.1);
        tone(165, 0.16, 0.3, "sawtooth", 0.1);
      } else if (kind === "win") {
        [523, 659, 784, 1047].forEach((frequency, index) => {
          tone(frequency, index * 0.13, 0.25);
        });
      } else if (kind === "done") {
        tone(587, 0, 0.12);
        tone(784, 0.1, 0.25);
      }
    },
    [tone],
  );

  const toggleMute = useCallback(() => {
    const next = !muteRef.current;
    muteRef.current = next;
    setMuted(next);
    try {
      localStorage.setItem("bm-mute", next ? "1" : "0");
    } catch {
      /* storage may be blocked */
    }
    if (!next) sfx("tap");
  }, [sfx]);

  return { muted, toggleMute, sfx };
}
