import { BookOpen, Download, House, Map, WifiOff } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { useAppStatus } from '../hooks/useAppStatus'

export function Shell() {
  const { t, language, setLanguage } = useLanguage()
  const { online, install, applyUpdate } = useAppStatus()
  const { pathname } = useLocation()
  const content = useRef<HTMLElement>(null)
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    window.scrollTo(0, 0)
    content.current?.focus({ preventScroll: true })
  }, [pathname])

  const links = [[House, '/', t.home], [BookOpen, '/catalogue', t.catalogue], [Map, '/plan', t.plan], [Download, '/offline', t.offline]] as const

  return <>
    <a className="skip" href="#content" onClick={event => { event.preventDefault(); content.current?.focus() }}>{t.skip}</a>
    <header className="site-header">
      <div className="frame header-inner">
        <Link className="wordmark" to="/">
          <img src={import.meta.env.BASE_URL + 'icons/app-192.png'} alt="" />
          <span><strong>{t.brand}</strong><small>{t.collection}</small></span>
        </Link>
        <nav className="nav" aria-label={t.collection}>
          {links.map(([Icon, to, label]) => <NavLink key={to} to={to} end={to === '/'}>
            <Icon size={19} aria-hidden="true" /><span>{label}</span>
          </NavLink>)}
        </nav>
        <div className="languages" role="group" aria-label={t.language}>
          <button type="button" lang="ru" aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>RU</button>
          <button type="button" lang="zh-CN" aria-pressed={language === 'zh-CN'} onClick={() => setLanguage('zh-CN')}>中文</button>
        </div>
      </div>
    </header>
    {(!online || applyUpdate) && <div className="frame status-bar" role="status">
      {!online && <span><WifiOff size={16} /> {t.offlineStatus}</span>}
      {applyUpdate && <span>{t.update} <button type="button" onClick={applyUpdate}>{t.reload}</button></span>}
    </div>}
    <main id="content" ref={content} tabIndex={-1}><Outlet context={{ install }} /></main>
    <footer className="frame site-footer"><span>{t.brand} · {t.collection}</span><span>{t.footer}</span></footer>
  </>
}
