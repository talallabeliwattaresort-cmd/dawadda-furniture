/**
 * Lightweight one-time hardware & network capability profile.
 * Computed synchronously on boot so low-end phones, 2-4 GB RAM laptops,
 * 2-4 core CPUs, and Save-Data connections automatically run in low-overhead mode
 * (native GPU compositor scroll, lazy VRAM-bounded images, zero heavy overdraw).
 */

export interface DeviceProfile {
  isLowEnd: boolean;
  isTouch: boolean;
  saveData: boolean;
  prefersReducedMotion: boolean;
  imageLoading: 'lazy' | 'eager';
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

function detectDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      isLowEnd: false,
      isTouch: false,
      saveData: false,
      prefersReducedMotion: false,
      imageLoading: 'eager',
    };
  }

  const nav = navigator as NavigatorWithHints;
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const isTouch =
    window.matchMedia?.('(pointer: coarse)').matches ?? 'ontouchstart' in window;
  const saveData = Boolean(
    nav.connection?.saveData ||
      nav.connection?.effectiveType === 'slow-2g' ||
      nav.connection?.effectiveType === '2g' ||
      nav.connection?.effectiveType === '3g'
  );
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const lowCpu =
    typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;

  const isLowEnd = prefersReducedMotion || saveData || lowMemory || lowCpu || isTouch;

  return {
    isLowEnd,
    isTouch,
    saveData,
    prefersReducedMotion,
    imageLoading: isLowEnd ? 'lazy' : 'eager',
  };
}

export const DEVICE_PROFILE: DeviceProfile = detectDeviceProfile();

export function applyDevicePerfAttribute(): void {
  if (typeof document === 'undefined') return;
  if (DEVICE_PROFILE.isLowEnd) {
    document.documentElement.dataset.perf = 'low';
  } else {
    delete document.documentElement.dataset.perf;
  }
}
