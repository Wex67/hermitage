import { DoorOpen, Map } from 'lucide-react'
import { Link } from 'react-router-dom'
import { halls, hasHallMaterials } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'

export function HallLinks({ showPlan = false }: { showPlan?: boolean }) {
  const { t, language } = useLanguage()

  return <section className="room-index" aria-labelledby="room-index-title">
    <h2 id="room-index-title">{t.exploreHalls}</h2>
    <ul className="room-list">
      {halls.map(hall => {
        const ready = hasHallMaterials(hall)
        const details = hall.title?.[language] ?? (ready ? t.exhibits : t.pendingShort)
        return <li key={hall.id}><Link to={'/halls/' + hall.id} className={ready ? 'room-link is-ready' : 'room-link'}
          aria-label={t.hall + ' ' + hall.number + ' · ' + details + (!ready && hall.title ? ' · ' + t.pendingShort : '')}>
          <span className="room-number">{hall.number}</span>
          <span>{details}{!ready && hall.title && <small className="room-status">{t.pendingShort}</small>}</span>
          {ready && <DoorOpen size={18} aria-hidden="true" />}
        </Link></li>
      })}
    </ul>
    {showPlan && <Link className="text-link" to="/plan"><Map size={19} aria-hidden="true" />{t.goToPlan}</Link>}
  </section>
}
