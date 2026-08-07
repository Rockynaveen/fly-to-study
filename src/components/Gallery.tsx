import { useState } from 'react';
import { X } from 'lucide-react';
import { Section } from './Section';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Curated overseas education & study abroad campus image URLs
  const images = {
    leftWing: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&h=800&fit=crop',
    col2Top: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&h=500&fit=crop',
    col2Bottom: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&h=500&fit=crop',
    centerTall: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&h=1000&fit=crop',
    col4Top: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=700&h=500&fit=crop',
    col4Bottom: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&h=500&fit=crop',
    rightWing: 'https://images.unsplash.com/photo-1562774053-701939374585?w=700&h=800&fit=crop',
  };

  const fallbackImg = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&h=500&fit=crop';

  return (
    <Section id="gallery" className="pt-2 pb-10 bg-white relative overflow-hidden">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#5825da] tracking-tight">
            Recent Gallery
          </h2>
        </div>

        {/* EXACT STAGGERED HORIZONTAL WAVE COLLAGE LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">
          
          {/* 1. Left Wing Card */}
          <div 
            onClick={() => setSelectedImage(images.leftWing)}
            className="w-full h-full min-h-[300px] lg:min-h-[420px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
          >
            <img 
              src={images.leftWing} 
              alt="Gallery moment 1" 
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 2. Column 2 (Top & Bottom Stack) */}
          <div className="w-full flex flex-col gap-4 lg:gap-5 justify-between">
            <div 
              onClick={() => setSelectedImage(images.col2Top)}
              className="h-48 lg:h-[200px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
            >
              <img 
                src={images.col2Top} 
                alt="Gallery moment 2" 
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
                className="w-full h-full object-cover"
              />
            </div>
            <div 
              onClick={() => setSelectedImage(images.col2Bottom)}
              className="h-48 lg:h-[200px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
            >
              <img 
                src={images.col2Bottom} 
                alt="Gallery moment 3" 
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3. Center Tall Anchor Card */}
          <div 
            onClick={() => setSelectedImage(images.centerTall)}
            className="w-full h-full min-h-[300px] lg:min-h-[420px] rounded-[36px] sm:rounded-[42px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
          >
            <img 
              src={images.centerTall} 
              alt="Gallery moment 4" 
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 4. Column 4 (Top & Bottom Stack) */}
          <div className="w-full flex flex-col gap-4 lg:gap-5 justify-between">
            <div 
              onClick={() => setSelectedImage(images.col4Top)}
              className="h-48 lg:h-[200px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
            >
              <img 
                src={images.col4Top} 
                alt="Gallery moment 5" 
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
                className="w-full h-full object-cover"
              />
            </div>
            <div 
              onClick={() => setSelectedImage(images.col4Bottom)}
              className="h-48 lg:h-[200px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
            >
              <img 
                src={images.col4Bottom} 
                alt="Gallery moment 6" 
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 5. Right Wing Card */}
          <div 
            onClick={() => setSelectedImage(images.rightWing)}
            className="w-full h-full min-h-[300px] lg:min-h-[420px] rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100"
          >
            <img 
              src={images.rightWing} 
              alt="Gallery moment 7" 
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackImg; }}
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* CLEAN LIGHTBOX MODAL */}
        {selectedImage && (
          <div 
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
          >
            <div className="relative max-w-4xl w-full max-h-[85vh] flex items-center justify-center">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-purple-300 transition-colors p-2 cursor-pointer"
              >
                <X className="w-7 h-7" />
              </button>

              <img
                src={selectedImage}
                alt="Enlarged gallery preview"
                className="max-w-full max-h-[85vh] object-contain rounded-[32px] shadow-2xl border border-white/20"
              />
            </div>
          </div>
        )}

      </div>
    </Section>
  );
}
