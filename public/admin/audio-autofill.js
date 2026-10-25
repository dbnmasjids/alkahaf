/**
 * Audio Lectures editor: when the audio file changes, fill Length from the file's duration and,
 * if Title is still empty, Title from the file's tag (MP3 ID3 / M4A) or its file name.
 * Works off the CMS's own markup (`[data-key-path]` field sections), checked against Sveltia CMS 0.252.
 * Also opens the audio converter link in the field hint in a new tab.
 */
(() => {
  const AUDIO_FIELD = '[data-key-path="audioFileUrl"]';
  const VALUE = '[role="textbox"].value';
  const HEAD_BYTES = 256 * 1024;
  /** A picked file only counts for the upload that follows it, not for a later library pick. */
  const PICK_TTL_MS = 10 * 60 * 1000;

  let picked = null;
  const seen = new WeakMap();

  const isAudio = (file) => file && (/^audio\//.test(file.type) || /\.(mp3|m4a)$/i.test(file.name));

  const remember = (files) => {
    const file = [...(files ?? [])].find(isAudio);
    if (file) picked = { file, at: Date.now() };
  };

  /** The CMS strips `target` from hint links; the converter must not replace an open editor. */
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.('a[href^="/tools/"]');
      if (!link) return;
      event.preventDefault();
      window.open(link.href, "_blank", "noopener");
    },
    true,
  );

  document.addEventListener("change", (event) => event.target.type === "file" && remember(event.target.files), true);
  document.addEventListener("drop", (event) => remember(event.dataTransfer?.files), true);
  document.addEventListener("paste", (event) => remember(event.clipboardData?.files), true);

  const formatDuration = (seconds) => {
    const total = Math.floor(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = String(total % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
  };

  const readDuration = (src) =>
    new Promise((resolve) => {
      const audio = new Audio();
      const done = (value) => {
        audio.removeAttribute("src");
        audio.load();
        resolve(value);
      };
      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", () => done(Number.isFinite(audio.duration) ? audio.duration : null), { once: true });
      audio.addEventListener("error", () => done(null), { once: true });
      setTimeout(() => done(null), 20000);
      audio.src = src;
    });

  const decodeText = (bytes, encoding) => {
    const bigEndian = encoding === 2 || (encoding === 1 && bytes[0] === 0xfe && bytes[1] === 0xff);
    const label = bigEndian ? "utf-16be" : encoding === 1 ? "utf-16le" : encoding === 3 ? "utf-8" : "latin1";
    return new TextDecoder(label).decode(bytes).replace(/\0/g, "").trim();
  };

  /** ID3v2.3 / 2.4 `TIT2` frame at the start of an MP3. */
  const id3Title = (bytes) => {
    if (String.fromCharCode(...bytes.subarray(0, 3)) !== "ID3") return null;
    const version = bytes[3];
    const syncsafe = (i) => (bytes[i] << 21) | (bytes[i + 1] << 14) | (bytes[i + 2] << 7) | bytes[i + 3];
    const end = Math.min(bytes.length, 10 + syncsafe(6));
    for (let offset = 10; offset + 10 <= end; ) {
      const id = String.fromCharCode(...bytes.subarray(offset, offset + 4));
      if (!/^[A-Z0-9]{4}$/.test(id)) break;
      const size =
        version === 4 ? syncsafe(offset + 4) : new DataView(bytes.buffer, bytes.byteOffset + offset + 4, 4).getUint32(0);
      if (id === "TIT2") {
        const frame = bytes.subarray(offset + 10, offset + 10 + size);
        return decodeText(frame.subarray(1), frame[0]) || null;
      }
      offset += 10 + size;
    }
    return null;
  };

  /** `©nam` atom in an M4A's metadata. */
  const mp4Title = (bytes) => {
    for (let i = 0; i + 24 < bytes.length; i += 1) {
      if (bytes[i] !== 0xa9 || bytes[i + 1] !== 0x6e || bytes[i + 2] !== 0x61 || bytes[i + 3] !== 0x6d) continue;
      if (String.fromCharCode(...bytes.subarray(i + 8, i + 12)) !== "data") continue;
      const size = new DataView(bytes.buffer, bytes.byteOffset + i + 4, 4).getUint32(0);
      return decodeText(bytes.subarray(i + 20, i + 4 + size), 3) || null;
    }
    return null;
  };

  const titleFromName = (path) =>
    decodeURIComponent(path.split("/").pop() ?? "")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/[-_]+/g, " ")
      .trim()
      .replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());

  const readTitle = async (source, name) => {
    try {
      let chunks;
      if (source instanceof File) {
        const head = source.slice(0, HEAD_BYTES);
        const tail = source.size > HEAD_BYTES ? source.slice(-HEAD_BYTES) : null;
        chunks = await Promise.all([head, tail].filter(Boolean).map(async (blob) => new Uint8Array(await blob.arrayBuffer())));
      } else {
        /** `no-store`: B2 omits `Vary: Origin`, so a plainly cached copy would fail CORS. */
        const response = await fetch(source, { headers: { Range: `bytes=0-${HEAD_BYTES - 1}` }, cache: "no-store" });
        chunks = response.ok ? [new Uint8Array(await response.arrayBuffer())] : [];
      }
      for (const bytes of chunks) {
        const title = id3Title(bytes) ?? mp4Title(bytes);
        if (title) return title;
      }
    } catch {
      /* fall back to the file name */
    }
    return titleFromName(name);
  };

  const setInput = (keyPath, value, onlyIfEmpty) => {
    const input = document.querySelector(`[data-key-path="${keyPath}"] input`);
    if (!input || !value || (onlyIfEmpty && input.value.trim())) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const fill = async (path) => {
    const file = picked && Date.now() - picked.at < PICK_TTL_MS ? picked.file : null;
    picked = null;
    const isRemote = /^https?:\/\//.test(path);
    if (!file && !isRemote) return;
    const objectUrl = file ? URL.createObjectURL(file) : null;
    try {
      const [duration, title] = await Promise.all([
        readDuration(objectUrl ?? path),
        readTitle(file ?? path, file?.name ?? path),
      ]);
      if (duration) setInput("duration", formatDuration(duration), false);
      setInput("title", title, true);
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    }
  };

  const check = () => {
    for (const field of document.querySelectorAll(AUDIO_FIELD)) {
      const value = field.querySelector(VALUE)?.textContent.trim() ?? "";
      if (!seen.has(field)) {
        seen.set(field, value);
        continue;
      }
      if (value === seen.get(field)) continue;
      seen.set(field, value);
      if (value) void fill(value);
    }
  };

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      check();
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
