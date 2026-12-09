import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'

const [source, ffmpeg = 'ffmpeg'] = process.argv.slice(2)
if (!source) throw new Error('Usage: node scripts/import-hall-351a.mjs SOURCE_FOLDER [FFMPEG_PATH]')

const html = readFileSync(join(source, 'index.html'), 'utf8')
const literal = html.match(/const exhibitsData = (\[[\s\S]*?\n\s*\]);/)?.[1]
if (!literal) throw new Error('Missing exhibitsData')
const sourceFile = ts.createSourceFile('exhibits.js', '(' + literal + ')', ts.ScriptTarget.Latest, true)
const original = readLiteral(sourceFile.statements[0].expression.expression)

function readLiteral(node) {
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readLiteral)
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.map(property => {
    if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
      throw new Error('Unsupported exhibit property')
    }
    return [property.name.text, readLiteral(property.initializer)]
  }))
  if (ts.isStringLiteral(node)) return node.text
  throw new Error('Unsupported exhibit data')
}
const specifications = [
  ['exhibit_1', 'dragon-flask', { symbols: '1Б', inventions: '4В' }, ['Династия Юань', '元代']],
  ['exhibit_2', 'bronze-mirror', { symbols: '7Б', traditions: '3Г' }, ['Эпоха Тан', '唐代']],
  ['exhibit_3', 'dragon-silk', { inventions: '3В', traditions: '7Г' }],
  ['exhibit_4', 'oracle-bone', { traditions: '2Г' }, ['XIII–XI вв. до н. э., эпоха Шан', '公元前13至11世纪，商代']],
  ['exhibit_5', 'court-lady', { traditions: '8Г' }, ['Династия Тан', '唐代']],
]
const root = 'public/assets/collection'
mkdirSync(root, { recursive: true })
mkdirSync('src/data', { recursive: true })

function localized(field) {
  return { ru: field.ru, 'zh-CN': field.zh }
}

function wavDuration(path) {
  const file = readFileSync(path)
  let bytesPerSecond = 0
  for (let offset = 12; offset + 8 < file.length;) {
    const name = file.toString('ascii', offset, offset + 4)
    const size = file.readUInt32LE(offset + 4)
    if (name === 'fmt ') bytesPerSecond = file.readUInt32LE(offset + 16)
    if (name === 'data' && bytesPerSecond) return size / bytesPerSecond
    offset += 8 + size + size % 2
  }
  throw new Error('Unsupported WAV: ' + path)
}

const exhibits = specifications.map(([sourceId, id, topicCodes, period]) => {
  const item = original.find(exhibit => exhibit.id === sourceId)
  const image = id + '.webp'
  copyFileSync(join(source, item.imageFallback ?? item.image), join(root, image))
  const audio = { ru: id + '-ru.mp3', 'zh-CN': id + '-zh.mp3' }
  const wav = { ru: join(source, item.audioRu), 'zh-CN': join(source, item.audioZh) }
  for (const language of Object.keys(audio)) {
    execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-nostdin', '-y',
      '-i', wav[language], '-map_metadata', '-1', '-codec:a', 'libmp3lame',
      '-b:a', '96k', join(root, audio[language])])
  }
  return {
    id, sourceId, hallId: '351a', title: localized(item.title), technique: localized(item.technique),
    description: localized(item.description), ...(period && { period: { ru: period[0], 'zh-CN': period[1] } }),
    topicCodes, image, audio, duration: { ru: wavDuration(wav.ru), 'zh-CN': wavDuration(wav['zh-CN']) },
  }
})

for (const [from, to] of [['351а-1.jpg', 'hall-351a-view-1.jpg'], ['351а-2.jpg', 'hall-351a-view-2.jpg'], ['plan.jpeg', 'plan.jpeg']]) {
  copyFileSync(join(source, from), join(root, to))
}

writeFileSync('src/data/exhibits.ts', "import type { Exhibit } from '../types'\n\nexport const exhibits: Exhibit[] = " + JSON.stringify(exhibits, null, 2) + '\n')
