import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { CatalogueFilter } from '../components/CatalogueFilter'
import { exhibits, halls, topics } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase().replaceAll('ё', 'е')
}

export function Catalogue() {
  const { t, language } = useLanguage()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const hall = halls.find(item => item.id === params.get('hall'))?.id ?? ''
  const topic = topics.find(item => item === params.get('topic')) ?? ''
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)

  const matches = exhibits.filter(item => {
    if (hall && item.hallId !== hall) return false
    if (topic && !item.topicCodes[topic]) return false
    const text = normalize([
      ...Object.values(item.title), ...Object.values(item.cardTitle ?? {}),
      ...Object.values(item.technique ?? {}), ...Object.values(item.description),
      ...Object.values(item.period ?? {}), ...Object.values(item.topicCodes),
    ].join(' '))
    return terms.every(term => text.includes(term))
  })

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return <div className="frame page">
    <h1>{t.catalogue}</h1>
    <div className="filters">
      <label>{t.search}<span className="search-field"><Search size={19} aria-hidden="true" />
        <input type="search" placeholder={t.searchHint} value={query} onChange={e => update('q', e.target.value)} />
      </span></label>
      <CatalogueFilter label={t.hall} closeLabel={t.closeFilter} value={hall} onChange={value => update('hall', value)}
        options={[{ value: '', label: t.allHalls }, ...halls.map(item => ({
          value: item.id,
          label: item.title ? item.number + ' · ' + item.title[language] : item.number,
        }))]} />
      <CatalogueFilter label={t.theme} closeLabel={t.closeFilter} value={topic} onChange={value => update('topic', value)}
        options={[{ value: '', label: t.allTopics }, ...topics.map(value => ({ value, label: t.themeTitles[value] }))]} />
    </div>
    {matches.length ? <ExhibitGrid items={matches} /> : <div className="empty" role="status">
      <p>{hall && !exhibits.some(item => item.hallId === hall) ? t.pendingHall :
        topic && !exhibits.some(item => item.topicCodes[topic]) ? t.pendingTheme : t.empty}</p>
      <button type="button" className="button outline" onClick={() => setParams({})}>{t.reset}</button>
    </div>}
  </div>
}
