import { ArrowDownRight, ArrowRight, ArrowUpRight, Map, Search } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { MediaImage } from '../components/MediaImage'
import { exhibits, halls, topics } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'

export function Home() {
  const { t, language } = useLanguage()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const cover = exhibits[0]
  const hall = halls[0]

  function search(event: FormEvent) {
    event.preventDefault()
    navigate('/catalogue' + (query.trim() ? '?' + new URLSearchParams({ q: query.trim() }) : ''))
  }

  return <div className="frame home">
    <section className="hero">
      <div className="hero-copy">
        <p className="kicker"><span />{t.floor}</p>
        <h1>{t.collection}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-actions">
          <Link className="button primary" to="/catalogue">{t.openCatalogue}<ArrowUpRight size={19} /></Link>
          <Link className="button quiet" to="/plan"><Map size={19} />{t.goToPlan}</Link>
        </div>
      </div>
      <figure className="hero-figure">
        <Link to={'/exhibits/' + cover.id} aria-label={cover.title[language]}>
          <MediaImage file={cover.image} alt="" fetchPriority="high" width={1280} height={1707} />
          <span className="figure-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
        </Link>
        <figcaption><span>{cover.title[language]}</span><span>{cover.period?.[language]}</span></figcaption>
      </figure>
    </section>
    <div className="home-tools">
      <form className="home-search" onSubmit={search} role="search">
        <label htmlFor="home-search">{t.search}</label>
        <div className="search-field"><Search size={20} aria-hidden="true" />
          <input id="home-search" type="search" placeholder={t.searchHint} value={query} onChange={e => setQuery(e.target.value)} />
          <button type="submit" aria-label={t.search}><ArrowRight size={21} /></button>
        </div>
      </form>
      <Link className="hall-shortcut" to={'/halls/' + hall.id}>
        <span><small>{t.hall} {hall.number}</small><strong>{hall.title[language]}</strong></span>
        <ArrowDownRight size={25} aria-hidden="true" />
      </Link>
    </div>
    <section className="home-section">
      <div className="section-heading"><h2>{t.exhibits}</h2><Link className="text-link" to="/catalogue">{t.viewAll}<ArrowRight size={17} /></Link></div>
      <ExhibitGrid items={exhibits} />
    </section>
    <section className="home-section">
      <div className="section-heading"><h2>{t.themes}</h2></div>
      <div className="topic-links">{topics.map(topic => <Link key={topic} to={'/catalogue?topic=' + topic}>{t[topic]}<ArrowUpRight size={18} /></Link>)}</div>
    </section>
  </div>
}
