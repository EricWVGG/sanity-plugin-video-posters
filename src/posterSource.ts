import type {ResolvedVideoPosterOptions} from './types'

/** Stored in `source.name` on generated poster assets, so they can be found again. */
export const POSTER_SOURCE_NAME = 'sanity-plugin-video-posters'

/**
 * Identifies a poster by its video and every option that changes the pixels. Uses the requested
 * format, not the produced one, so a WebP→JPEG fallback still matches its own key next time.
 */
export function posterSourceId(
  videoAssetId: string,
  {offset, maxWidth, format, quality}: Pick<
    ResolvedVideoPosterOptions,
    'offset' | 'maxWidth' | 'format' | 'quality'
  >,
): string {
  return `${videoAssetId}:${offset}:${maxWidth}:${format}:${quality}`
}
