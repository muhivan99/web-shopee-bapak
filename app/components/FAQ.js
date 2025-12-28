"use client";
import { useState } from "react";

export default function FAQ() {
  const faqs = [
    { q: "Berapa lama proses pengerjaannya?", a: "Estimasi 1-3 hari kerja tergantung antrian dan tingkat kesulitan. Tersedia paket kilat 24 jam." },
    { q: "Apakah ada revisi?", a: "Ya! Kami memberikan GRATIS 3x revisi minor. Revisi mayor (ganti konsep total) dikenakan biaya tambahan." },
    { q: "File apa yang saya dapatkan?", a: "Anda akan mendapatkan file Resolusi Tinggi (JPG/PNG) siap pakai. Untuk file mentahan (PSD/AI) ada biaya tambahan atau sesuai paket." },
    { q: "Bagaimana cara ordernya?", a: "Klik tombol 'Order Sekarang', Anda akan diarahkan ke Shopee kami. Checkout di sana agar transaksi aman." },
  ];

  const [open, setOpen] = useState(null);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((f, i) => (
        <div key={i} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open === i ? 'border-[#EE4D2D] bg-white shadow-lg' : 'border-gray-200 bg-white'}`}>
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center p-5 text-left font-bold text-gray-800 hover:text-[#EE4D2D] transition">
            {f.q}
            <span className={`text-2xl transition-transform ${open === i ? 'rotate-45 text-[#EE4D2D]' : 'text-gray-400'}`}>+</span>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 mt-2">{f.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}