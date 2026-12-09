import { useRef, type PointerEvent, type ReactNode } from 'react'

export function ImageViewer({ label, children }: { label: string; children: ReactNode }) {
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number; moved: boolean } | null>(null)

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const element = event.currentTarget
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY,
      left: element.scrollLeft, top: element.scrollTop, moved: false }
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId || !(event.buttons & 1)) return
    const element = event.currentTarget
    const dx = event.clientX - current.x
    const dy = event.clientY - current.y
    if (!current.moved && Math.abs(dx) + Math.abs(dy) < 6) return
    if (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight) return
    current.moved = true
    if (!element.hasPointerCapture(event.pointerId)) element.setPointerCapture(event.pointerId)
    element.scrollLeft = current.left - dx
    element.scrollTop = current.top - dy
  }

  return <div className="image-viewer" tabIndex={0} role="region" aria-label={label}
    onPointerDown={start} onPointerMove={move}
    onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
    {children}
  </div>
}
