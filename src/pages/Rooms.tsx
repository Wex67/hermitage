import { ArrowLeft, ArrowUpRight, Crosshair, Map as MapIcon, Minus, Plus, RotateCcw } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { HallLinks } from '../components/HallLinks'
import { ImageViewer } from '../components/ImageViewer'
import { MediaImage } from '../components/MediaImage'
import { exhibits, floorPlan, halls, hasHallMaterials } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import type { Hall as HallData } from '../types'
import { NotFound } from './NotFound'

export function Plan() {
  const { t } = useLanguage()
  const viewport = useRef<HTMLDivElement>(null)
  const [view, setView] = useState(() => window.matchMedia('(max-width: 720px)').matches
    ? { zoom: 2.5, x: 0.32, y: 0.53 } : { zoom: 1, x: 0, y: 0 })

  useLayoutEffect(() => {
    const element = viewport.current
    if (!element) return
    element.scrollLeft = view.x * element.scrollWidth - element.clientWidth / 2
    element.scrollTop = view.y * element.scrollHeight - element.clientHeight / 2
  }, [view])

  function zoomBy(step: number) {
    const element = viewport.current
    if (!element) return
    setView(current => ({
      zoom: Math.min(4, Math.max(1, current.zoom + step)),
      x: (element.scrollLeft + element.clientWidth / 2) / element.scrollWidth,
      y: (element.scrollTop + element.clientHeight / 2) / element.scrollHeight,
    }))
  }

  return <div className="frame page">
    <p className="kicker">{t.floor}</p>
    <h1>{t.plan}</h1>
    <div className="plan-layout">
      <section>
        <div className="viewer-toolbar">
          <p>{t.mapHint}</p>
          <div className="zoom-controls">
            <button type="button" aria-label={t.mapFocus} title={t.mapFocus} onClick={() => setView({ zoom: 2.5, x: 0.32, y: 0.53 })}><Crosshair size={19} /></button>
            <button type="button" aria-label={t.zoomOut} disabled={view.zoom === 1} onClick={() => zoomBy(-0.5)}><Minus size={19} /></button>
            <button type="button" aria-label={t.zoomReset} onClick={() => setView({ zoom: 1, x: 0, y: 0 })}><RotateCcw size={17} /></button>
            <button type="button" aria-label={t.zoomIn} disabled={view.zoom === 4} onClick={() => zoomBy(0.5)}><Plus size={19} /></button>
          </div>
        </div>
        <ImageViewer label={t.plan} viewportRef={viewport}>
          <div className="plan-stage" style={{ width: view.zoom * 100 + '%', aspectRatio: floorPlan.width + ' / ' + floorPlan.height }}>
            <MediaImage file={floorPlan.file} width={floorPlan.width} height={floorPlan.height} alt={t.mapSource} draggable={false} />
            {halls.map(hall => hall.mapArea && <Link
              className={hasHallMaterials(hall) ? 'map-point is-ready' : 'map-point'} key={hall.id} to={'/halls/' + hall.id}
              aria-label={t.hall + ' ' + hall.number} style={{
                left: 100 * hall.mapArea.x / floorPlan.width + '%', top: 100 * hall.mapArea.y / floorPlan.height + '%',
                width: 100 * hall.mapArea.width / floorPlan.width + '%', height: 100 * hall.mapArea.height / floorPlan.height + '%',
              }}>{hall.number}</Link>)}
          </div>
        </ImageViewer>
      </section>
      <HallLinks />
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
    <p className="kicker">{hall.title ? t.hall + ' ' + hall.number + ' · ' : ''}{t.floor}</p>
    <h1>{hall.title?.[language] ?? t.hall + ' ' + hall.number}</h1>
    {hall.description && <p className="lede">{hall.description[language]}</p>}
    {hall.views.length > 0 && <>
      <Link className="button primary" to="overview">{t.overview}<ArrowUpRight size={18} /></Link>
      <div className="hall-images">{hall.views.map((view, index) => <MediaImage key={view.image} file={view.image}
        alt={t.view + ' ' + (index + 1)} width={view.width} height={view.height} />)}</div>
    </>}
    {items.length > 0 ? <section className="home-section">
      <div className="section-heading"><h2>{t.exhibits}</h2><Link className="text-link" to="/plan"><MapIcon size={18} />{t.plan}</Link></div>
      <ExhibitGrid items={items} />
    </section> : <p className="lede">{t.pendingHall}</p>}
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
  const items = exhibits.filter(exhibit => exhibit.hallId === hall.id)

  return <div className="frame page">
    <Link className="text-link back" to={'/halls/' + hall.id}><ArrowLeft size={17} />{t.backHall}</Link>
    <p className="kicker">{t.hall} {hall.number}</p>
    <h1>{t.overview}</h1>
    <figure className="room-panorama">
      <div className="viewer-toolbar">
        <p>{t.panoramaHint}</p>
        <div className="angles" role="group" aria-label={t.overview}>
          {hall.views.map((item, angle) => <button key={item.image} aria-pressed={angle === index} type="button"
            onClick={() => setIndex(angle)}>{t.view} {angle + 1}</button>)}
        </div>
      </div>
      <ImageViewer key={view.image} label={t.view + ' ' + (index + 1)} horizontal>
        <div className="panorama-stage" style={{ aspectRatio: view.width + ' / ' + view.height }}>
          <MediaImage file={view.image} alt={hall.title?.[language] ?? t.hall + ' ' + hall.number} width={view.width} height={view.height} draggable={false} />
        </div>
      </ImageViewer>
      {items.length > 0 && <figcaption className="panorama-caption">
        <h2>{t.guideExhibits}</h2>
        <p>{t.placementNote}</p>
        <ul className="panorama-exhibits">
          {items.map(item => <li key={item.id}><Link to={'/exhibits/' + item.id}>
            <MediaImage file={item.image} alt="" width={1280} height={1707} loading="lazy" />
            <span>{item.title[language]}</span>
          </Link></li>)}
        </ul>
      </figcaption>}
    </figure>
  </div>
}
