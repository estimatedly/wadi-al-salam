"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/site";

const istiadha = "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ";

const verses = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
  "الرَّحْمَٰنِ الرَّحِيمِ",
  "مَالِكِ يَوْمِ الدِّينِ",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
  "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
];

/**
 * Recited parts in order: the Isti'adha (index 0) followed by the 7 verses.
 * `start` is the second (in public/audio/al-fatiha.mp3, 58.78 s) at which the part
 * begins to be shown, placed in the middle of the pause before it. Measured with
 * ffmpeg silencedetect and confirmed with speech recognition word timestamps.
 */
const parts = [
  { text: istiadha, start: 0 },
  { text: verses[0], start: 7.25 },
  { text: verses[1], start: 13.9 },
  { text: verses[2], start: 20.21 },
  { text: verses[3], start: 24.84 },
  { text: verses[4], start: 29.64 },
  { text: verses[5], start: 36.92 },
  { text: verses[6], start: 43.43 },
];

const arabicDigits = ["١", "٢", "٣", "٤", "٥", "٦", "٧"];
const PAUSE_KEY = "was-fatiha-paused";

function partAt(time: number) {
  let index = 0;
  for (let i = 0; i < parts.length; i += 1) {
    if (time >= parts[i].start) index = i;
  }
  return index;
}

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
    fullSurah: string;
    hideSurah: string;
    istiadhaLabel: string;
  };
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Index into `parts`; 1 = first verse (shown while idle before playback).
  const [active, setActive] = useState(1);
  const [started, setStarted] = useState(false);

  const sync = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const time = audio.currentTime;
    const duration = audio.duration;
    // Keep the button state in step with the element (e.g. autoplay that began before hydration).
    setPlaying(!audio.paused);
    if (progressRef.current && Number.isFinite(duration) && duration > 0) {
      progressRef.current.style.width = `${Math.min(100, (time / duration) * 100)}%`;
    }
    if (time > 0.05 || !audio.paused) setStarted(true);
    setActive(time <= 0.05 && audio.paused ? 1 : partAt(time));
  }, []);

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
    let frame = 0;
    const tick = () => {
      sync();
      if (!audio.paused) frame = window.requestAnimationFrame(tick);
    };
    const onPlay = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(tick);
    };
    audio.addEventListener("play", onPlay);
    audio.addEventListener("timeupdate", sync);
    audio.addEventListener("seeked", sync);
    sync();
    if (!audio.paused) onPlay();
    return () => {
      window.cancelAnimationFrame(frame);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("timeupdate", sync);
      audio.removeEventListener("seeked", sync);
    };
  }, [sync]);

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

  const shown = started ? active : 1;
  const isIsti = shown === 0;

  return (
    <section
      className={`fatiha-banner${expanded ? " is-expanded" : ""}`}
      id="surah-fatiha"
      aria-labelledby="fatiha-banner-title"
      aria-describedby="fatiha-surah-name"
    >
      <div className="fatiha-frame">
        <div className="fatiha-head">
          <div className="fatiha-titles">
            <p className="fatiha-dedication" lang="ar" dir="rtl" id="fatiha-banner-title">
              {copy.heading}
            </p>
            <p className="fatiha-name" lang="ar" dir="rtl" id="fatiha-surah-name">
              سُورَةُ الفَاتِحَة
            </p>
            <p className="fatiha-sub ui">{copy.subheading}</p>
          </div>
          <div className="fatiha-controls ui" ref={controlsRef}>
            <button
              type="button"
              className="fatiha-btn fatiha-icon"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? copy.pause : copy.play}
              title={playing ? copy.pause : copy.play}
            >
              <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
            </button>
            <button
              type="button"
              className="fatiha-btn quiet fatiha-icon"
              onClick={toggleMute}
              aria-pressed={muted}
              aria-label={muted ? copy.unmute : copy.mute}
              title={muted ? copy.unmute : copy.mute}
            >
              <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
            </button>
            <button
              type="button"
              className="fatiha-btn quiet fatiha-toggle"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls="fatiha-full"
            >
              {expanded ? copy.hideSurah : copy.fullSurah}
              <span aria-hidden="true">{expanded ? "▴" : "▾"}</span>
            </button>
          </div>
        </div>

        <p className="fatiha-current" lang="ar" dir="rtl">
          <span className="fatiha-indicator" aria-hidden="true">
            {isIsti ? copy.istiadhaLabel : arabicDigits[shown - 1]}
          </span>
          <span key={shown} className="fatiha-current-text">
            {parts[shown].text}
          </span>
          {!isIsti ? (
            <span className="fatiha-count" aria-hidden="true" dir="ltr">
              {shown}/7
            </span>
          ) : null}
        </p>
        {waiting && !playing ? <p className="fatiha-hint ui">{copy.tapToPlay}</p> : null}

        <div className="fatiha-full" id="fatiha-full" hidden={!expanded}>
          <p className="fatiha-text" lang="ar" dir="rtl">
            <span className={`fatiha-verse${started && isIsti && playing ? " is-active" : ""}`}>{istiadha} </span>
            {verses.map((verse, index) => {
              const cut = verse.lastIndexOf(" ");
              const current = started && playing && shown === index + 1;
              return (
                <span key={verse} className={`fatiha-verse${current ? " is-active" : ""}`}>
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
          <p className="fatiha-credit ui">{copy.credit}</p>
        </div>

        <div className="fatiha-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>

        <audio
          ref={audioRef}
          src={assetPath("/audio/al-fatiha.mp3")}
          loop
          autoPlay
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => {
            setPlaying(false);
            sync();
          }}
        />
      </div>
    </section>
  );
}
