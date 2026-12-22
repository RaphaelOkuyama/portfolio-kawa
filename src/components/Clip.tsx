"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { phoneScreen } from "@/lib/content";

const watchScreen = (changed: () => void) => {
  const query = matchMedia(phoneScreen);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

type Props = { src: string; phoneSrc?: string; play: string; pause: string };

/** Muted loop over a project image. Plays only while on screen; reduced motion and weak devices start on the still image. */
export function Clip({ src, phoneSrc, play, pause }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [visible, setVisible] = useState(false);
  const phone = useSyncExternalStore(watchScreen, () => matchMedia(phoneScreen).matches, () => false);
  const file = phone ? phoneSrc : src;

  useEffect(() => {
    const root = document.documentElement.classList;
    setOn(!root.contains("rm") && !root.contains("lite"));
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (video.current) io.observe(video.current);
    return () => io.disconnect();
  }, [file]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // the browser may refuse autoplay (low power mode): keep the still image and offer the button
    v.muted = true; // React drops the attribute on server-rendered videos, and sound blocks autoplay
    if (on && visible) v.play().catch((e: DOMException) => e.name === "NotAllowedError" && setOn(false));
    else v.pause();
  }, [on, visible, file]);

  if (!file) return null;
  return (
    <>
      <video
        key={file}
        ref={video}
        className="clip"
        src={file}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={(e) => (e.currentTarget.dataset.started = "")}
      />
      <button type="button" className="clip-btn" data-on={on} aria-label={on ? pause : play} onClick={() => setOn(!on)}>
        <span aria-hidden="true" />
      </button>
    </>
  );
}
