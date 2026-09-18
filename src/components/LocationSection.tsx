import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, ShieldCheck, Copy, Check, Plane, Train, Mountain } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const LocationSection: React.FC = () => {
  const [isCopied, setIsCopied] = useState(false);

  const fullAddressString = `${BUSINESS_INFO.brand}, ${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.landmark}, ${BUSINESS_INFO.address.area}, ${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state} ${BUSINESS_INFO.address.pincode} (Tel: ${BUSINESS_INFO.phone})`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullAddressString);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2200);
  };

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#F7F4EC] relative" aria-label="Location and Directions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Title */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Location &amp; Coordinates
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#0A241A] leading-[1.15]">
            Find your way to <br />
            <span className="italic font-light">The Shasti&apos;s.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 leading-relaxed font-normal">
            Centrally situated on Thana Road right near Sadar Police Station in Police Bazar, Shillong.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Address, Hours, Contact, Directions CTA */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Address Card */}
            <div className="p-6 sm:p-7 rounded-xl bg-[#ECE7DA]/70 border border-[#123B2A]/15 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#123B2A] text-[#F7F4EC] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C89A3D]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-semibold text-[#4F5E56]">
                      Physical Address
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0A241A]">
                      The Shasti&apos;s Dormitory
                    </h3>
                    <p className="text-sm text-[#1C2923] mt-1 leading-relaxed">
                      {BUSINESS_INFO.address.street}, <br />
                      <span className="font-medium text-[#123B2A]">{BUSINESS_INFO.address.landmark}</span>, <br />
                      {BUSINESS_INFO.address.area}, <br />
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.pincode}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-white/80 hover:bg-white text-[#123B2A] border border-[#123B2A]/15 transition-all text-xs font-medium flex items-center gap-1 shadow-xs shrink-0"
                  title="Copy full address for taxi driver"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-[#0F6030]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="text-[10px] hidden sm:inline">{isCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Landmark Callout */}
              <div className="p-3 rounded bg-[#123B2A]/8 border border-[#123B2A]/10 flex items-center gap-2.5 text-xs text-[#123B2A] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#C89A3D] shrink-0" />
                <span>Prime location directly near Sadar Police Station</span>
              </div>
            </div>

            {/* Timings & Price Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-lg bg-[#ECE7DA]/50 border border-[#123B2A]/10">
                <div className="flex items-center gap-2 text-xs text-[#4F5E56] font-medium mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Check-in</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#0A241A]">
                  {BUSINESS_INFO.checkIn}
                </div>
                <div className="text-[10px] text-[#4F5E56] mt-0.5">Flexible 24/7 access</div>
              </div>

              <div className="p-4 sm:p-5 rounded-lg bg-[#ECE7DA]/50 border border-[#123B2A]/10">
                <div className="flex items-center gap-2 text-xs text-[#4F5E56] font-medium mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Check-out</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#0A241A]">
                  {BUSINESS_INFO.checkOut}
                </div>
                <div className="text-[10px] text-[#4F5E56] mt-0.5">Morning departure</div>
              </div>
            </div>

            {/* Price Card */}
            <div className="p-4 sm:p-5 rounded-lg bg-[#123B2A] text-[#F7F4EC] border border-[#123B2A] flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-[#F7F4EC]/75 font-semibold">
                  Standard Rate
                </div>
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#C89A3D]">
                  ₹{BUSINESS_INFO.pricePerNight} <span className="text-xs font-sans font-normal text-[#F7F4EC]/80">/ night</span>
                </div>
              </div>
              <div className="text-right text-[11px] text-[#F7F4EC]/80">
                Co-ed Dormitory <br />
                Single Bunk Bed
              </div>
            </div>

            {/* Phone & Directions Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold py-3.5 px-5 rounded bg-[#C89A3D] text-[#071912] hover:bg-[#E0B45C] transition-colors shadow-sm active:scale-[0.98]"
              >
                <Navigation className="w-4 h-4 text-[#071912]" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold py-3.5 px-5 rounded bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C89A3D]" />
                <span>Call Host</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Embed (Integrated Container) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden border border-[#123B2A]/20 shadow-lg bg-[#071912] h-[380px] sm:h-[460px] lg:h-[500px]">
              {/* Google Maps Iframe */}
              <iframe
                title="The Shasti's Dormitory Google Maps Location"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Floating Overlay Badge on Map */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs p-3.5 rounded-lg bg-[#071912]/90 backdrop-blur-md border border-[#F7F4EC]/15 text-[#F7F4EC] shadow-md pointer-events-none">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#C89A3D] animate-ping" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#C89A3D]">
                    Live Map Location
                  </span>
                </div>
                <div className="font-serif text-sm font-semibold mt-1">
                  The Shasti&apos;s Dormitory
                </div>
                <div className="text-[11px] text-[#F7F4EC]/75 leading-tight mt-0.5">
                  Thana Road, Police Bazar, Shillong
                </div>
              </div>

              {/* Map Action Button Overlay (Bottom Right) */}
              <div className="absolute bottom-4 right-4">
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-[#F7F4EC] text-[#123B2A] hover:bg-[#ECE7DA] transition-colors shadow-md border border-[#123B2A]/10"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[#123B2A]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mountain Arrival Corridors Grid */}
        <div className="mt-12 pt-8 border-t border-[#123B2A]/15">
          <div className="text-xs uppercase tracking-widest font-bold text-[#123B2A] mb-4 text-center">
            Mountain Transit Corridors to The Shasti&apos;s
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-[#ECE7DA]/60 border border-[#123B2A]/10">
              <Plane className="w-4 h-4 text-[#C89A3D] mx-auto mb-1.5" />
              <div className="text-xs font-bold text-[#0A241A]">Shillong Airport (Umroi)</div>
              <div className="text-[11px] font-mono text-[#C89A3D] font-semibold mt-0.5">~45 Mins</div>
              <div className="text-[10px] text-[#4F5E56] mt-0.5">Direct airport taxis to PB</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#ECE7DA]/60 border border-[#123B2A]/10">
              <Train className="w-4 h-4 text-[#C89A3D] mx-auto mb-1.5" />
              <div className="text-xs font-bold text-[#0A241A]">Guwahati Railway Station</div>
              <div className="text-[11px] font-mono text-[#C89A3D] font-semibold mt-0.5">~2.5 – 3.5 Hours</div>
              <div className="text-[10px] text-[#4F5E56] mt-0.5">Paltan Bazar shared sumos</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#ECE7DA]/60 border border-[#123B2A]/10">
              <Plane className="w-4 h-4 text-[#C89A3D] mx-auto mb-1.5" />
              <div className="text-xs font-bold text-[#0A241A]">Guwahati Airport (GAU)</div>
              <div className="text-[11px] font-mono text-[#C89A3D] font-semibold mt-0.5">~3 – 3.5 Hours</div>
              <div className="text-[10px] text-[#4F5E56] mt-0.5">Direct wingers &amp; shared cabs</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#ECE7DA]/60 border border-[#123B2A]/10">
              <Mountain className="w-4 h-4 text-[#C89A3D] mx-auto mb-1.5" />
              <div className="text-xs font-bold text-[#0A241A]">Cherrapunji (Sohra)</div>
              <div className="text-[11px] font-mono text-[#C89A3D] font-semibold mt-0.5">~1.5 – 2 Hours</div>
              <div className="text-[10px] text-[#4F5E56] mt-0.5">Morning sumos depart steps away</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
