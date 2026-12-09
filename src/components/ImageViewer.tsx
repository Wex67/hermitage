import { useRef, type PointerEvent, type ReactNode, type Ref } from 'react'

export function ImageViewer({ label, children, viewportRef, horizontal = false }: {
  label: string
  children: ReactNode
  viewportRef?: Ref<HTMLDivElement>
  horizontal?: boolean
}) {
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || event.pointerType !== 'mouse') return
    suppressClick.current = false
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
    if (!current.moved && (horizontal ? Math.abs(dx) < Math.max(6, Math.abs(dy)) : Math.abs(dx) + Math.abs(dy) < 6)) return
    if (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight) return
    current.moved = true
    suppressClick.current = true
    if (!element.hasPointerCapture(event.pointerId)) element.setPointerCapture(event.pointerId)
    element.scrollLeft = current.left - dx
    if (!horizontal) element.scrollTop = current.top - dy
  }

  return <div ref={viewportRef} className={horizontal ? 'image-viewer horizontal-viewer' : 'image-viewer'} tabIndex={0} role="region" aria-label={label}
    onPointerDown={start} onPointerMove={move}
    onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}
    onClickCapture={event => {
      if (!suppressClick.current || event.detail === 0) return
      suppressClick.current = false
      event.preventDefault()
      event.stopPropagation()
    }}
    onKeyDown={event => {
      if (!horizontal || event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      event.currentTarget.scrollLeft += event.key === 'ArrowLeft' ? -90 : 90
    }}>
    {children}
  </div>
}
