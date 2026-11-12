import assets from "./media.json";

export type MediaKey = keyof typeof assets;
export type Screenshot = { asset: MediaKey; label: string; alt: string };
export const media = assets;
