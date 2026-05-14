import type { Villain } from '../types'

const RAW_BASE = import.meta.env.VITE_VILLAIN_IMAGE_BASE_URL ?? '/img/'
const IMAGE_VERSION = import.meta.env.VITE_VILLAIN_IMAGE_VERSION ?? ''
const EXT = import.meta.env.VITE_VILLAIN_IMAGE_EXT ?? 'png'

function withTrailingSlash(s: string): string {
  return s.endsWith('/') ? s : `${s}/`
}

function appendVersion(url: string): string {
  if (!IMAGE_VERSION) return url
  return url.includes('?')
    ? `${url}&v=${encodeURIComponent(IMAGE_VERSION)}`
    : `${url}?v=${encodeURIComponent(IMAGE_VERSION)}`
}

export function villainImageUrl(villain: Villain): string {
  const raw = villain.image ?? `${withTrailingSlash(RAW_BASE)}${villain.id}.${EXT}`
  return appendVersion(raw)
}
