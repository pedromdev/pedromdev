import type { ProjectAsset, ProjectSlug } from "./types";

// Screenshots originate from the OpenOju documentation
// (openoju/website/public/screens) and are optimized when copied here.
export const projectAssets: Record<ProjectSlug, ProjectAsset> = {
  openoju: {
    preview: "/projects/openoju-videos.webp",
    previewWidth: 1600,
    previewHeight: 1229,
    hero: "/projects/openoju-detail.webp",
    heroWidth: 1600,
    heroHeight: 1190,
    logo: "/projects/openoju-mark.svg",
  },
};
