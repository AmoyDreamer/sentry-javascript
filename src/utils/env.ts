// Older browsers without abortable fetch use XMLHttpRequest's native timeout.
export function isSupportedFetch(): boolean {
  return typeof window.fetch === 'function' && typeof AbortController === 'function'
}
