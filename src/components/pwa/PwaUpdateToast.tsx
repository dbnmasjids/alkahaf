import { useEffect, useState } from "react";
import { onPwaNeedRefresh } from "@/lib/pwaRegister";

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
      className="fixed inset-x-0 top-24 z-[110] mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full border-[1.5px] border-[hsl(43_80%_68%)] bg-[hsl(214_50%_8%/0.88)] text-sm text-white shadow-[0_0_0_4px_hsl(var(--gold)/0.12),0_0_22px_hsl(var(--gold)/0.28),0_14px_36px_-14px_rgba(0,0,0,0.75)] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300"
    >
      <div className="flex items-center gap-3 py-2.5 pl-3 pr-5">
        <span
          aria-hidden
          className="h-4 w-4 flex-shrink-0 rounded-full border-2 border-gold/25 border-t-[hsl(43_80%_68%)] motion-safe:animate-spin"
        />
        <p className="leading-snug">
          <span className="font-medium">Updating to the latest version</span>
          <span className="text-white/60"> · one moment</span>
        </p>
      </div>
    </div>
  );
};

export default PwaUpdateToast;
