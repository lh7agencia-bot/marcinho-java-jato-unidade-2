import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function GalleryLightbox() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % GALLERY_PHOTOS.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="galeria" className="bg-[#FFFFFF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[#4A4A4A]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9A7B1C]">Estrutura e resultados reais</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1F1F1F] sm:text-4xl [text-wrap:balance]">
              Conheça o Marcinho Lavajato Unidade 2 por dentro
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
            Clique em qualquer foto para ampliar e conferir o cuidado aplicado no nosso espaço em Jardim Camburi.
          </p>
        </div>

        {/* Asymmetric editorial grid with all 4 real establishment photos */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar foto ${index + 1}: ${photo.caption}`}
                className={`group relative overflow-hidden rounded-xl border border-[#4A4A4A]/15 bg-[#2B2B2B] text-left transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isWide ? 'md:col-span-7 aspect-[16/10]' : 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                } min-h-[240px] sm:min-h-[300px]`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={`Foto ${index + 1} · Marcinho Lavajato Unidade 2`}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-[#D4AF37] tabular-nums">
                      0{index + 1} / 0{GALLERY_PHOTOS.length}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-snug text-white">
                      {photo.caption}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-white transition-colors group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#1C1C1C]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activePhoto.alt}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/92 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#1C1C1C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3 text-sm text-neutral-200">
                <span className="font-semibold text-[#D4AF37] tabular-nums">
                  {activeIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
                <span aria-hidden="true" className="text-neutral-500">
                  ·
                </span>
                <span className="truncate font-medium text-white">{BUSINESS_CAPTION_LABEL}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-neutral-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[72vh] min-h-[300px] items-center justify-center bg-black">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="eager"
                className="max-h-[72vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-neutral-200">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                {GALLERY_PHOTOS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Ir para foto ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-[#D4AF37]' : 'w-2.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const BUSINESS_CAPTION_LABEL = 'Marcinho Lavajato Unidade 2';
