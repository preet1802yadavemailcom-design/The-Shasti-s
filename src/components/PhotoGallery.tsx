import React, { useState } from 'react';
import type { GalleryPhoto } from '../types';
import { X, ZoomIn } from 'lucide-react';
import { useDorm } from '../context/useDorm';

export const PhotoGallery: React.FC = () => {
  const { state } = useDorm();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Bunks & Privacy', 'Shillong Experience', 'Comforts'];

  const filteredPhotos = activeCategory === 'All'
    ? state.photos
    : state.photos.filter(p => p.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#ECE7DA]/50 border-t border-[#123B2A]/10 relative" aria-label="Visual Gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
                Visual Story &amp; Atmosphere
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#0A241A]">
              Life at The Shasti&apos;s &amp; Shillong
            </h2>
            <p className="text-sm sm:text-base text-[#4F5E56] mt-2 max-w-xl">
              An authentic look into our quiet bunks with personal curtains, essential amenities, and the misty hills of Meghalaya.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0" role="tablist" aria-label="Gallery filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 focus:outline-none ${
                  activeCategory === cat
                    ? 'bg-[#123B2A] text-[#F7F4EC] shadow-sm'
                    : 'bg-[#F7F4EC] text-[#1C2923] hover:bg-[#123B2A]/10 border border-[#123B2A]/10'
                }`}
                role="tab"
                aria-selected={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={`group relative rounded-lg overflow-hidden cursor-pointer bg-[#0A241A] border border-[#123B2A]/15 shadow-sm hover:shadow-md transition-shadow duration-300 ${photo.spanClass}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPhoto(photo);
                }
              }}
              aria-label={`View ${photo.title}`}
            >
              <div className="w-full h-full min-h-[260px] sm:min-h-[320px] relative overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Subtle Editorial Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071912]/80 via-[#071912]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Tag Pill Top-Left */}
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 rounded bg-[#071912]/60 backdrop-blur-md text-[#F7F4EC] border border-white/10">
                    {photo.tag}
                  </span>
                </div>

                {/* Eye Hover Cue Top-Right */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="p-2 rounded-full bg-[#F7F4EC]/90 text-[#123B2A] flex items-center justify-center shadow">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                {/* Caption & Title Bottom */}
                <div className="absolute bottom-0 inset-x-0 p-5 text-[#F7F4EC]">
                  <h3 className="font-serif text-lg sm:text-xl font-medium tracking-tight mb-1 text-[#F7F4EC]">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#F7F4EC]/80 line-clamp-2 leading-relaxed font-light">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Authenticity */}
        <div className="mt-8 text-center text-xs text-[#4F5E56] font-light">
          Photographic presentation reflects authentic dormitory ambiance and verified amenities at The Shasti&apos;s.
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071912]/90 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0A241A] rounded-xl overflow-hidden border border-[#F7F4EC]/15 shadow-2xl text-[#F7F4EC]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              type="button"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#071912]/70 text-[#F7F4EC] hover:bg-[#F7F4EC] hover:text-[#071912] transition-colors focus:outline-none"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
            </div>

            {/* Modal Details */}
            <div className="p-6 bg-[#0A241A]">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded bg-[#C89A3D]/20 text-[#C89A3D] border border-[#C89A3D]/30">
                  {selectedPhoto.category}
                </span>
                <span className="text-xs text-[#F7F4EC]/60">&bull; Police Bazar, Shillong</span>
              </div>
              <h3 className="font-serif text-2xl font-medium tracking-tight mb-2">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-[#F7F4EC]/80 leading-relaxed font-light">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
