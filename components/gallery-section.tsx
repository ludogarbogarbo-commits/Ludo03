"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { SITE_CONFIG } from "@/lib/constants"
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"
import { SectionHeading } from "./motion/section-heading"

function getImageSrc(
  image: { caption: string; src?: string; query?: string },
  size: { width: number; height: number },
) {
  if (image.src) {
    return image.src
  }
  return `/placeholder.svg?height=${size.height}&width=${size.width}&query=${encodeURIComponent(image.query || image.caption)}`
}

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const { t } = useLanguage()
  const images = SITE_CONFIG.galleryImages
  const touchStart = useRef<number | null>(null)

  const close = useCallback(() => setSelectedImage(null), [])
  const go = useCallback(
    (dir: 1 | -1) => setSelectedImage((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  )

  // Keyboard navigation + scroll lock while the lightbox is open
  useEffect(() => {
    if (selectedImage === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [selectedImage, close, go])

  return (
    <section id="gallery" className="py-24 sm:py-36 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={t("galleryEyebrow")} title={t("galleryTitle")} />
          <Reveal delay={150}>
            <p className="max-w-xs text-sm text-muted-foreground">{t("gallerySubtitle")}</p>
          </Reveal>
        </div>

        {/* Masonry layout */}
        <div className="mt-14 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 [&>*]:mb-3 sm:[&>*]:mb-4">
          {images.map((image, index) => (
            <Reveal key={index} delay={(index % 4) * 80} className="break-inside-avoid">
              <button
                onClick={() => setSelectedImage(index)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                aria-label={`View ${image.caption}`}
              >
                <img
                  src={getImageSrc(image, { width: 600, height: 600 })}
                  alt={image.caption}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">{image.caption}</p>
                  <Expand className="h-4 w-4 text-white" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return
            const dx = e.changedTouches[0].clientX - touchStart.current
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
            touchStart.current = null
          }}
        >
          <div className="flex items-center justify-between p-4 sm:p-6 text-white">
            <p className="text-sm tabular-nums text-white/60">
              {String(selectedImage + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>
            <button
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              aria-label={t("close")}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20 min-h-0">
            <img
              key={selectedImage}
              src={getImageSrc(images[selectedImage], { width: 1600, height: 1000 })}
              alt={images[selectedImage].caption}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full max-w-full rounded-xl object-contain animate-in fade-in zoom-in-95 duration-500"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute left-2 sm:left-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label={t("previous")}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute right-2 sm:right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label={t("next")}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <p className="py-3 text-center font-serif text-xl text-white">{images[selectedImage].caption}</p>

          {/* Thumbnails */}
          <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-6" onClick={(e) => e.stopPropagation()}>
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-all ${
                  index === selectedImage ? "opacity-100 ring-2 ring-accent" : "opacity-40 hover:opacity-80"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <img src={getImageSrc(img, { width: 120, height: 120 })} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
