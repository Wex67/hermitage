import { useEffect, useState } from 'react'

interface InstallEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function watchAppUpdates(onUpdate: (apply?: () => void) => void) {
  const workers = navigator.serviceWorker
  let disposed = false
  let registration: ServiceWorkerRegistration | undefined
  let installing: ServiceWorker | null = null
  let reloadRequested = false

  function controllerChanged() {
    if (reloadRequested) window.location.reload()
    else onUpdate()
  }

  function checkWaiting() {
    const waiting = registration?.waiting
    if (disposed || !waiting || !workers.controller) return
    onUpdate(() => {
      reloadRequested = true
      waiting.postMessage({ type: 'SKIP_WAITING' })
    })
  }

  function observeInstall() {
    installing?.removeEventListener('statechange', checkWaiting)
    installing = registration?.installing ?? null
    installing?.addEventListener('statechange', checkWaiting)
    checkWaiting()
  }

  workers.addEventListener('controllerchange', controllerChanged)
  void workers.register(new URL('sw.js', document.baseURI)).then(result => {
    if (disposed) return
    registration = result
    registration.addEventListener('updatefound', observeInstall)
    observeInstall()
  }).catch(() => undefined)

  return () => {
    disposed = true
    registration?.removeEventListener('updatefound', observeInstall)
    installing?.removeEventListener('statechange', checkWaiting)
    workers.removeEventListener('controllerchange', controllerChanged)
  }
}

export function useAppStatus() {
  const [online, setOnline] = useState(navigator.onLine)
  const [installEvent, setInstallEvent] = useState<InstallEvent>()
  const [applyUpdate, setApplyUpdate] = useState<() => void>()

  useEffect(() => {
    const connectivity = () => setOnline(navigator.onLine)
    const captureInstall = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as InstallEvent)
    }
    const installed = () => setInstallEvent(undefined)
    window.addEventListener('online', connectivity)
    window.addEventListener('offline', connectivity)
    window.addEventListener('beforeinstallprompt', captureInstall)
    window.addEventListener('appinstalled', installed)

    const stopWatching = import.meta.env.PROD && 'serviceWorker' in navigator
      ? watchAppUpdates(apply => setApplyUpdate(() => apply))
      : undefined

    return () => {
      stopWatching?.()
      window.removeEventListener('online', connectivity)
      window.removeEventListener('offline', connectivity)
      window.removeEventListener('beforeinstallprompt', captureInstall)
      window.removeEventListener('appinstalled', installed)
    }
  }, [])

  const install = installEvent && (async () => {
    setInstallEvent(undefined)
    await installEvent.prompt().catch(() => undefined)
  })

  return { online, install, applyUpdate }
}
