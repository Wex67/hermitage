export type Language = 'ru' | 'zh-CN'
export type Localized = Record<Language, string>
export type Topic = 'traditions' | 'symbols' | 'gifts' | 'inventions'

export interface Exhibit {
  id: string
  sourceId: string
  hallId: string
  title: Localized
  technique: Localized
  description: Localized
  period?: Localized
  topics: Topic[]
  image: string
  audio: Record<Language, string>
  duration: Record<Language, number>
}

export interface Hotspot {
  exhibitId: string
  x: number
  y: number
}

export interface Hall {
  id: string
  number: string
  title: Localized
  description: Localized
  mapArea?: { x: number; y: number; width: number; height: number }
  views: { image: string; width: number; height: number; hotspots: Hotspot[] }[]
}
