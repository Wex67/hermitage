import { Download, HardDrive, RotateCcw, Smartphone, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { halls, hasHallMaterials } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import { available, downloadPackage, packageFiles, removePackages, savedCount, totalBytes } from '../services/offline'

const allFiles = packageFiles()
const roomPackages = halls.filter(hasHallMaterials)
  .map(hall => ({ hall, files: packageFiles(hall.id) }))
type Notice = 'downloaded' | 'removed' | 'downloadError' | 'unavailable'
type Action = { type: 'download'; files: typeof allFiles } | { type: 'remove' } | { type: 'check' }

export function Offline() {
  const { t, language } = useLanguage()
  const { install } = useOutletContext<{ install?: () => Promise<void> }>()
  const [counts, setCounts] = useState<number[]>()
  const [action, setAction] = useState<Action>()
  const [failed, setFailed] = useState<Action>()
  const [completed, setCompleted] = useState(0)
  const [notice, setNotice] = useState<Notice>()

  useEffect(() => {
    if (!available) return
    let mounted = true
    Promise.all([allFiles, ...roomPackages.map(room => room.files)].map(savedCount)).then(result => {
      if (mounted) setCounts(result)
    }).catch(() => { if (mounted) setNotice('unavailable') })
    return () => { mounted = false }
  }, [])

  async function run(next: Action) {
    setAction(next)
    setFailed(undefined)
    setCompleted(0)
    setNotice(undefined)
    try {
      if (next.type === 'download') await downloadPackage(next.files, setCompleted)
      if (next.type === 'remove') await removePackages()
      if (next.type !== 'check') setNotice(next.type === 'download' ? 'downloaded' : 'removed')
    } catch { setNotice('downloadError'); setFailed(next) }
    finally {
      try { setCounts(await Promise.all([allFiles, ...roomPackages.map(room => room.files)].map(savedCount))) }
      catch { setCounts(undefined); setNotice('downloadError'); setFailed({ type: 'check' }) }
      setAction(undefined)
    }
  }

  const size = (bytes: number) => new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(bytes / 1e6) + ' ' + t.mb
  const state = (count: number | undefined, total: number) => count === undefined ? t.checking : count === 0 ? t.missing : count === total ? t.ready : t.partial

  return <div className="frame page offline-page">
    <h1>{t.offline}</h1>
    <p className="lede">{t.offlineIntro}</p>
    <div className="offline-layout">
      <section className="offline-panel">
        <h2><HardDrive size={23} /> {t.downloadAll}</h2>
        {available ? <>
          <p className="package-status" role="status">{state(counts?.[0], allFiles.length)} · {size(totalBytes(allFiles))}</p>
          <div className="offline-actions">
            <button type="button" className="button primary" disabled={!!action || counts?.[0] === allFiles.length} onClick={() => void run({ type: 'download', files: allFiles })}>
              <Download size={18} />{t.downloadAll}
            </button>
            <button type="button" className="button outline" disabled={!!action} onClick={() => void run({ type: 'check' })}>
              <RotateCcw size={17} />{t.check}
            </button>
            <button type="button" className="button quiet" disabled={!!action || !counts?.[0]} onClick={() => void run({ type: 'remove' })}>
              <Trash2 size={17} />{t.remove}
            </button>
          </div>
          <div className="offline-room-list">
            {roomPackages.map(({ hall, files }, index) => <div className="offline-room" key={hall.id}>
              <div><h3>{t.hall} {hall.number}</h3><span>{state(counts?.[index + 1], files.length)} · {size(totalBytes(files))}</span></div>
              <button type="button" className="button outline" disabled={!!action || counts?.[index + 1] === files.length}
                onClick={() => void run({ type: 'download', files })}><Download size={17} />{t.downloadHall}</button>
            </div>)}
          </div>
          {action?.type === 'download' && <div className="download-progress">
            <span>{t.loading} {size(completed)} / {size(totalBytes(action.files))}</span>
            <progress aria-label={t.loading} max={totalBytes(action.files)} value={completed} />
          </div>}
          {notice && <p role="status">{t[notice]}</p>}
          {failed && <button className="button outline" type="button" disabled={!!action} onClick={() => void run(failed)}>{t.retry}</button>}
        </> : <p>{t.unavailable}</p>}
        <p className="storage-note">{t.storage}</p>
      </section>
      <section className="offline-panel install-panel">
        <h2><Smartphone size={22} /> {t.install}</h2>
        {install && <button type="button" className="button primary" onClick={() => void install()}>{t.installNow}</button>}
        <p>{t.ios}</p>
        <p>{t.otherInstall}</p>
      </section>
    </div>
  </div>
}
