"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/site";

const verses = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
  "الرَّحْمَٰنِ الرَّحِيمِ",
  "مَالِكِ يَوْمِ الدِّينِ",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
  "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
];

const arabicDigits = ["١", "٢", "٣", "٤", "٥", "٦", "٧"];
const PAUSE_KEY = "was-fatiha-paused";

export function FatihaBanner({
  copy,
}: {
  copy: {
    heading: string;
    subheading: string;
    surahName: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    tapToPlay: string;
    credit: string;
  };
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [waiting, setWaiting] = useState(false);

  const start = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      await audio.play();
      setWaiting(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let userPaused = false;
    try {
      userPaused = window.sessionStorage.getItem(PAUSE_KEY) === "1";
    } catch {
      userPaused = false;
    }
    if (userPaused) return;

    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "touchstart"];
    const onGesture = (event: Event) => {
      const target = event.target as Node | null;
      if (target && controlsRef.current?.contains(target)) {
        remove();
        return;
      }
      void start().then((ok) => {
        if (ok) remove();
      });
    };
    const remove = () => events.forEach((name) => window.removeEventListener(name, onGesture));

    // Autoplay attempt on mount; falls back to the first user gesture when blocked.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void start().then((ok) => {
      if (!ok) {
        setWaiting(true);
        events.forEach((name) => window.addEventListener(name, onGesture, { passive: true }));
      }
    });
    return remove;
  }, [start]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        window.sessionStorage.removeItem(PAUSE_KEY);
      } catch {
        /* storage unavailable */
      }
      await start();
    } else {
      audio.pause();
      try {
        window.sessionStorage.setItem(PAUSE_KEY, "1");
      } catch {
        /* storage unavailable */
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <section className="fatiha-banner" id="surah-fatiha" aria-labelledby="fatiha-banner-title" aria-describedby="fatiha-surah-name">
      <div className="fatiha-frame">
        <p className="fatiha-dedication" lang="ar" dir="rtl" id="fatiha-banner-title">
          {copy.heading}
        </p>
        <p className="fatiha-sub ui">{copy.subheading}</p>
        <p className="fatiha-name" lang="ar" dir="rtl" id="fatiha-surah-name" title={copy.surahName}>
          سُورَةُ الفَاتِحَة
        </p>
        <p className="fatiha-text" lang="ar" dir="rtl">
          {verses.map((verse, index) => {
            const cut = verse.lastIndexOf(" ");
            return (
              <span key={verse} className="fatiha-verse">
                {verse.slice(0, cut + 1)}
                <span className="nowrap">
                  {verse.slice(cut + 1)}
                  <span className="ayah-mark" aria-label={`${index + 1}`}>
                    {arabicDigits[index]}
                  </span>
                </span>{" "}
              </span>
            );
          })}
        </p>
        <div className="fatiha-controls ui" ref={controlsRef}>
          <button type="button" className="fatiha-btn" onClick={toggle} aria-pressed={playing}>
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
            {playing ? copy.pause : copy.play}
          </button>
          <button type="button" className="fatiha-btn quiet" onClick={toggleMute} aria-pressed={muted}>
            <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
            {muted ? copy.unmute : copy.mute}
          </button>
          {waiting && !playing ? <span className="fatiha-hint">{copy.tapToPlay}</span> : null}
        </div>
        <p className="fatiha-credit ui">{copy.credit}</p>
        <audio
          ref={audioRef}
          src={assetPath("/audio/al-fatiha.mp3")}
          loop
          autoPlay
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
    </section>
  );
}
