/**
 * Background idle image pre-decoder.
 * Warms image bitmaps sequentially during browser idle frames after initial paint
 * so scrolling past image-heavy sections never stalls Lenis with on-the-fly WebP decoding.
 */

import { DEVICE_PROFILE } from './deviceTier';

const warmedUrls = new Set<string>();

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function warmDecodeImages(urls: readonly string[]): () => void {
  // Never saturate RAM, VRAM, CPU, or mobile data on low-end / Save-Data devices
  if (DEVICE_PROFILE.isLowEnd || DEVICE_PROFILE.saveData) return () => {};

  const queue = Array.from(new Set(urls)).filter(
    (url) => Boolean(url) && !warmedUrls.has(url)
  );
  if (queue.length === 0) return () => {};

  let cancelled = false;
  let idleId: number | null = null;
  let timerId: number | null = null;
  let idx = 0;

  const scheduleNext = () => {
    if (cancelled || idx >= queue.length) return;
    const w = window as IdleWindow;
    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(decodeOne, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(decodeOne, 40);
    }
  };

  const decodeOne = () => {
    if (cancelled || idx >= queue.length) return;
    const url = queue[idx++];
    if (!url || warmedUrls.has(url)) {
      scheduleNext();
      return;
    }
    warmedUrls.add(url);

    const img = new Image();
    img.decoding = 'async';
    img.src = url;

    if (typeof img.decode === 'function') {
      img
        .decode()
        .catch(() => {
          // Ignore transient decode/network errors
        })
        .finally(scheduleNext);
    } else {
      img.onload = scheduleNext;
      img.onerror = scheduleNext;
    }
  };

  // Defer slightly so the Hero (fetchPriority="high") gets full bandwidth and main-thread priority first
  timerId = window.setTimeout(scheduleNext, 350);

  return () => {
    cancelled = true;
    const w = window as IdleWindow;
    if (idleId !== null && typeof w.cancelIdleCallback === 'function') {
      w.cancelIdleCallback(idleId);
    }
    if (timerId !== null) {
      window.clearTimeout(timerId);
    }
  };
}
