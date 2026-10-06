/** Converts any audio (or video) file to the Audio Library's MP3 format, entirely in the browser with ffmpeg.wasm. */
import type { FFmpeg } from "@ffmpeg/ffmpeg";

export const MP3_FORMAT = { bitrate: "32k", sampleRate: 44100, channels: 2 } as const;

/** Single-threaded core: the multi-threaded one needs cross-origin isolation headers the site doesn't send. */
const CORE_BASE = "https://unpkg.com/@ffmpeg/core@0.12.10/dist/esm";

export type ConvertStage = "loading" | "converting";

export interface ConvertOptions {
  title?: string;
  artist?: string;
  onProgress?: (stage: ConvertStage, ratio: number) => void;
}

let instance: Promise<FFmpeg> | null = null;

/** About 31 MB, fetched the first time the converter runs and kept by the browser cache after that. */
const loadFFmpeg = (onProgress?: (ratio: number) => void) =>
  (instance ??= (async () => {
    const [{ FFmpeg }, { toBlobURL }] = await Promise.all([import("@ffmpeg/ffmpeg"), import("@ffmpeg/util")]);
    const ffmpeg = new FFmpeg();
    const [coreURL, wasmURL] = await Promise.all([
      toBlobURL(`${CORE_BASE}/ffmpeg-core.js`, "text/javascript"),
      toBlobURL(`${CORE_BASE}/ffmpeg-core.wasm`, "application/wasm", true, ({ received, total }) => {
        if (total > 0) onProgress?.(Math.min(1, received / total));
      }),
    ]);
    await ffmpeg.load({ coreURL, wasmURL });
    return ffmpeg;
  })().catch((error) => {
    instance = null;
    throw error;
  }));

/** Stops a running conversion; the next one reloads the engine. */
export const cancelConversion = async () => {
  const running = instance;
  instance = null;
  (await running?.catch(() => null))?.terminate();
};

/** Lowercase, hyphenated name ending in `.mp3`, the same shape the CMS gives uploads. */
export const mp3FileName = (name: string) =>
  `${
    name
      .replace(/\.[^.]+$/, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "audio"
  }.mp3`;

export const convertToMp3 = async (file: File, { title, artist, onProgress }: ConvertOptions = {}) => {
  onProgress?.("loading", 0);
  const ffmpeg = await loadFFmpeg((ratio) => onProgress?.("loading", ratio));

  const input = `input${/\.[a-z0-9]+$/i.exec(file.name)?.[0] ?? ""}`;
  const output = "output.mp3";
  const log: string[] = [];
  const onLog = ({ message }: { message: string }) => log.push(message);
  const onExecProgress = ({ progress }: { progress: number }) =>
    onProgress?.("converting", Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0);

  ffmpeg.on("log", onLog);
  ffmpeg.on("progress", onExecProgress);
  onProgress?.("converting", 0);
  try {
    await ffmpeg.writeFile(input, new Uint8Array(await file.arrayBuffer()));
    const tags = [
      ...(title?.trim() ? ["-metadata", `title=${title.trim()}`] : []),
      ...(artist?.trim() ? ["-metadata", `artist=${artist.trim()}`] : []),
    ];
    const exitCode = await ffmpeg.exec([
      "-i", input,
      "-vn",
      "-map_metadata", "0",
      "-c:a", "libmp3lame",
      "-b:a", MP3_FORMAT.bitrate,
      "-ar", String(MP3_FORMAT.sampleRate),
      "-ac", String(MP3_FORMAT.channels),
      "-id3v2_version", "3",
      ...tags,
      output,
    ]);
    if (exitCode !== 0) {
      const reason = log.reverse().find((line) => /invalid|error|could not|not supported|no such/i.test(line));
      throw new Error(reason ?? "This file could not be converted.");
    }
    const data = await ffmpeg.readFile(output);
    return new Blob([data as Uint8Array], { type: "audio/mpeg" });
  } finally {
    ffmpeg.off("log", onLog);
    ffmpeg.off("progress", onExecProgress);
    await Promise.allSettled([ffmpeg.deleteFile(input), ffmpeg.deleteFile(output)]);
  }
};
