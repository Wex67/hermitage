import { Headphones, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { mediaUrl } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'
import type { Exhibit, Language } from '../types'

function timeLabel(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

export function AudioGuide({ item }: { item: Exhibit }) {
  const { t, language } = useLanguage()
  const [override, setOverride] = useState<Language>()
  const track = override ?? language

  return <section className="audio-guide" aria-labelledby="audio-title">
    <div className="audio-heading">
      <h2 id="audio-title"><Headphones size={21} aria-hidden="true" /> {t.audioGuide}</h2>
      <div className="languages audio-language" role="group" aria-label={t.audioLanguage}>
        <button type="button" lang="ru" aria-pressed={track === 'ru'} onClick={() => setOverride('ru')}>RU</button>
        <button type="button" lang="zh-CN" aria-pressed={track === 'zh-CN'} onClick={() => setOverride('zh-CN')}>中文</button>
      </div>
    </div>
    <TrackPlayer key={item.id + track} source={item.audio[track]} expectedDuration={item.duration[track]} />
  </section>
}

function TrackPlayer({ source, expectedDuration }: { source: string; expectedDuration: number }) {
  const { t } = useLanguage()
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    const player = audio.current
    return () => { player?.pause() }
  }, [])

  async function toggle() {
    const player = audio.current
    if (!player) return
    if (!player.paused) { player.pause(); return }
    setError(false)
    if (player.error) player.load()
    try { await player.play() } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) setError(true)
    }
  }

  return <>
    <audio ref={audio} src={mediaUrl(source)} preload="none" crossOrigin="anonymous"
      onDurationChange={({ currentTarget }) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
      onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
      onError={() => { setError(true); setPlaying(false) }} />
    <div className="audio-controls">
      <button className="audio-play" type="button" aria-label={playing ? t.pause : t.play} onClick={() => void toggle()}>
        {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
      </button>
      <div className="audio-timeline">
        <input aria-label={t.audioPosition} aria-valuetext={timeLabel(position)} type="range" min="0"
          max={duration || expectedDuration} step="0.1" value={position} disabled={!duration}
          onChange={event => {
            const next = Number(event.currentTarget.value)
            if (audio.current) audio.current.currentTime = next
            setPosition(next)
          }} />
        <div className="time-labels"><span>{timeLabel(position)}</span><span>{timeLabel(duration || expectedDuration)}</span></div>
      </div>
    </div>
    {error && <p role="status" className="audio-error">{t.audioError}</p>}
  </>
}
