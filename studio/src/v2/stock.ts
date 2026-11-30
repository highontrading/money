import manifest from '../data/stock-manifest.json';

const have = new Set(manifest as string[]);

// True when a stock file was downloaded (see tools/stock_manifest.py).
export const hasStock = (path: string) => have.has(path);

// Prefer a video clip if present, else the photo: spread into <Full />.
export const clipOr = (video: string, photo: string) => (hasStock(video) ? {src: video, video: true} : {src: photo, video: false});
