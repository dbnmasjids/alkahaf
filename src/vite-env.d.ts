/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module "virtual:library-file-sizes" {
  /** Byte size of every file under `public/library`, keyed by its public path. */
  const sizes: Record<string, number>;
  export default sizes;
}
