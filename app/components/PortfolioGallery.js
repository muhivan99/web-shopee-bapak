"use client";

import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function PortfolioGallery({ initialData }) {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => { AOS.init({ once: true }); }, []);

  // Logic Filter
  const filteredItems = filter === 'all' 
    ? initialData 
    : initialData.filter(item => item.category === filter);

  return (
    <div>
      {/* TOMBOL FILTER */}
      <div className="flex flex-wrap justify-center gap-3 mb-12" data-aos="fade-up">
        {['all', 'book', 'packaging', 'sosmed', 'branding'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border
              ${filter === cat 
                ? 'bg-[#EE4D2D] text-white border-[#EE4D2D] shadow-lg shadow-orange-500/30 scale-105' 
                : 'bg-white/50 text-gray-500 border-gray-200 hover:border-[#EE4D2D] hover:text-[#EE4D2D]'
              }`}
          >
            {cat === 'all' ? 'Semua Karya' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* GRID GAMBAR */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div 
              key={index} 
              className="portfolio-card relative h-[320px] rounded-2xl overflow-hidden cursor-zoom-in shadow-md group bg-gray-100"
              onClick={() => setSelectedImage(item)} 
              data-aos="fade-up"
              data-aos-delay={index * 50} 
            >
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
                loading="lazy"
              />
              <div className="portfolio-overlay absolute inset-0 flex flex-col justify-end p-6">
                <span className="inline-block bg-[#EE4D2D] text-white text-[10px] px-2 py-1 rounded w-fit font-bold uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h3 className="text-white text-xl font-bold leading-tight">{item.title}</h3>
                <p className="text-gray-300 text-sm mt-1 line-clamp-1">{item.desc}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="inline-block p-4 rounded-full bg-gray-100 text-gray-400 mb-4 text-4xl">📂</div>
            <p className="text-gray-500">Belum ada karya di kategori ini.</p>
          </div>
        )}
      </div>

      {/* LIGHTBOX (POP-UP ZOOM PREMIUM - FIX LAYOUT) */}
      {selectedImage && (
        <div 
          // Z-index 50000 agar PASTI di atas Navbar
          className="fixed inset-0 z-[50000] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)} // Klik background hitam = tutup
        >
          {/* TOMBOL CLOSE (FIXED DI POJOK KANAN ATAS LAYAR) */}
          <button 
            onClick={() => setSelectedImage(null)}
            className="fixed top-6 right-6 text-white/50 hover:text-[#EE4D2D] transition duration-300 z-[50001] p-2"
          >
            {/* Icon X Besar SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          {/* CONTAINER CONTENT */}
          <div 
            className="relative w-full max-w-5xl flex flex-col items-center animate-zoom"
            onClick={(e) => e.stopPropagation()} // Klik area gambar TIDAK menutup popup
          >
            {/* GAMBAR */}
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                // Batasi tinggi gambar max 60% layar agar teks di bawahnya muat
                className="w-auto h-auto max-h-[60vh] max-w-full object-contain mx-auto"
                />
            </div>
            
            {/* TEXT DESKRIPSI (DI BAWAH GAMBAR) */}
            <div className="text-center mt-6 text-white max-w-2xl px-4">
              <h3 className="text-2xl font-bold md:text-3xl">{selectedImage.title}</h3>
              <p className="text-gray-300 mt-2 text-lg">{selectedImage.desc}</p>
              <div className="mt-4">
                 <span className="px-4 py-1.5 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-[#EE4D2D] bg-white/5">
                    {selectedImage.category}
                 </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}