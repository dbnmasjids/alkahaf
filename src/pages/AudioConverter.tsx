import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AudioLines, Download, FileAudio, Loader2, RotateCcw, Upload, X } from "lucide-react";
import SectionPageLayout from "@/components/layout/SectionPageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MP3_FORMAT, cancelConversion, convertToMp3, mp3FileName, type ConvertStage } from "@/lib/convertAudio";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "working"; stage: ConvertStage; ratio: number }
  | { kind: "done"; url: string; name: string; size: number }
  | { kind: "error"; message: string };

const FORMAT_LABEL = `MP3 · ${MP3_FORMAT.bitrate.replace("k", " kbps")} · stereo · ${MP3_FORMAT.sampleRate / 1000} kHz`;

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** An admin tool reached from the CMS, so search engines are kept off it. */
const useNoIndex = () => {
  useEffect(() => {
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previous = robots?.content;
    robots?.setAttribute("content", "noindex, nofollow");
    return () => {
      if (robots && previous) robots.setAttribute("content", previous);
    };
  }, []);
};

const AudioConverter = () => {
  useNoIndex();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  /** Bumped on cancel so a run that finishes or fails afterwards can't overwrite the screen. */
  const runRef = useRef(0);

  const resultUrl = status.kind === "done" ? status.url : null;
  useEffect(() => () => void (resultUrl && URL.revokeObjectURL(resultUrl)), [resultUrl]);
  useEffect(
    () => () => {
      runRef.current += 1;
      void cancelConversion();
    },
    [],
  );

  const working = status.kind === "working";

  const pick = (next: File | undefined) => {
    if (!next || working) return;
    setFile(next);
    setStatus({ kind: "idle" });
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files[0]);
  };

  const convert = async () => {
    if (!file) return;
    const run = ++runRef.current;
    const isCurrent = () => run === runRef.current;
    setStatus({ kind: "working", stage: "loading", ratio: 0 });
    try {
      const blob = await convertToMp3(file, {
        title,
        artist,
        onProgress: (stage, ratio) => isCurrent() && setStatus({ kind: "working", stage, ratio }),
      });
      if (isCurrent()) setStatus({ kind: "done", url: URL.createObjectURL(blob), name: mp3FileName(file.name), size: blob.size });
    } catch (error) {
      if (isCurrent()) {
        setStatus({ kind: "error", message: error instanceof Error ? error.message : "This file could not be converted." });
      }
    }
  };

  /** The engine download can't be interrupted, so the screen resets now and the worker stops once it has loaded. */
  const cancel = () => {
    runRef.current += 1;
    setStatus({ kind: "idle" });
    void cancelConversion();
  };

  const reset = () => {
    setFile(null);
    setTitle("");
    setArtist("");
    setStatus({ kind: "idle" });
    if (inputRef.current) inputRef.current.value = "";
  };

  const percent = working ? Math.round(status.ratio * 100) : 0;

  return (
    <SectionPageLayout icon={AudioLines} title="Audio Converter" subtitle={FORMAT_LABEL} iconClassName="bg-audio-primary">
      <div className="mx-auto max-w-2xl space-y-6 text-foreground">
        <p className="text-sm text-foreground/80 md:text-base">
          Turns any audio or video file into an MP3 ready for <strong>Audio Lectures</strong> in the admin page. The
          conversion runs on this device; the file is not uploaded anywhere.
        </p>

        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors focus-within:ring-2 focus-within:ring-gold",
            dragging ? "border-gold bg-gold/10" : "border-foreground/20 bg-white/50 hover:border-gold/60 hover:bg-white/70",
            working && "pointer-events-none opacity-60",
          )}
        >
          <Upload className="h-8 w-8 text-gold-deep" aria-hidden="true" />
          <span className="font-medium">{file ? "Choose a different file" : "Drop an audio file here or click to choose"}</span>
          <span className="text-xs text-foreground/70">MP3, M4A, WAV, AAC, OGG, OPUS, FLAC, WMA, AMR, or a video file</span>
          <input
            ref={inputRef}
            type="file"
            accept="audio/*,video/*,.m4a,.aac,.opus,.flac,.wma,.amr,.3gp"
            className="sr-only"
            disabled={working}
            onChange={(event: ChangeEvent<HTMLInputElement>) => pick(event.target.files?.[0])}
          />
        </label>

        {file && (
          <div className="space-y-5 rounded-2xl border border-white/70 bg-white/70 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <FileAudio className="h-5 w-5 flex-shrink-0 text-gold-deep" aria-hidden="true" />
              <p className="min-w-0 flex-1 truncate font-medium" title={file.name}>
                {file.name}
              </p>
              <span className="text-sm text-foreground/70">{formatSize(file.size)}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm">
                <span className="font-medium">Title tag</span>
                <Input value={title} onChange={(event) => setTitle(event.target.value)} disabled={working} placeholder="Keep the file's own" />
              </label>
              <label className="space-y-1.5 text-sm">
                <span className="font-medium">Speaker tag</span>
                <Input value={artist} onChange={(event) => setArtist(event.target.value)} disabled={working} placeholder="Keep the file's own" />
              </label>
              <p className="text-xs text-foreground/70 sm:col-span-2">
                Optional. The admin page reads the title tag to fill in the lecture's Title.
              </p>
            </div>

            {status.kind === "idle" && (
              <Button onClick={() => void convert()} className="w-full">
                <AudioLines className="mr-2 h-4 w-4" aria-hidden="true" />
                Convert to {FORMAT_LABEL}
              </Button>
            )}

            {working && (
              <div className="space-y-2" role="status" aria-live="polite">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Loader2 className="h-4 w-4 animate-spin text-gold-deep" aria-hidden="true" />
                  <span className="flex-1">
                    {status.stage === "loading" ? "Downloading the converter (first time only, about 31 MB)" : "Converting"}… {percent}%
                  </span>
                  <Button variant="ghost" size="sm" onClick={cancel}>
                    <X className="mr-1 h-4 w-4" aria-hidden="true" />
                    Cancel
                  </Button>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-foreground/10"
                  role="progressbar"
                  aria-label="Conversion progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <div className="h-full rounded-full bg-gold transition-[width] duration-300" style={{ width: `${percent}%` }} />
                </div>
                <p className="text-xs text-foreground/70">Keep this tab open. A one-hour lecture takes a few minutes.</p>
              </div>
            )}

            {status.kind === "done" && (
              <div className="space-y-4" role="status">
                <p className="text-sm">
                  Done: <strong>{status.name}</strong>, {formatSize(status.size)} (was {formatSize(file.size)}).
                </p>
                <audio controls src={status.url} className="w-full" preload="metadata" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button asChild className="flex-1">
                    <a href={status.url} download={status.name}>
                      <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                      Download MP3
                    </a>
                  </Button>
                  <Button variant="outline" onClick={reset} className="flex-1">
                    <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                    Convert another
                  </Button>
                </div>
              </div>
            )}

            {status.kind === "error" && (
              <div className="space-y-3" role="alert">
                <p className="text-sm text-destructive">{status.message}</p>
                <Button variant="outline" onClick={() => void convert()}>
                  <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                  Try again
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </SectionPageLayout>
  );
};

export default AudioConverter;
