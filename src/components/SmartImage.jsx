import { useState } from 'react'

function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  width,
  height,
  fetchPriority,
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div
        className={`image-fallback ${className}`}
        role="img"
        aria-label={`${alt} image unavailable`}
      >
        <span>Image unavailable</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      width={width}
      height={height}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setHasError(true)}
    />
  )
}

export default SmartImage
