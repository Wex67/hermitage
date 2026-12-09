import { ArrowLeft, ArrowRight, ArrowUpRight, Map as MapIcon, Minus, Plus, RotateCcw, ScanLine } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { ImageViewer } from '../components/ImageViewer'
import { MediaImage } from '../components/MediaImage'
import { exhibits, halls, planImage } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import type { Hall as HallData } from '../types'
import { NotFound } from './NotFound'

export function Plan() {
  const { t, language } = useLanguage()
  const [zoom, setZoom] = useState(1)

  return <div className="frame page">
    <p className="kicker"><span />{t.floor}</p>
    <h1>{t.plan}</h1>
    <div className="plan-layout">
      <section>
        <div className="viewer-toolbar">
          <p>{t.mapHint}</p>
          <div className="zoom-controls">
            <button type="button" aria-label={t.zoomOut} disabled={zoom === 1} onClick={() => setZoom(value => value - 0.5)}><Minus size={19} /></button>
            <button type="button" aria-label={t.zoomReset} onClick={() => setZoom(1)}><RotateCcw size={17} /></button>
            <button type="button" aria-label={t.zoomIn} disabled={zoom === 3} onClick={() => setZoom(value => value + 0.5)}><Plus size={19} /></button>
          </div>
        </div>
        <ImageViewer label={t.plan}>
          <div className="plan-stage" style={{ width: zoom * 100 + '%' }}>
            <MediaImage file={planImage} width={1504} height={2052} alt={t.plan} draggable={false} />
            {halls.map(({ id, number, mapArea }) => mapArea && <Link className="map-point" key={id} to={'/halls/' + id}
              aria-label={t.hall + ' ' + number} style={{
                left: mapArea.x + '%', top: mapArea.y + '%', width: mapArea.width + '%', height: mapArea.height + '%',
              }}>{number}</Link>)}
          </div>
        </ImageViewer>
      </section>
      <aside className="plan-legend">
        <h2>{t.halls}</h2>
        {halls.map(hall => <Link className="hall-shortcut" key={hall.id} to={'/halls/' + hall.id}>
          <span><small>{t.hall} {hall.number}</small><strong>{hall.title[language]}</strong></span><ArrowUpRight size={22} />
        </Link>)}
        <p>{t.pendingHalls}</p>
      </aside>
    </div>
  </div>
}

export function Hall() {
  const { hallId } = useParams()
  const { t, language } = useLanguage()
  const hall = halls.find(item => item.id === hallId)
  if (!hall) return <NotFound />
  const items = exhibits.filter(item => item.hallId === hall.id)

  return <div className="frame page">
    <Link className="text-link back" to="/plan"><ArrowLeft size={17} />{t.plan}</Link>
    <p className="kicker"><span />{t.hall} {hall.number} · {t.floor}</p>
    <h1>{hall.title[language]}</h1>
    <p className="lede">{hall.description[language]}</p>
    {hall.views.length > 0 && <>
      <Link className="button primary" to="overview"><ScanLine size={19} />{t.overview}<ArrowUpRight size={18} /></Link>
      <div className="hall-images">{hall.views.map((view, index) => <MediaImage key={view.image} file={view.image}
        alt={t.view + ' ' + (index + 1)} width={view.width} height={view.height} />)}</div>
    </>}
    <section className="home-section">
      <div className="section-heading"><h2>{t.exhibits}</h2><Link className="text-link" to="/plan"><MapIcon size={18} />{t.plan}</Link></div>
      {items.length > 0 ? <ExhibitGrid items={items} /> : <p>{t.pendingHalls}</p>}
    </section>
  </div>
}

export function Overview() {
  const { hallId } = useParams()
  const hall = halls.find(item => item.id === hallId)
  return hall?.views.length ? <RoomViewer key={hall.id} hall={hall} /> : <NotFound />
}

function RoomViewer({ hall }: { hall: HallData }) {
  const { t, language } = useLanguage()
  const [index, setIndex] = useState(0)
  const view = hall.views[index]
  const points = view.hotspots.flatMap(point => {
    const exhibit = exhibits.find(item => item.id === point.exhibitId)
    return exhibit ? [{ ...point, exhibit }] : []
  })

  return <div className="frame page">
    <Link className="text-link back" to={'/halls/' + hall.id}><ArrowLeft size={17} />{t.backHall}</Link>
    <p className="kicker"><span />{t.hall} {hall.number}</p>
    <h1>{t.overview}</h1>
    <div className="viewer-toolbar">
      <p>{t.panoramaHint}</p>
      <div className="languages angles" role="group" aria-label={t.overview}>
        {hall.views.map((item, angle) => <button key={item.image} aria-pressed={angle === index} type="button"
          onClick={() => setIndex(angle)}>{t.view} {angle + 1}</button>)}
      </div>
    </div>
    <ImageViewer key={view.image} label={t.view + ' ' + (index + 1)}>
      <div className="panorama-stage">
        <MediaImage file={view.image} alt={hall.title[language]} width={view.width} height={view.height} draggable={false} />
        {points.map(({ x, y, exhibit }, i) => <Link key={exhibit.id} className="view-point"
          style={{ left: x + '%', top: y + '%' }} to={'/exhibits/' + exhibit.id}
          aria-label={exhibit.title[language]}>{i + 1}</Link>)}
      </div>
    </ImageViewer>
    <ol className="point-list">
      {points.map(({ exhibit }) => <li key={exhibit.id}><Link to={'/exhibits/' + exhibit.id}>
        {exhibit.title[language]}<ArrowRight size={17} /></Link></li>)}
    </ol>
  </div>
}
