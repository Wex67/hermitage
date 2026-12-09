import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'

export function NotFound() {
  const { t } = useLanguage()
  return <div className="frame page"><h1>{t.notFound}</h1><Link className="button primary" to="/">{t.home}</Link></div>
}
