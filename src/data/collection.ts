import type { Hall, Topic } from '../types'
import { exhibits } from './exhibits'

export { exhibits }

export const topics: Topic[] = ['traditions', 'symbols', 'gifts', 'inventions']
export const floorPlan = { file: 'floor-plan.png', width: 813, height: 578 }

export const halls: Hall[] = [
{
  id: '351',
  number: '351',
  mapArea: { x: 235, y: 223, width: 19, height: 26 },
  views: [],
},
{
  id: '351a',
  number: '351а',
  title: { ru: 'Искусство древнего Китая', 'zh-CN': '中国古代艺术' },
  description: {
    ru: 'Календарные ритуалы, символика шелка, танская терракота и гадательные кости.',
    'zh-CN': '古历法祭祀仪式、丝绸象征意义、唐代陶俑与商代甲骨卜辞。',
  },
  mapArea: { x: 254, y: 236, width: 33, height: 28 },
  views: [
    { image: 'hall-351a-view-1.jpg', width: 1280, height: 352 },
    { image: 'hall-351a-view-2.jpg', width: 1126, height: 339 },
  ],
},
{ id: '352', number: '352', mapArea: { x: 254, y: 264, width: 33, height: 42 }, views: [] },
{ id: '353', number: '353', mapArea: { x: 254, y: 306, width: 33, height: 28 }, views: [] },
{ id: '354', number: '354', mapArea: { x: 254, y: 334, width: 33, height: 29 }, views: [] },
{ id: '355', number: '355', mapArea: { x: 254, y: 363, width: 33, height: 26 }, views: [] },
]

export const exhibition = {
  description: {
    ru: [
      'Коллекция китайского искусства в Эрмитаже формировалась с XVIII века и включает предметы декоративно-прикладного искусства, живопись, скульптуру, текстиль, изделия из нефрита, бронзы, фарфора, лака. Значительная часть собрания поступила в музей в XIX веке в результате дипломатических даров, закупок и экспедиций.',
      'В настоящее время коллекция насчитывает десятки тысяч экспонатов, охватывающих период от древности до начала XX века. Экспонаты отражают многообразие художественных традиций Китая и их взаимодействие с культурами сопредельных стран.',
    ],
    'zh-CN': [
      '埃尔米塔什博物馆的中国艺术收藏自18世纪起逐步形成，包括装饰与实用艺术品、绘画、雕塑、纺织品，以及玉器、青铜器、瓷器和漆器。相当一部分藏品于19世纪通过外交赠礼、采购和考察进入博物馆。',
      '目前，该收藏拥有数万件藏品，年代从古代延续至20世纪初。这些藏品展现了中国艺术传统的多样性，以及这些传统与周边国家文化的交流。',
    ],
  },
}

export function hasHallMaterials(hall: Hall) {
  return hall.views.length > 0 || exhibits.some(item => item.hallId === hall.id)
}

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
