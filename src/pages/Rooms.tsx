import { Crosshair, Map as MapIcon, Minus, Plus, RotateCcw } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ExhibitGrid } from '../components/ExhibitGrid'
import { HallLinks } from '../components/HallLinks'
import { ImageViewer } from '../components/ImageViewer'
import { MediaImage } from '../components/MediaImage'
import { RoomPanorama } from '../components/RoomPanorama'
import { exhibits, floorPlan, halls, hasHallMaterials } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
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
              }} />)}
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

  return <div className="frame page hall-page">
    <Link className="text-link back" to="/plan"><MapIcon size={17} aria-hidden="true" />{t.plan}</Link>
    <p className="kicker">{hall.title ? t.hall + ' ' + hall.number + ' · ' : ''}{t.floor}</p>
    <h1>{hall.title?.[language] ?? t.hall + ' ' + hall.number}</h1>
    {hall.description && <p className="lede">{hall.description[language]}</p>}
    {hall.views.length > 0 && <RoomPanorama key={hall.id} hall={hall} items={items} />}
    {items.length > 0 ? <section className="home-section">
      <div className="section-heading"><h2>{t.exhibits}</h2><Link className="text-link" to="/plan"><MapIcon size={18} />{t.plan}</Link></div>
      <ExhibitGrid items={items} />
    </section> : <p className="lede">{t.pendingHall}</p>}
  </div>
}
