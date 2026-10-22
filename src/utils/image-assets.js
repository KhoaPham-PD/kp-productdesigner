// Content files keep their image identifiers; prefer a converted asset when present.
export function resolveImageUrl(images, imagePath) {
  const webpPath = imagePath.replace(/\.(png|jpe?g|avif)$/i, '.webp');
  return images[webpPath] ?? images[imagePath];
}
