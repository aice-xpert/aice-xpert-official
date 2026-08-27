import { useEffect, useState } from "react";

const SESSION_KEY = "aice-preloaded";
const MIN_DURATION_MS = 900;
const FADE_MS = 500;

function hasPreloadedThisSession(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Full-screen branded splash shown once per browser session, on the very first page load.
 * SPA route changes never remount this (mounted once at the App root), so it won't replay
 * when navigating between pages.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(() => !hasPreloadedThisSession());
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let raf = 0;
    let cancelled = false;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.min(90, (elapsed / MIN_DURATION_MS) * 90));
      if (elapsed < MIN_DURATION_MS && !cancelled) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, MIN_DURATION_MS - elapsed);
      window.setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        window.setTimeout(() => {
          if (cancelled) return;
          setLeaving(true);
          window.setTimeout(() => {
            if (cancelled) return;
            setVisible(false);
            try {
              sessionStorage.setItem(SESSION_KEY, "1");
            } catch {
              // sessionStorage unavailable (private mode, etc.) — harmless to skip.
            }
          }, FADE_MS);
        }, 150);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", finish);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`app-preloader${leaving ? " app-preloader--leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading AICE XPERT">
      <div className="app-preloader__inner">
        <img
          src="/assets/imgs/template/logo/aice-logo_2.png"
          alt="AICE XPERT"
          className="app-preloader__logo brand-logo-swap"
          width={220}
          height={47}
        />
        <div className="app-preloader__bar" aria-hidden="true">
          <span className="app-preloader__bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
