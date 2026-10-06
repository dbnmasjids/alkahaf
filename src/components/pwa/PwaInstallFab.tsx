import { Suspense, lazy, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Download } from "lucide-react";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { goldGlowButton } from "@/lib/styles";

const PwaInstallCard = lazy(() => import("./PwaInstallCard"));

/** Lets the cinematic intro and hero settle before the tip card takes focus. */
const AUTO_OPEN_DELAY_MS = 4500;

/** Section pages already use bottom-left for their Back arrow, so the button is homepage-only. */
const FAB_PATH = "/";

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
  const [cardLoaded, setCardLoaded] = useState(false);

  const onHomepage = pathname === FAB_PATH;
  const checkboxLabel = showDontRemindCheckbox
    ? "Don't remind me again"
    : showRemindCheckbox
      ? `Remind me after ${remindEvery} visits`
      : null;

  const openGuide = () => {
    setCardLoaded(true);
    setGuideOpen(true);
  };

  useEffect(() => {
    if (!autoOpenCard || !visible || !onHomepage || document.visibilityState === "hidden") return;
    const timer = window.setTimeout(() => {
      setCardLoaded(true);
      setGuideOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoOpenCard, visible, onHomepage]);

  if (!visible || !onHomepage) return null;

  const onFinish = (checked: boolean) => {
    if (!checked) acknowledgeCard("keep");
    else acknowledgeCard(showDontRemindCheckbox ? "optOut" : "snooze");
    setGuideOpen(false);
  };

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

      {cardLoaded && (
        <Suspense fallback={null}>
          <PwaInstallCard
            open={guideOpen}
            ios={ios}
            canNativePrompt={canNativePrompt}
            checkboxLabel={checkboxLabel}
            onInstall={() => void onInstallClick()}
            onFinish={onFinish}
          />
        </Suspense>
      )}
    </>
  );
};

export default PwaInstallFab;
