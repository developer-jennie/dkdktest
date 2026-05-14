/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_VILLAIN_IMAGE_BASE_URL?: string
  readonly VITE_VILLAIN_IMAGE_EXT?: string
  readonly VITE_VILLAIN_IMAGE_VERSION?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
