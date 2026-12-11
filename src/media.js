const uploadedPath = /(?:^|\/)uploads\/([a-z0-9][a-z0-9-]{2,59})\/([a-f0-9]{32}\.(?:jpg|png|webp|gif))$/;

export function normalizePhotoUrl(url) {
  if (typeof url !== "string") return url;
  if (url.startsWith("/api/media/uploads/")) return url;
  try {
    const path = new URL(url, "https://voweb.invalid").pathname;
    const match = uploadedPath.exec(path);
    return match ? `/api/media/uploads/${match[1]}/${match[2]}` : url;
  } catch {
    return url;
  }
}

export function normalizeProjectPhotos(project) {
  return {
    ...project,
    image: normalizePhotoUrl(project.image),
    venueImage: normalizePhotoUrl(project.venueImage),
    gallery: Array.isArray(project.gallery)
      ? project.gallery.map(normalizePhotoUrl)
      : project.gallery,
  };
}
