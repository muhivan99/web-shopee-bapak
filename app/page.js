import fs from 'fs';
import path from 'path';
import PortfolioGallery from './components/PortfolioGallery';
import FAQ from './components/FAQ';

// --- SERVER SIDE LOGIC ---
function getImages() {
  const dirPath = path.join(process.cwd(), 'public/img');
  try {
    const files = fs.readdirSync(dirPath);
    return files
      .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
      .map(file => {
        const cleanName = file.replace(/\.[^/.]+$/, "");
        const parts = cleanName.split('_');
        if (parts.length >= 3) {
          return {
            category: parts[0],
            title: parts[1].replace(/-/g, ' '),
            desc: parts[2].replace(/-/g, ' '),
            src: `/img/${file}`
          };
        }
        return null;
      })
      .filter(item => item !== null);
  } catch (err) { return []; }
}

export default function Home() {
  const portfolioData = getImages();

  return (
    <main className="min-h-screen relative overflow-hidden bg-white">
      
      {/* NAVBAR */}
      <nav className="glass-nav fixed w-full z-50 py-4 transition-all duration-300">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-extrabold text-[#111827] tracking-tight">
            Rizki <span className="text-[#EE4D2D]">Tirta Shop</span>.
          </a>
          <div className="hidden md:flex gap-8 font-medium text-gray-600">
             <a href="#home" className="hover:text-[#EE4D2D] transition">Beranda</a>
             <a href="#pricing" className="hover:text-[#EE4D2D] transition">Harga</a>
             <a href="#portfolio" className="hover:text-[#EE4D2D] transition">Portofolio</a>
             <a href="#faq" className="hover:text-[#EE4D2D] transition">FAQ</a>
          </div>
          <a href="https://shopee.co.id/rizki_tirta_design?entryPoint=ShopBySearch&searchKeyword=rizki_tirta_design" target="_blank" className="bg-[#EE4D2D] text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-600 hover:shadow-lg hover:shadow-orange-500/40 transition transform hover:-translate-y-0.5">
            Order Sekarang
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="bg-grid-pattern pt-44 pb-32 px-6 text-center relative">
         <div className="hero-glow"></div>

         <div className="container mx-auto max-w-5xl relative z-10">
            <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white border border-orange-200 text-[#EE4D2D] text-sm font-bold mb-8 shadow-sm animate-pulse">
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#EE4D2D]"></span>
               </span>
               Open Order & Fast Response
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight text-[#111827] tracking-tight">
              Ubah Ide Anda Menjadi <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EE4D2D] to-orange-500">Visual yang Menjual</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Jasa desain grafis profesional untuk UMKM & Korporat. 
              Hasil premium, revisi fleksibel, dan transaksi 100% aman via Shopee.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-4">
               <a href="#pricing" className="bg-[#111827] text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-xl hover:shadow-2xl hover:-translate-y-1">
                 Lihat Pricelist
               </a>
               <a href="#portfolio" className="bg-white text-[#111827] border border-gray-200 px-8 py-4 rounded-full font-bold hover:border-[#EE4D2D] hover:text-[#EE4D2D] transition shadow-sm hover:shadow-md hover:-translate-y-1">
                 Lihat Portofolio
               </a>
            </div>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-dashed border-gray-300 pt-10">
                <div><h4 className="text-3xl font-bold text-[#111827]">500+</h4><p className="text-gray-500 text-sm">Project Selesai</p></div>
                <div><h4 className="text-3xl font-bold text-[#111827]">4.9/5</h4><p className="text-gray-500 text-sm">Rating Shopee</p></div>
                <div><h4 className="text-3xl font-bold text-[#111827]">1-3 Hari</h4><p className="text-gray-500 text-sm">Estimasi Waktu</p></div>
                <div><h4 className="text-3xl font-bold text-[#111827]">100%</h4><p className="text-gray-500 text-sm">Garansi Revisi</p></div>
            </div>
         </div>
      </section>

      {/* PRICING SECTION (NEW MODERN TEXT ONLY) */}
      <section id="pricing" className="py-24 relative bg-white">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">Daftar Harga</h2>
              <p className="text-gray-500">Investasi terbaik untuk brand Anda.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: 'Buku Perorangan', p: '30rb', u: '/hal' },
                { t: 'Company Profile', p: '50rb', u: '/hal' },
                { t: 'Cover Buku', p: '75rb', u: '/design' },
                { t: 'Layout Majalah', p: '40rb', u: '/hal' },
                { t: 'Konten Sosmed', p: '50rb', u: '/design' },
                { t: 'Label Produk', p: '150rb', u: '/design' },
                { t: 'Packaging', p: '250rb', u: '/design', best: true },
                { t: 'Backdrop/Banner', p: '50rb', u: '/design' },
                { t: 'Brosur/Flyer', p: '70rb', u: '/design' },
              ].map((item, idx) => (
                <div 
                    key={idx} 
                    className={`glass-card group flex flex-col justify-between min-h-[180px] hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 relative overflow-hidden ${item.best ? 'border-[#EE4D2D] bg-orange-50/30' : ''}`}
                >
                   {/* Badge Best Seller (Text Only) */}
                   {item.best && (
                       <div className="absolute top-0 right-0 bg-[#EE4D2D] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                           BEST SELLER
                       </div>
                   )}

                   {/* Title */}
                   <div className="mb-4">
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-[#EE4D2D] transition-colors">
                            {item.t}
                        </h3>
                        <div className="w-10 h-1 bg-gray-200 mt-3 rounded-full group-hover:bg-[#EE4D2D] transition-colors duration-500"></div>
                   </div>

                   {/* Price (Big Typography) */}
                   <div className="mt-auto">
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Mulai dari</p>
                      <p className="text-5xl font-extrabold text-[#111827] tracking-tight group-hover:text-[#EE4D2D] transition-colors">
                          <span className="text-2xl align-top mr-1">Rp</span>{item.p}
                          <span className="text-sm text-gray-400 font-normal ml-1 tracking-normal">{item.u}</span>
                      </p>
                   </div>
                </div>
              ))}
              
              {/* SULTAN ITEM (TEXT ONLY VERSION) */}
              <div className="md:col-span-2 lg:col-span-3 bg-[#111827] text-white p-10 rounded-3xl flex flex-col md:flex-row justify-between items-center shadow-2xl relative overflow-hidden group border border-gray-800 hover:border-[#EE4D2D] transition-colors">
                 {/* Dekorasi Background Halus */}
                 <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#EE4D2D] opacity-10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:opacity-20 transition-opacity duration-700"></div>
                 
                 <div className="text-center md:text-left z-10">
                    <span className="inline-block px-3 py-1 border border-orange-500/50 rounded-full text-[#EE4D2D] text-xs font-bold uppercase tracking-widest mb-3">Premium Service</span>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                       Paket Atribut Event
                    </h3>
                    <p className="text-gray-400 mt-2 text-lg max-w-lg">Solusi All-in-One Untuk Keperluan Event: Banner, ID Card, Merchandise, Undangan, dll.</p>
                 </div>
                 
                 <div className="text-center md:text-right mt-8 md:mt-0 z-10">
                    <p className="text-sm text-gray-400 mb-1">Full Package</p>
                    <div className="text-5xl font-extrabold text-[#EE4D2D] tracking-tight">
                        <span className="text-2xl align-top mr-1">Rp</span>15<span className="text-2xl">jt</span>
                    </div>
                    <a href="https://shopee.co.id/rizki_tirta_design?entryPoint=ShopBySearch&searchKeyword=rizki_tirta_design" className="inline-block mt-4 text-sm font-semibold border-b border-[#EE4D2D] pb-1 hover:text-[#EE4D2D] transition">Konsultasi Gratis &rarr;</a>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-24 relative bg-gray-50">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">Karya Terbaru</h2>
               <p className="text-gray-500">Hasil nyata, bukan sekadar mockup.</p>
            </div>
            <PortfolioGallery initialData={portfolioData} />
         </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-white relative">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">Pertanyaan Umum</h2>
               <p className="text-gray-500">Yang sering ditanyakan customer.</p>
            </div>
            <FAQ />
         </div>
      </section>
      
      {/* FOOTER */}
      <footer className="bg-[#111827] text-white pt-20 pb-10 border-t border-gray-800 relative z-10">
         <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
               <div className="md:col-span-2">
                 <h3 className="text-3xl font-bold mb-6">Rizki <span className="text-[#EE4D2D]">Tirta Shop</span>.</h3>
                 <p className="text-gray-400 leading-relaxed max-w-sm mx-auto md:mx-0">
                   Partner desain kreatif terpercaya untuk meningkatkan branding bisnis Anda ke level selanjutnya.
                 </p>
               </div>
               <div>
                  <h4 className="font-bold mb-6 text-xl">Navigasi</h4>
                  <ul className="space-y-4 text-gray-400">
                     <li><a href="#home" className="hover:text-[#EE4D2D] transition">Beranda</a></li>
                     <li><a href="#pricing" className="hover:text-[#EE4D2D] transition">Harga</a></li>
                     <li><a href="#portfolio" className="hover:text-[#EE4D2D] transition">Portofolio</a></li>
                     <li><a href="#faq" className="hover:text-[#EE4D2D] transition">FAQ</a></li>
                  </ul>
               </div>
               <div>
                  <h4 className="font-bold mb-6 text-xl">Kontak</h4>
                  <p className="text-gray-400 mb-6">Siap berdiskusi untuk project Anda.</p>
                  <a href="https://shopee.co.id/rizki_tirta_design?entryPoint=ShopBySearch&searchKeyword=rizki_tirta_design" target="_blank" className="inline-block bg-white text-[#111827] px-6 py-3 rounded-lg font-bold hover:bg-[#EE4D2D] hover:text-white transition">
                     Chat via Shopee
                  </a>
               </div>
            </div>
            <div className="text-center pt-8 border-t border-gray-800 text-gray-600 text-sm">
               &copy; {new Date().getFullYear()} Rizki Tirta Shop. All rights reserved.
            </div>
         </div>
      </footer>

      {/* FLOATING ACTION BUTTON */}
      <a 
        href="https://shopee.co.id/rizki_tirta_design?entryPoint=ShopBySearch&searchKeyword=rizki_tirta_design" 
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-[#EE4D2D] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center gap-2 group"
      >
        <span className="text-2xl">🛍️</span>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold">
          Order Sekarang
        </span>
      </a>

    </main>
  );
}