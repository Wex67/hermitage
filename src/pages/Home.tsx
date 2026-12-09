import { BookOpen, Search } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { HallLinks } from '../components/HallLinks'
import { exhibition, exhibits, topics } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'

export function Home() {
  const { t, language } = useLanguage()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function search(event: FormEvent) {
    event.preventDefault()
    navigate('/catalogue' + (query.trim() ? '?' + new URLSearchParams({ q: query.trim() }) : ''))
  }

  return <div className="frame home">
    <div className="hero">
      <section className="exhibition-intro" aria-labelledby="about-exhibition">
        <p className="kicker">{t.floor}</p>
        <h1>{t.collection}</h1>
        <h2 id="about-exhibition">{t.aboutExhibition}</h2>
        {exhibition.description[language].map(paragraph => <p className="exhibition-paragraph" key={paragraph}>{paragraph}</p>)}
      </section>
      <HallLinks showPlan />
    </div>
    <div className="home-tools">
      <form className="home-search" onSubmit={search} role="search">
        <label htmlFor="home-search">{t.search}</label>
        <div className="search-field">
          <input id="home-search" type="search" placeholder={t.searchHint} value={query} onChange={e => setQuery(e.target.value)} />
          <button type="submit" aria-label={t.search}><Search size={21} aria-hidden="true" /></button>
        </div>
      </form>
      <Link className="button primary" to="/catalogue"><BookOpen size={19} aria-hidden="true" />{t.openCatalogue}</Link>
    </div>
    <section className="home-section">
      <div className="section-heading"><h2>{t.exhibits}</h2><Link className="text-link" to="/catalogue">{t.viewAll}</Link></div>
      <ExhibitGrid items={exhibits} />
    </section>
    <section className="home-section topic-section" aria-labelledby="topics-heading">
      <div className="topic-heading"><h2 id="topics-heading">{t.themes}</h2></div>
      <div className="topic-links">
        {topics.map(topic => <Link key={topic} to={'/catalogue?topic=' + topic}>
          <span className="topic-title">{t.themeTitles[topic]}</span>
          <span className="topic-count">{t.exhibitCount(exhibits.filter(item => item.topicCodes[topic]).length)}</span>
        </Link>)}
      </div>
    </section>
  </div>
}
