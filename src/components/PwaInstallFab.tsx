import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { BadgeCheck, Download, MoreVertical, Share, WifiOff, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { goldGlowButton } from "@/lib/styles";

/** Lets the cinematic intro and hero settle before the tip card takes focus. */
const AUTO_OPEN_DELAY_MS = 4500;

/** Section pages already use bottom-left for their Back arrow, so the button is homepage-only. */
const FAB_PATH = "/";

const dialogButtonBase =
  "relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-medium transition-[background-color,border-color,box-shadow,filter] duration-300 focus-visible:outline-none focus-visible:ring-2";

const laterButtonClass = `${dialogButtonBase} border border-white/80 bg-white/45 text-foreground/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(0,0,0,0.25)] hover:border-gold/40 hover:bg-white/70 hover:text-foreground focus-visible:ring-gold`;

const installButtonClass = `${dialogButtonBase} border border-[hsl(38_60%_48%/0.5)] bg-[linear-gradient(180deg,hsl(40_72%_66%)_0%,hsl(38_62%_54%)_100%)] text-[hsl(215_32%_14%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_6px_16px_-8px_hsl(38_70%_40%/0.7)] hover:brightness-105 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_8px_20px_-8px_hsl(38_70%_40%/0.85)] focus-visible:ring-primary`;

const benefits = [
  { icon: Zap, label: "Opens instantly" },
  { icon: WifiOff, label: "Works offline" },
  { icon: BadgeCheck, label: "No app store" },
] as const;

const iosSteps: ReactNode[] = [
  <>
    Tap <Share className="inline h-4 w-4 -translate-y-px text-gold-deep" aria-hidden /> <strong className="font-semibold text-foreground">Share</strong> in Safari
  </>,
  <>
    Choose <strong className="font-semibold text-foreground">Add to Home Screen</strong>
  </>,
];

const browserSteps: ReactNode[] = [
  <>
    Open your browser menu <MoreVertical className="inline h-4 w-4 -translate-y-px text-gold-deep" aria-hidden />
  </>,
  <>
    Choose <strong className="font-semibold text-foreground">Install app</strong> or <strong className="font-semibold text-foreground">Add to Home Screen</strong>
  </>,
];

/**
 * Bottom-left install button + tip card (auto-opens on visits 1 and 5, then every 5).
 * Visits 1 and 5 offer "Remind me after 5 visits" (hides the button until the next reminder);
 * visit 10+ offers "Don't remind me again" (hides it for good). Unticked keeps the button.
 */
const PwaInstallFab = () => {
  const { pathname } = useLocation();
  const {
    visible,
    ios,
    canNativePrompt,
    promptInstall,
    acknowledgeCard,
    autoOpenCard,
    showRemindCheckbox,
    showDontRemindCheckbox,
    remindEvery,
  } = usePwaInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const checkedRef = useRef(false);
  const closingRef = useRef(false);

  checkedRef.current = checked;

  const onHomepage = pathname === FAB_PATH;
  const showCheckbox = showRemindCheckbox || showDontRemindCheckbox;

  const openGuide = () => {
    setChecked(false);
    setGuideOpen(true);
  };

  useEffect(() => {
    if (!autoOpenCard || !visible || !onHomepage || document.visibilityState === "hidden") return;
    const timer = window.setTimeout(() => {
      setChecked(false);
      setGuideOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoOpenCard, visible, onHomepage]);

  const finish = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (!checkedRef.current) acknowledgeCard("keep");
    else acknowledgeCard(showDontRemindCheckbox ? "optOut" : showRemindCheckbox ? "snooze" : "keep");
    setGuideOpen(false);
    setChecked(false);
    queueMicrotask(() => {
      closingRef.current = false;
    });
  };

  if (!visible || !onHomepage) return null;

  const onFabClick = async () => {
    if (canNativePrompt && (await promptInstall())) return;
    openGuide();
  };

  const onInstallClick = async () => {
    // Without a deferred prompt the card stays open so the manual steps remain visible.
    if (canNativePrompt && (await promptInstall())) setGuideOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void onFabClick()}
        className={`fixed bottom-8 left-8 z-50 flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldGlowButton}`}
        aria-label="Install Al Kaḥaf Publications on your home screen"
        title="Install on home screen"
      >
        <Download className="relative h-5 w-5" strokeWidth={2.25} aria-hidden />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-gold/40 motion-safe:animate-ping motion-safe:[animation-delay:3s] motion-safe:[animation-fill-mode:backwards] motion-safe:[animation-iteration-count:2]"
        />
      </button>

      <Dialog open={guideOpen} onOpenChange={(open) => (open ? setGuideOpen(true) : finish())}>
        <DialogContent
          overlayClassName="bg-[hsl(214_50%_6%/0.6)] backdrop-blur-[2px]"
          className="w-[calc(100%-2rem)] max-w-sm gap-0 rounded-[1.75rem] border-white/70 bg-transparent bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.5)_100%)] px-6 pb-6 pt-14 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_0_0_1px_hsl(38_70%_55%/0.18),0_32px_80px_-24px_rgba(0,0,0,0.7)] backdrop-blur-2xl backdrop-brightness-150 backdrop-saturate-150 sm:rounded-[1.75rem]"
        >
          <span aria-hidden className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-28 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/30 blur-3xl" />

          <img
            src="/icons/icon-192.png"
            alt=""
            width="80"
            height="80"
            className="absolute left-1/2 top-0 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] ring-4 ring-white/80 shadow-[0_0_0_5px_hsl(38_70%_55%/0.45),0_18px_40px_-10px_rgba(0,0,0,0.6),0_0_36px_4px_hsl(38_70%_55%/0.35)]"
          />

          <DialogHeader className="items-center space-y-0 text-center">
            <p className="eyebrow text-gold-deep">Add to home screen</p>
            <DialogTitle className="mt-2 font-display text-3xl font-medium tracking-tight">Install Al Kaḥaf</DialogTitle>
            <div aria-hidden className="mt-3 flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
            </div>
            <DialogDescription className="pt-3 text-sm leading-relaxed text-foreground/70">
              Articles, ebooks and lectures one tap away, opening like an app on your phone or tablet.
            </DialogDescription>
          </DialogHeader>

          <ul className="mt-5 grid grid-cols-3 gap-2">
            {benefits.map(({ icon: BenefitIcon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/70 bg-white/35 px-1 py-2.5 text-center text-[11px] font-medium leading-tight text-foreground/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)]"
              >
                <BenefitIcon className="h-4 w-4 text-gold-deep" aria-hidden />
                {label}
              </li>
            ))}
          </ul>

          {!canNativePrompt && (
            <ol className="mt-4 space-y-2 text-sm text-foreground/80">
              {(ios ? iosSteps : browserSteps).map((step, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-gold">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}

          <div className={`mt-6 grid gap-2.5 ${ios ? "grid-cols-1" : "grid-cols-2"}`}>
            <button type="button" onClick={finish} className={laterButtonClass}>
              Maybe later
            </button>
            {!ios && (
              <button type="button" onClick={() => void onInstallClick()} className={installButtonClass}>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent motion-safe:animate-sheen motion-reduce:hidden"
                />
                <Download className="relative h-4 w-4" aria-hidden />
                <span className="relative">Install app</span>
              </button>
            )}
          </div>

          {showCheckbox && (
            <label className="mt-3 flex cursor-pointer items-center justify-center gap-2.5 border-t border-foreground/10 pt-4 text-sm text-foreground/70">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
                className="h-4 w-4 flex-shrink-0 cursor-pointer accent-[hsl(38_70%_45%)]"
              />
              <span>{showDontRemindCheckbox ? "Don't remind me again" : `Remind me after ${remindEvery} visits`}</span>
            </label>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PwaInstallFab;
