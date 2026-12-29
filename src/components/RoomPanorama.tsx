import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import type { Exhibit, Hall } from '../types'
import { ImageViewer } from './ImageViewer'
import { MediaImage } from './MediaImage'

const cycles = [-2, -1, 0, 1, 2]

export function RoomPanorama({ hall, items }: { hall: Hall; items: Exhibit[] }) {
  const { t, language } = useLanguage()
  const byId = new Map(items.map(item => [item.id, item]))
  const viewportRef = useRef<HTMLDivElement>(null)
  const cycleRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const cycle = cycleRef.current
    if (!viewport || !cycle) return
    let cycleWidth = 0

    const measure = () => {
      const nextWidth = cycle.getBoundingClientRect().width
      if (!nextWidth || nextWidth === cycleWidth) return
      const firstPin = cycle.querySelector<HTMLElement>('.panorama-stop')
      const initialShift = firstPin && viewport.clientWidth < 600
        ? Math.max(0, firstPin.offsetLeft - viewport.clientWidth * 0.35) : 0
      const cycleOffset = cycleWidth ? viewport.scrollLeft / cycleWidth : 2 + initialShift / nextWidth
      cycleWidth = nextWidth
      viewport.scrollLeft = cycleOffset * cycleWidth
    }

    const wrap = () => {
      if (!cycleWidth) return
      // Move by one full copy so the same pixels stay under the pointer.
      if (viewport.scrollLeft < cycleWidth) viewport.scrollLeft += cycleWidth
      else if (viewport.scrollLeft >= 3 * cycleWidth) viewport.scrollLeft -= cycleWidth
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(cycle)
    viewport.addEventListener('scroll', wrap, { passive: true })
    return () => {
      observer.disconnect()
      viewport.removeEventListener('scroll', wrap)
    }
  }, [hall.id])

  return <figure className="room-panorama">
    <ImageViewer label={t.overview} horizontal viewportRef={viewportRef}>
      <div className="panorama-stage">
        {cycles.map(offset => <div key={offset} className="panorama-cycle"
          ref={offset === 0 ? cycleRef : undefined} aria-hidden={offset !== 0 || undefined}>
          {hall.views.map(view => {
            const start = view.crop?.start ?? 0
            const width = (view.crop?.end ?? view.width) - start
            return <div key={view.image} className="panorama-frame" style={{ aspectRatio: width + ' / ' + view.height }}>
              <div className="panorama-crop">
                <div className="panorama-photo" style={{ left: -100 * start / width + '%', width: 100 * view.width / width + '%' }}>
                  <MediaImage file={view.image} alt={offset === 0 ? hall.title?.[language] ?? t.hall + ' ' + hall.number : ''}
                    width={view.width} height={view.height} draggable={false} />
                </div>
              </div>
              {view.stops?.map(({ exhibitId, x, y, labelAbove }) => {
                const item = byId.get(exhibitId)
                if (!item) return null
                return <Link key={item.id} className="panorama-stop" to={'/exhibits/' + item.id}
                  style={{ left: (x - start) / width * 100 + '%', top: y / view.height * 100 + '%' }}
                  data-above={labelAbove} draggable={false}
                  tabIndex={offset === 0 ? undefined : -1}
                  onMouseDown={offset === 0 ? undefined : event => event.preventDefault()}>
                  <span className="panorama-pin" aria-hidden="true" />
                  <span className="panorama-name">{(item.cardTitle ?? item.title)[language]}</span>
                </Link>
              })}
            </div>
          })}
        </div>)}
      </div>
    </ImageViewer>
    <figcaption>{hall.views.some(view => view.stops?.length) ? t.panoramaHint : t.panoramaBrowse}</figcaption>
  </figure>
}
