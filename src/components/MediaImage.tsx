import { ImageOff } from 'lucide-react'
import { useEffect, useState, type ComponentProps } from 'react'
import { mediaUrl } from '../data/collection'
import { useLanguage } from '../hooks/useLanguage'

type ImageProps = Omit<ComponentProps<'img'>, 'src' | 'onError'> & { file: string }

export function MediaImage({ file, className = '', alt, ...props }: ImageProps) {
  const { t } = useLanguage()
  const [failedFile, setFailedFile] = useState('')
  useEffect(() => {
    const retry = () => setFailedFile('')
    window.addEventListener('online', retry)
    return () => window.removeEventListener('online', retry)
  }, [])

  if (failedFile === file) return <div className={'media-fallback ' + className} role="img" aria-label={[alt, t.noMedia].filter(Boolean).join(' — ')}>
    <ImageOff size={24} aria-hidden="true" /><span>{t.noMedia}</span>
  </div>
  return <img {...props} className={className} alt={alt} src={mediaUrl(file)} onError={() => setFailedFile(file)} />
}
