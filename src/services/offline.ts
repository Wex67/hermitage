import { exhibits, fileInfo, floorPlan, halls, mediaUrl } from '../data/collection'
import { mediaCache } from './cacheName'

export const available = import.meta.env.PROD && 'caches' in globalThis && 'serviceWorker' in navigator

export function packageFiles(hallId?: string) {
  const selectedHalls = hallId ? halls.filter(hall => hall.id === hallId) : halls
  const files = new Set([floorPlan.file])
  for (const hall of selectedHalls) {
    for (const view of hall.views) files.add(view.image)
    for (const item of exhibits.filter(exhibit => exhibit.hallId === hall.id)) {
      files.add(item.image)
      files.add(item.audio.ru)
      files.add(item.audio['zh-CN'])
    }
  }
  return [...files].map(name => ({ name, bytes: fileInfo(name)?.bytes ?? 0, url: mediaUrl(name) }))
}

type Package = ReturnType<typeof packageFiles>
export const totalBytes = (files: Package) => files.reduce((total, file) => total + file.bytes, 0)
let active = false

async function changeStorage(action: () => Promise<void>) {
  if (active) throw new Error('Another operation is in progress')
  active = true
  try {
    if (navigator.locks) await navigator.locks.request(mediaCache, action)
    else await action()
  } finally { active = false }
}

export async function savedCount(files: Package) {
  const cache = await caches.open(mediaCache)
  const hits = await Promise.all(files.map(file => cache.match(file.url)))
  return hits.filter(Boolean).length
}

export function downloadPackage(files: Package, progress: (bytes: number) => void) {
  return changeStorage(async () => {
    const cache = await caches.open(mediaCache)
    let completed = 0
    for (const file of files) {
      if (!(await cache.match(file.url))) {
        const response = await fetch(file.url, { cache: 'no-store' })
        if (response.status !== 200 || !file.bytes) throw new Error(file.name)
        const content = await response.arrayBuffer()
        if (content.byteLength !== file.bytes) throw new Error(file.name)
        await cache.put(file.url, new Response(content, { headers: {
          'Content-Type': response.headers.get('Content-Type') ?? 'application/octet-stream',
          'Content-Length': String(file.bytes),
          'Accept-Ranges': 'bytes',
        } }))
        for (const old of await cache.keys()) {
          if (old.url !== file.url && new URL(old.url).pathname === new URL(file.url).pathname) await cache.delete(old)
        }
      }
      completed += file.bytes
      progress(completed)
    }
  })
}

export function removePackages() {
  return changeStorage(async () => { await caches.delete(mediaCache) })
}
