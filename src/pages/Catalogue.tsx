import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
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
      <label><span id="hall-filter-label">{t.hall}</span>
        <select aria-labelledby="hall-filter-label" value={hall} onChange={e => update('hall', e.target.value)}>
          <option value="">{t.allHalls}</option>
          {halls.map(item => <option value={item.id} key={item.id}>{item.title ? item.number + ' · ' + item.title[language] : item.number}</option>)}
        </select>
      </label>
      <label><span id="topic-filter-label">{t.theme}</span>
        <select aria-labelledby="topic-filter-label" value={topic} onChange={e => update('topic', e.target.value)}>
          <option value="">{t.allTopics}</option>
          {topics.map(item => <option value={item} key={item}>{t.themeTitles[item]}</option>)}
        </select>
      </label>
    </div>
    {matches.length ? <ExhibitGrid items={matches} /> : <div className="empty" role="status">
      <p>{hall && !exhibits.some(item => item.hallId === hall) ? t.pendingHall :
        topic && !exhibits.some(item => item.topicCodes[topic]) ? t.pendingTheme : t.empty}</p>
      <button type="button" className="button outline" onClick={() => setParams({})}>{t.reset}</button>
    </div>}
  </div>
}
