'use client'

interface Props {
  photo?: string | null
  name?: string
  fallback?: string
  className?: string
  style?: React.CSSProperties
}

export default function PlayerPhoto({ photo, fallback = '?', className = '', style }: Props) {
  if (!photo) {
    return (
      <div className={`flex items-center justify-center ${className}`} style={style}>
        <span style={{ color: '#D4960A', fontWeight: 800, fontSize: 11 }}>{fallback}</span>
      </div>
    )
  }
  return (
    <img
      src={photo}
      alt=""
      className={`object-cover object-top ${className}`}
      style={style}
      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
    />
  )
}
