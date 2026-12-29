export type Language = 'ru' | 'zh-CN'
export type Localized = Record<Language, string>
export type Topic = 'traditions' | 'symbols' | 'gifts' | 'inventions'
export type TopicCodes = {
  gifts?: `${number}А`
  symbols?: `${number}Б`
  inventions?: `${number}В`
  traditions?: `${number}Г`
}

export interface Exhibit {
  id: string
  sourceId: string
  hallId: string
  title: Localized
  cardTitle?: Localized
  technique?: Localized
  description: Localized
  period?: Localized
  topicCodes: TopicCodes
  image: string
  audio: Record<Language, string>
  duration: Record<Language, number>
}

export interface HallView {
  image: string
  width: number
  height: number
  crop?: { start: number; end: number }
  // Coordinates in pixels of the original photo, before cropping.
  stops?: { exhibitId: string; x: number; y: number; labelAbove?: boolean }[]
}

export interface Hall {
  id: string
  number: string
  title?: Localized
  description?: Localized
  mapArea?: { x: number; y: number; width: number; height: number }
  views: HallView[]
}
