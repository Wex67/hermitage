import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { halls } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import type { Exhibit } from '../types'
import { MediaImage } from './MediaImage'

export function ExhibitGrid({ items }: { items: Exhibit[] }) {
  const { language, t } = useLanguage()
  return <div className="exhibit-grid">
    {items.map(item => <article key={item.id} className="exhibit-card">
      <Link to={'/exhibits/' + item.id}>
        <div className="card-media"><MediaImage file={item.image} alt="" loading="lazy" width={1280} height={1707} /></div>
        <div className="card-copy">
          <div className="card-meta">{t.hall} {halls.find(hall => hall.id === item.hallId)?.number}</div>
          <h3>{item.title[language]} <ArrowUpRight size={19} aria-hidden="true" /></h3>
          <p>{item.technique[language]}</p>
        </div>
      </Link>
    </article>)}
  </div>
}
