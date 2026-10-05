import { useEffect, useState } from "react";
import { onPwaNeedRefresh } from "@/pwaRegister";

/** Shown while a new build is applied; `pwaRegister` always finishes with a reload. */
const PwaUpdateToast = () => {
  const [updating, setUpdating] = useState(false);

  useEffect(() => onPwaNeedRefresh(() => setUpdating(true)), []);

  if (!updating) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-x-4 top-24 z-[110] mx-auto max-w-sm overflow-hidden rounded-2xl border border-gold/50 bg-[hsl(214_50%_10%/0.92)] text-sm text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300"
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <span
          aria-hidden
          className="h-5 w-5 flex-shrink-0 rounded-full border-2 border-gold/30 border-t-gold motion-safe:animate-spin"
        />
        <div className="leading-snug">
          <p className="font-semibold">Updating to the latest version</p>
          <p className="text-xs text-white/70">This only takes a moment…</p>
        </div>
      </div>
    </div>
  );
};

export default PwaUpdateToast;
