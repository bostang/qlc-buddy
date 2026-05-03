import React from 'react';
import { ArrowLeft, ExternalLink, Book } from 'lucide-react';

const CreditPage = ({ onBack }) => {
  return (
    <main className="w-full max-w-3xl px-6 animate-in">
      <button onClick={onBack} className="flex items-center gap-2 text-[#5E5E5A] hover:text-[#2D2D2A] mb-12 transition-colors">
        <ArrowLeft size={18} />
        <span className="text-sm font-bold uppercase tracking-widest">Kembali</span>
      </button>

      <section className="text-center">
        <div className="w-20 h-20 bg-[#E9C46A15] text-[#E9C46A] rounded-full flex items-center justify-center mx-auto mb-8">
          <Book size={32} />
        </div>
        
        <h1 className="text-4xl font-serif text-[#2D2D2A] mb-6">Atribusi & Apresiasi</h1>
        
        <p className="text-lg text-[#5E5E5A] leading-relaxed mb-12">
          Aplikasi refleksi ini disusun berdasarkan pertanyaan-pertanyaan transformatif dari buku:
          <br />
          <strong className="text-[#2D2D2A] block mt-2 text-2xl">"250 Questions That Will Change Your Life"</strong>
          <p className="text-[#E9C46A] font-medium mb-12">— Ade Aprilia</p>
        </p>

        <div className="bg-white border border-[#E9E5D9] p-8 rounded-[32px] shadow-sm mb-12">
          <p className="text-[#5E5E5A] mb-6 italic">
            "Pertanyaan yang tepat memiliki kekuatan untuk membuka pintu yang bahkan tidak kita ketahui keberadaannya."
          </p>
          
          <a 
            href="https://ebooks.gramedia.com/id/buku/250-questions-that-will-change-your-life?ref=f74a82a730e58501955d26ba4bcce209" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-nav btn-next inline-flex w-full sm:w-auto"
          >
            Beli Buku Original <ExternalLink size={16} className="ml-2" />
          </a>
        </div>

        <p className="text-sm text-[#5E5E5A] opacity-60">
          Dukung penulis dengan membeli karya asli mereka. <br />
          Refleksi digital ini dibuat hanya untuk penggunaan pribadi dan edukasi diri.
        </p>
      </section>
    </main>
  );
};

export default CreditPage;