import React, { useState, useRef, useCallback } from 'react';
import { placeholderImage } from '../utils/productPlaceholder';
import { sq } from '../constants/sq';

const LENS_SIZE = 140;
const ZOOM_LEVEL = 2.2;

export function ProductImageGallery({ product, embedded = false }) {
  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];
  const hasMultipleImages = images.length > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [lensVisible, setLensVisible] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: 0, y: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const containerRef = useRef(null);

  const activeImage = images[activeIndex] || product.image;
  const fallback = placeholderImage(product.name, product.id);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = fallback;
  };

  const updateLens = useCallback((clientX, clientY) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const maxX = rect.width - LENS_SIZE;
    const maxY = rect.height - LENS_SIZE;

    const lensX = Math.max(0, Math.min(x - LENS_SIZE / 2, maxX));
    const lensY = Math.max(0, Math.min(y - LENS_SIZE / 2, maxY));

    const percentX = maxX > 0 ? (lensX / maxX) * 100 : 0;
    const percentY = maxY > 0 ? (lensY / maxY) * 100 : 0;

    setLensPos({ x: lensX, y: lensY });
    setBgPos({ x: percentX, y: percentY });
  }, []);

  const handleMouseMove = (e) => {
    updateLens(e.clientX, e.clientY);
  };

  const handleMouseEnter = () => setLensVisible(true);
  const handleMouseLeave = () => setLensVisible(false);

  const shellClass = embedded
    ? 'w-full -mx-4 sm:mx-0'
    : 'card p-4 sm:p-5';
  const mainImageClass = embedded
    ? 'relative w-full aspect-square max-h-[min(72vh,520px)] bg-white overflow-hidden'
    : 'relative flex-1 aspect-square max-h-[420px] lg:max-h-[480px] bg-white rounded-xl overflow-hidden cursor-crosshair border border-slate-200';

  return (
    <div className={shellClass}>
      <div className={`flex flex-col ${embedded ? '' : 'lg:flex-row'} gap-4`}>
        {/* Thumbnails — only when more than one image */}
        {hasMultipleImages && (
          <div className="flex lg:flex-col gap-2 order-2 lg:order-1 lg:w-20 shrink-0 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
            {images.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 w-16 h-16 lg:w-full lg:h-20 rounded-xl border-2 overflow-hidden bg-white transition-all ${
                  activeIndex === idx
                    ? 'border-brand-500 ring-2 ring-brand-200 shadow-md'
                    : 'border-slate-200 hover:border-brand-300 opacity-80 hover:opacity-100'
                }`}
                aria-label={`View image ${idx + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-contain p-1"
                  onError={handleImageError}
                />
              </button>
            ))}
          </div>
        )}

        {/* Main image + zoom panel */}
        <div className={`flex flex-col ${embedded ? '' : 'lg:flex-row'} gap-4 flex-1 order-1 lg:order-2 min-w-0`}>
          <div
            ref={containerRef}
            className={`${mainImageClass} ${embedded ? 'cursor-pointer' : 'cursor-crosshair'}`}
            onMouseMove={embedded ? undefined : handleMouseMove}
            onMouseEnter={embedded ? undefined : handleMouseEnter}
            onMouseLeave={embedded ? undefined : handleMouseLeave}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setLightboxOpen(true)}
            aria-label={sq.gallery.zoomLabel}
          >
            <img
              src={activeImage}
              alt={product.name}
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain p-6 sm:p-8 select-none pointer-events-none"
              draggable={false}
              onError={handleImageError}
            />

            {lensVisible && (
              <div
                className="hidden lg:block absolute border-2 border-brand-400 bg-brand-400/20 pointer-events-none shadow-inner"
                style={{
                  width: LENS_SIZE,
                  height: LENS_SIZE,
                  left: lensPos.x,
                  top: lensPos.y,
                }}
              />
            )}

            <span className="absolute bottom-3 left-3 badge bg-slate-900/70 text-white text-xs backdrop-blur-sm lg:hidden">
              {sq.gallery.tapEnlarge}
            </span>
            <span className="absolute bottom-3 left-3 badge bg-slate-900/70 text-white text-xs backdrop-blur-sm hidden lg:inline">
              {sq.gallery.hoverZoom}
            </span>
          </div>

          {/* Zoom result — desktop (vetëm kur nuk është embedded) */}
          {!embedded && (
          <div
            className="hidden lg:block w-full lg:w-[min(100%,380px)] shrink-0 aspect-square max-h-[480px] rounded-xl border border-slate-200 bg-white overflow-hidden shadow-inner"
            style={{
              backgroundImage: lensVisible ? `url(${activeImage})` : 'none',
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${ZOOM_LEVEL * 100}%`,
              backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
            }}
          >
            {!lensVisible && (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                <span className="text-3xl mb-2">🔍</span>
                <p className="text-sm font-medium">{sq.gallery.zoomHint}</p>
                <p className="text-xs mt-1">{sq.gallery.zoomDetail}</p>
              </div>
            )}
          </div>
          )}
        </div>
      </div>

      {/* Lightbox — mobile / full view */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white text-3xl w-10 h-10 rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => setLightboxOpen(false)}
            aria-label={sq.gallery.close}
          >
            ×
          </button>
          <img
            src={activeImage}
            alt={product.name}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            onError={handleImageError}
          />
        </div>
      )}
    </div>
  );
}
