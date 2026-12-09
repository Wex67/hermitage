export const mediaCache = 'hermitage-media-v1:' + new URL(import.meta.env.BASE_URL, globalThis.location.href).pathname.replace(/[^/]+$/, '')
