import React from 'react';
import { ArrowLeft } from 'lucide-react';

const IntroductionPage = ({ onBack, onGoToCredit }) => {
  return (
    <main className="w-full max-w-3xl px-6 py-20 flex flex-col items-start animate-in fade-in duration-700">
      <button onClick={onBack} className="flex items-center gap-2 text-[#5E5E5A] hover:text-[#2D2D2A] mb-12 transition-colors">
              <ArrowLeft size={18} />
              <span className="text-sm font-bold uppercase tracking-widest">Kembali</span>
            </button>
      <article className="prose prose-stone lg:prose-xl">
        <h1 className="text-5xl font-serif text-[#2D2D2A] mb-4">
          250 Questions that Will Change your Life
        </h1>

        <section className="mb-12">
          <h2 className="text-2xl font-serif text-[#2D2D2A] mb-4">Inti Refleksi Diri dan Kekuatan Pertanyaan</h2>
          <p className="text-lg leading-relaxed text-[#5E5E5A]">
            Kekuatan utama untuk mengubah hidup terletak pada keberanian mengajukan <strong>pertanyaan yang tepat</strong> kepada diri sendiri. Pertanyaan introspektif berfungsi sebagai penyelidikan mendalam yang mampu membangkitkan potensi manusia, membangun pondasi kebahagiaan, serta membantu kita mengenali jati diri dan cita-cita yang sesungguhnya.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-serif text-[#2D2D2A] mb-4">Kejujuran Radikal sebagai Kunci Pertumbuhan</h2>
          <p className="text-lg leading-relaxed text-[#5E5E5A]">
            Pertumbuhan individu hanya bisa terjadi jika didasari oleh <strong>kejujuran total terhadap diri sendiri</strong>. Kita harus berani menantang keyakinan yang selama ini diadopsi secara tidak sadar dari lingkungan sekitar dan melangkah keluar dari zona nyaman.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-serif text-[#2D2D2A] mb-4">Praktik Harian untuk Kesadaran Hati</h2>
          <p className="text-lg leading-relaxed text-[#5E5E5A]">
            Sediakan waktu <strong>5-10 menit setiap malam</strong> untuk merenungkan apa yang telah dilakukan dengan baik dan apa yang bisa diperbaiki tanpa perlu menghakimi diri sendiri secara berlebihan. Fokuslah pada momen saat ini.
          </p>
        </section>
      </article>
      <div className="mt-12 flex flex-row items-center justify-center gap-6">
        <button
          onClick={onGoToCredit}
          className="btn-nav"
        >
          Atribusi Penulis
        </button>
      </div>
    </main>
  );
};

export default IntroductionPage;