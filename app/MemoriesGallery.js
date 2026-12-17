'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'

const CATEGORIES = ['All', 'Sukoon & Bachpan', 'Festive & Grace', 'Bhai-Behen Bond']

export default function MemoriesGallery({ photos }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return photos
    return photos.filter((item) => item.category === activeCategory)
  }, [activeCategory, photos])

  useEffect(() => {
    setSpotlightIndex(0)
  }, [activeCategory])

  const currentSpotlight = filteredPhotos[spotlightIndex] || filteredPhotos[0]

  const stepSpotlight = useCallback(
    (delta) => {
      if (!filteredPhotos.length) return
      setSpotlightIndex((prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length)
    },
    [filteredPhotos.length]
  )

  const stepLightbox = useCallback(
    (delta) => {
      if (lightboxIndex === null || !filteredPhotos.length) return
      setLightboxIndex((prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length)
    },
    [filteredPhotos.length, lightboxIndex]
  )

  useEffect(() => {
    if (lightboxIndex === null) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowRight') stepLightbox(1)
      if (event.key === 'ArrowLeft') stepLightbox(-1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, stepLightbox])

  const activeLightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null

  return (
    <section className="memories-section" id="memories">
      <div className="memories-shell reveal">
        <div className="memories-header">
          <p className="section-tag">📸 Little Moments, Forever Kept</p>
          <h2 className="section-heading memories-heading">
            Gg ke liye ek khaas gallery
          </h2>
          <p className="section-sub">
            &ldquo;Aapke saath bitaya hua har lamha, har haseen pal hamesha dil ke sabse kareeb rehta hai ✨&rdquo;
          </p>

          <div className="gallery-filters" role="tablist" aria-label="Filter memories by theme">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? photos.length
                  : photos.filter((p) => p.category === category).length
              const selected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`gallery-filter-pill ${selected ? 'is-selected' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="gallery-filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Spotlight Memory Showcase ── */}
        {currentSpotlight && (
          <div className="gallery-spotlight">
            <button
              type="button"
              className="spotlight-image-panel"
              onClick={() => setLightboxIndex(spotlightIndex)}
              aria-label={`Open ${currentSpotlight.title} in full view`}
            >
              <Image
                src={currentSpotlight.src}
                alt={currentSpotlight.title}
                className="spotlight-image"
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 55vw"
              />
              <span className="spotlight-zoom-hint">Tap for Full View ⤢</span>
            </button>

            <div className="spotlight-story-panel">
              <div className="spotlight-meta-row">
                <span className="spotlight-category">{currentSpotlight.category}</span>
                <span className="spotlight-counter">
                  {String(spotlightIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="spotlight-title">{currentSpotlight.title}</h3>
              <p className="spotlight-note">&ldquo;{currentSpotlight.note}&rdquo;</p>
              <p className="spotlight-signature">For Big Sis Gg🐼</p>

              <div className="spotlight-controls">
                <button
                  type="button"
                  className="spotlight-nav-btn"
                  onClick={() => stepSpotlight(-1)}
                  aria-label="Previous featured memory"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="spotlight-nav-btn spotlight-expand-btn"
                  onClick={() => setLightboxIndex(spotlightIndex)}
                >
                  Open Story Card ✨
                </button>
                <button
                  type="button"
                  className="spotlight-nav-btn"
                  onClick={() => stepSpotlight(1)}
                  aria-label="Next featured memory"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Clean Bento Museum Grid ── */}
        <div className="memories-grid">
          {filteredPhotos.map((photo, index) => {
            const isFeatured = index === spotlightIndex
            return (
              <article
                key={photo.src.src}
                className={`memory-card ${isFeatured ? 'is-spotlighted' : ''}`}
              >
                <button
                  type="button"
                  className="memory-frame"
                  onClick={() => {
                    setSpotlightIndex(index)
                    setLightboxIndex(index)
                  }}
                  aria-label={`View memory ${photo.title}`}
                >
                  <div className="memory-image-wrap">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      className="memory-image"
                      placeholder="blur"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="memory-index-badge">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="memory-caption">
                    <span className="memory-cat-tag">{photo.category}</span>
                    <h3>{photo.title}</h3>
                    <p>{photo.note}</p>
                  </div>
                </button>
              </article>
            )
          })}
        </div>
      </div>

      {/* ── Full-Screen Story Lightbox ── */}
      {activeLightboxPhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close memory viewer"
            >
              ×
            </button>

            <div className="lightbox-media">
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title}
                className="lightbox-img"
                placeholder="blur"
                sizes="90vw"
              />
            </div>

            <div className="lightbox-caption-bar">
              <div>
                <span className="spotlight-category">{activeLightboxPhoto.category}</span>
                <h3 className="lightbox-title">{activeLightboxPhoto.title}</h3>
                <p className="lightbox-note">&ldquo;{activeLightboxPhoto.note}&rdquo;</p>
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="spotlight-nav-btn"
                  onClick={() => stepLightbox(-1)}
                >
                  ← Prev
                </button>
                <span className="spotlight-counter">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="spotlight-nav-btn"
                  onClick={() => stepLightbox(1)}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
