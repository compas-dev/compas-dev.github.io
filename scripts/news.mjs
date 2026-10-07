// Constants and helpers shared by the scripts in this folder.

// Keep in sync with the `news` collection schema in content.config.ts.
export const TYPE_FOLDERS = { Release: "releases", Event: "events", Announcement: "announcements" };

export const MAX_IMAGE_WIDTH = 2400; // enough for a 2x retina hero inside the 95rem container
export const WEBP_QUALITY = 80;

/** Lowercase ASCII letters, digits and dashes, as check-news.mjs requires of filenames. */
export function slugify(text) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
