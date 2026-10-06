/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module "virtual:library-file-sizes" {
  /** Byte size of each e-book PDF on B2, keyed by its URL (see `vite.config.ts`). */
  const sizes: Record<string, number>;
  export default sizes;
}
