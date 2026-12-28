import { BookOpen, DoorOpen } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AudioGuide } from '../components/AudioGuide'
import { MediaImage } from '../components/MediaImage'
import { exhibits, halls, topics } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import { NotFound } from './NotFound'

export function Exhibit() {
  const { exhibitId } = useParams()
  const { t, language } = useLanguage()
  const item = exhibits.find(exhibit => exhibit.id === exhibitId)
  if (!item) return <NotFound />
  const hall = halls.find(room => room.id === item.hallId)

  return <article className="frame page exhibit-page">
    <div className="back-links">
      <Link className="text-link" to="/catalogue"><BookOpen size={17} aria-hidden="true" />{t.backCatalogue}</Link>
      {hall && <Link className="text-link" to={'/halls/' + hall.id}><DoorOpen size={17} aria-hidden="true" />{t.hall} {hall.number}</Link>}
    </div>
    <div className="exhibit-layout">
      <figure className="exhibit-figure">
        <MediaImage file={item.image} alt={item.title[language]} width={1280} height={1707} fetchPriority="high" />
      </figure>
      <div className="exhibit-copy">
        {item.period && <p className="kicker">{item.period[language]}</p>}
        <h1>{item.title[language]}</h1>
        <AudioGuide key={item.id} item={item} />
        {item.technique && <p className="exhibit-technique"><span>{t.technique}</span>{item.technique[language]}</p>}
        <section className="about">
          <h2>{t.about}</h2>
          <p>{item.description[language]}</p>
          <div className="tags" aria-label={t.themes}>
            {topics.filter(topic => item.topicCodes[topic]).map(topic => <Link key={topic} to={'/catalogue?topic=' + topic}>{t.themeTitles[topic]}</Link>)}
          </div>
        </section>
      </div>
    </div>
  </article>
}
