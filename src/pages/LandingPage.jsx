import React from 'react';
import { Sparkles, BookOpen, ArrowRight } from 'lucide-react';

const LandingPage = ({ onStart, onReadIntro }) => {
  return (
    <main style={{ paddingTop: '60px' }} className="w-full max-w-5xl px-6 flex flex-col items-center">
      {/* Hero Section */}
      <div className="text-center mb-12 mt-8">
        <h1 className="text-5xl md:text-6xl font-serif text-[#2D2D2A] mb-4">
          Navigating your 20s.
        </h1>
        <p className="text-lg text-[#5E5E5A] max-w-2xl mx-auto leading-relaxed">
          Aplikasi ini dirancang khusus bagi mereka yang berada di fase <strong>Quarter-Life</strong> (usia 20 - 30)
          untuk berhenti sejenak dan mengenal diri melalui 250 pertanyaan transformatif.
        </p>
      </div>

      {/* Grid Layout - Menggunakan Style Inline untuk kepastian */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        width: '100%',
        maxWidth: '900px',
        marginBottom: '60px'
      }}>
        {/* Card 1: Pengantar */}
        <button onClick={onReadIntro} className="landing-card group">
          <div className="card-icon"><BookOpen size={24} /></div>
          <h3 className="text-white">Baca Pengantar</h3>
          <p className="text-gray-400">Pahami mengapa kekuatan pertanyaan dan kejujuran radikal adalah kunci pertumbuhan.</p>
          <div className="card-link text-white">
            Read Introduction <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </div>
        </button>

        {/* Card 2: Mulai */}
        <button onClick={onStart} className="landing-card group">
          <div className="card-icon"><Sparkles size={24} /></div>
          <h3>Mulai Refleksi</h3>
          <p>Langsung masuk ke rangkaian pertanyaan untuk menyelami pikiranmu saat ini.</p>
          <div className="card-link">
            Start Journey <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </div>
        </button>

      </div>

      {/* Scheme Image - Berikan styling container yang lebih rapi */}
      <div className="w-full max-w-4xl border-t border-[#E9E5D9] pt-16 pb-20 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[1px] w-12 bg-[#E9C46A]"></div>
          <span className="text-[#E9C46A] font-bold uppercase tracking-[0.3em] text-[11px]">
            Interaction Scheme
          </span>
          <div className="h-[1px] w-12 bg-[#E9C46A]"></div>
        </div>

        <div className="scheme-card">
          <img
            src="/app-interaction-scheme.png"
            alt="Scheme"
            className="scheme-img"
          />
        </div>
      </div>
    </main>
  );
};

export default LandingPage;