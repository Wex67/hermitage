import type { Hall, Topic } from '../types'
import { additionalExhibits } from './additional-exhibits'
import { exhibits as prototypeExhibits } from './exhibits'
import { guiVessel } from './gui-vessel'

export const exhibits = [...prototypeExhibits, guiVessel, ...additionalExhibits]

export const topics: Topic[] = ['traditions', 'symbols', 'gifts', 'inventions']
export const floorPlan = { file: 'floor-plan-v2.png', width: 1170, height: 832 }

export const halls: Hall[] = [
{
  id: '351a',
  number: '351а',
  title: { ru: 'Искусство древнего Китая', 'zh-CN': '中国古代艺术' },
  description: {
    ru: 'Календарные ритуалы, символика шелка, танская терракота и гадательные кости.',
    'zh-CN': '古历法祭祀仪式、丝绸象征意义、唐代陶俑与商代甲骨卜辞。',
  },
  mapArea: { x: 366, y: 339, width: 46, height: 39 },
  views: [
    // Both shots show the same doorways. Trim the overlaps at those landmarks.
    {
      image: 'hall-351a-view-2-wide.jpg', width: 1280, height: 339, crop: { start: 113, end: 919 },
      stops: [
        { exhibitId: 'bronze-mirror', x: 227, y: 129, labelAbove: true },
        { exhibitId: 'dragon-silk', x: 389, y: 182 },
        { exhibitId: 'dragon-flask', x: 501, y: 148, labelAbove: true },
      ],
    },
    {
      image: 'hall-351a-view-1.jpg', width: 1280, height: 352, crop: { start: 140, end: 1235 },
      stops: [
        { exhibitId: 'oracle-bone', x: 312, y: 191 },
        { exhibitId: 'gui-vessel', x: 487, y: 200, labelAbove: true },
        { exhibitId: 'court-lady', x: 1137, y: 181 },
      ],
    },
  ],
},
{
  id: '352',
  number: '352',
  title: { ru: 'Китай в III–XIV вв.', 'zh-CN': '3至14世纪的中国' },
  description: {
    ru: 'Ксилография, бумажные деньги, эстампаж с каменной стелы и бронзовая фигура для обучения иглоукалыванию.',
    'zh-CN': '木刻版画、纸币、石碑拓片和用于针灸教学的铜人。',
  },
  mapArea: { x: 366, y: 378, width: 46, height: 62 },
  views: [
    {
      image: 'hall-352-1.jpg', width: 1280, height: 328, crop: { start: 55, end: 931 },
      stops: [
        { exhibitId: 'guan-yu', x: 110, y: 123 },
        { exhibitId: 'confucius-rubbing', x: 772, y: 116, labelAbove: true },
      ],
    },
    {
      image: 'hall-352-2.jpg', width: 1280, height: 348, crop: { start: 198, end: 1202 },
      stops: [
        { exhibitId: 'yuan-banknote', x: 938, y: 189 },
        { exhibitId: 'acupuncture-figure', x: 1080, y: 173, labelAbove: true },
      ],
    },
  ],
},
{
  id: '353',
  number: '353',
  title: { ru: 'Китай в эпоху Мин', 'zh-CN': '明代中国' },
  mapArea: { x: 366, y: 440, width: 46, height: 41 },
  views: [],
},
{
  id: '354',
  number: '354',
  title: { ru: 'Китайский фарфор периода Мин', 'zh-CN': '中国明代瓷器' },
  description: {
    ru: 'Дипломатические дары, иллюстрированная рукопись о Муляне, керамика и шёлковое покрывало.',
    'zh-CN': '外交礼物、讲述慕莲故事的插图手稿、陶瓷与丝质椅套。',
  },
  mapArea: { x: 366, y: 481, width: 46, height: 41 },
  views: [
    {
      image: 'hall-354-1.jpg', width: 1280, height: 324, crop: { start: 63, end: 1164 },
      stops: [
        { exhibitId: 'kangxi-mechanical-toys', x: 177, y: 118, labelAbove: true },
        { exhibitId: 'dancing-crane-chair-cover', x: 797, y: 133, labelAbove: true },
        { exhibitId: 'mulian-precious-scroll', x: 975, y: 178 },
      ],
    },
    {
      image: 'hall-354-2.jpg', width: 1280, height: 319, crop: { start: 455, end: 1251 },
      stops: [
        { exhibitId: 'lotus-incense-burner', x: 847, y: 184 },
        { exhibitId: 'imperial-enamel-cups', x: 1140, y: 195 },
      ],
    },
  ],
},
{
  id: '355',
  number: '355',
  title: { ru: 'Китайский фарфор конца XVII–XVIII вв.', 'zh-CN': '17世纪末至18世纪的中国瓷器' },
  description: {
    ru: 'Императорский набор туши, подарки к коронации Николая II, фарфоровая ваза и нефритовая свадебная чаша.',
    'zh-CN': '御用墨具、尼古拉二世的加冕礼物、瓷瓶和玉质婚碗。',
  },
  mapArea: { x: 366, y: 522, width: 46, height: 41 },
  views: [
    {
      image: 'hall-355-1.jpg', width: 1280, height: 349, crop: { start: 21, end: 1020 },
      stops: [
        { exhibitId: 'nicholas-ii-coronation-gifts', x: 332, y: 114, labelAbove: true },
        { exhibitId: 'phoenix-peony-vase', x: 470, y: 135 },
      ],
    },
    {
      image: 'hall-355-2.jpg', width: 1280, height: 341, crop: { start: 284, end: 1180 },
      stops: [
        { exhibitId: 'imperial-ink-set', x: 829, y: 164, labelAbove: true },
        { exhibitId: 'jade-wedding-cup', x: 1095, y: 174 },
      ],
    },
  ],
},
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
