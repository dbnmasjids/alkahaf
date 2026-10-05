/** Per history entry (keyed by `location.key`): last scroll position and the path it was opened from. */
const positions = new Map<string, number>();
const origins = new Map<string, string>();

export const saveScrollPosition = (key: string, y: number) => positions.set(key, y);

export const getScrollPosition = (key: string) => positions.get(key);

export const rememberOrigin = (key: string, fromPath: string) => origins.set(key, fromPath);

export const getOrigin = (key: string) => origins.get(key);
