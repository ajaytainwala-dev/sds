/**
 * Prefix a root-relative asset path with the GitHub Pages basePath when set.
 * Next.js static export with `images.unoptimized` does not reliably rewrite
 * plain `/public` image URLs, so callers must use this helper.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) {
    return assetPath;
  }

  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!base) {
    return assetPath;
  }

  if (assetPath === base || assetPath.startsWith(`${base}/`)) {
    return assetPath;
  }

  return `${base}${assetPath}`;
}
