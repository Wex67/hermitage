import type { Hall, Topic } from '../types'

export { exhibits } from './exhibits'

export const topics: Topic[] = ['traditions', 'symbols', 'gifts', 'inventions']
export const planImage = 'plan.jpeg'

export const halls: Hall[] = [{
  id: '351a',
  number: '351а',
  title: { ru: 'Искусство древнего Китая', 'zh-CN': '中国古代艺术' },
  description: {
    ru: 'Календарные ритуалы, символика шелка, танская терракота и гадательные кости.',
    'zh-CN': '古历法祭祀仪式、丝绸象征意义、唐代陶俑与商代甲骨卜辞。',
  },
  mapArea: { x: 31.8, y: 41.2, width: 8.5, height: 3.8 },
  views: [
    { image: 'hall-351a-view-1.jpg', width: 1280, height: 352, hotspots: [
      { exhibitId: 'oracle-bone', x: 33.5, y: 54 },
      { exhibitId: 'court-lady', x: 56.5, y: 57 },
    ] },
    { image: 'hall-351a-view-2.jpg', width: 1126, height: 339, hotspots: [
      { exhibitId: 'dragon-silk', x: 35, y: 61 },
      { exhibitId: 'dragon-flask', x: 62.5, y: 51.8 },
      { exhibitId: 'bronze-mirror', x: 77.5, y: 50 },
    ] },
  ],
}]

declare const __COLLECTION_FILES__: Record<string, { bytes: number; revision: string }>

export function fileInfo(file: string) {
  return __COLLECTION_FILES__[file]
}

export function mediaUrl(file: string) {
  const url = new URL(import.meta.env.BASE_URL + 'assets/collection/' + file, document.baseURI)
  const info = fileInfo(file)
  if (info) url.searchParams.set('v', info.revision)
  return url.href
}
