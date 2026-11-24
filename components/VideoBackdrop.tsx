"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO_SRC } from "@/src/config/site";
import { useReducedMotionSafe } from "@/lib/hooks";

type WindowWithIdle = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

type Props = { variant?: "home" | "inner" };

/**
 * Full-bleed background film with a poster fallback.
 * The video element is created only after first paint, and never when the
 * visitor has asked for reduced motion or is on a metered (Save-Data) link.
 */
export default function VideoBackdrop({ variant = "inner" }: Props) {
  const [mountVideo, setMountVideo] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotionSafe();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reduced) {
      setMountVideo(false);
      setReady(false);
      return;
    }

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    if (conn?.saveData || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
      return;
    }

    const win = window as WindowWithIdle;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let loadHandler: (() => void) | undefined;

    const mount = () => setMountVideo(true);

    const scheduleIdle = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(mount, { timeout: 2200 });
      } else {
        timeoutId = setTimeout(mount, 400);
      }
    };

    // Wait for the load event so the film never competes with fonts and
    // scripts for bandwidth on a slow connection.
    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      loadHandler = () => scheduleIdle();
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
      if (timeoutId) clearTimeout(timeoutId);
      if (loadHandler) window.removeEventListener("load", loadHandler);
    };
  }, [reduced]);

  useEffect(() => {
    const video = videoRef.current;
    if (!mountVideo || !video) return;

    const play = () => {
      const attempt = video.play();
      if (attempt) attempt.catch(() => setReady(false));
    };

    play();

    const onVisibility = () => {
      if (document.visibilityState === "hidden") video.pause();
      else play();
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [mountVideo]);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-poster" />
      <div className="backdrop-grid" />
      {mountVideo && !reduced ? (
        <video
          ref={videoRef}
          className="backdrop-video"
          data-ready={ready}
          src={VIDEO_SRC}
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onError={() => setReady(false)}
        />
      ) : null}
      <div
        className={`backdrop-scrim ${
          variant === "home" ? "backdrop-scrim-home" : "backdrop-scrim-inner"
        }`}
      />
    </div>
  );
}
