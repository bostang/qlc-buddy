import React, { useState, useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardList, Sparkles, X, Trash2, AlertTriangle,
  Download, FileJson, FileText, FileDown, Upload
} from 'lucide-react';

const FloatingControls = ({
  answers,
  total,
  questions,
  onSelectQuestion,
  currentIndex,
  onClearAll,
  aiContext,    // Ini adalah data untuk index saat ini
  allAiContexts, // Ini adalah koleksi seluruh data AI (props baru)
  onLoadAnswers,
  onGetAiHelp,
  isClueLoading,
  isReflectionLoading
}) => {
  const [showNav, setShowNav] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const fileInputRef = useRef(null);

  const exportToPdf = () => {
    const element = document.createElement('div');
    element.style.padding = '40px';
    element.style.fontFamily = 'serif';

    const content = questions.map((q, idx) => `
      <div style="margin-bottom: 30px; border-bottom: 1px solid #EEE; padding-bottom: 20px;">
        <h3 style="color: #4A4E69;">${idx + 1}. ${q}</h3>
        <p><strong>Jawaban:</strong><br/>${answers[idx] || "(Belum dijawab)"}</p>
        <p style="font-style: italic; color: #666;">
          <strong>Refleksi AI:</strong><br/>${allAiContexts[idx]?.reflection || "-"}
        </p>
      </div>
    `).join('');

    element.innerHTML = `<h1 style="text-align: center; color: #2D2D2A;">QLC Buddy Reflection Report</h1>${content}`;

    const opt = {
      margin: 10,
      filename: `QLC-Reflection-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Keamanan: Cek tipe file (beberapa browser menggunakan empty string untuk JSON)
    if (file.type !== "application/json" && !file.name.endsWith('.json')) {
      alert("Hanya file JSON yang diperbolehkan.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        const importedAnswers = {};
        const importedAiContexts = {};

        // Pastikan json adalah array (sesuai format exportData)
        if (!Array.isArray(json)) throw new Error("Format data tidak valid");

        json.forEach((item, index) => {
          const rawJawaban = item.jawaban ? String(item.jawaban).trim() : "";
          if (rawJawaban && rawJawaban !== "(Belum dijawab)") {
            importedAnswers[index] = rawJawaban;
          }

          const rawAi = item.komentar_ai ? String(item.komentar_ai).trim() : "";
          if (rawAi && rawAi !== "") {
            importedAiContexts[index] = { reflection: rawAi, clue: "" };
          }
        });

        // 1. Kirim data ke parent
        onLoadAnswers(importedAnswers, importedAiContexts);
        
        // 2. Tutup menu popup agar user tahu proses selesai
        setShowSave(false);
        
        // 3. Reset input file agar bisa pilih file yang sama lagi nantinya
        e.target.value = ""; 
        
        alert("Progres berhasil dimuat!");
      } catch (err) { 
        console.error(err);
        alert("Gagal membaca file: Format JSON tidak sesuai."); 
      }
    };
    reader.readAsText(file); // Pastikan baris ini ada!
  };

  const handleClearRequest = () => {
    onClearAll();
    setShowConfirm(false);
    setShowNav(false);
  };

  const exportData = (format) => {
    const data = questions.map((q, idx) => ({
      pertanyaan: q,
      // Gunakan string kosong jika tidak ada jawaban agar tidak mengotori file data
      jawaban: answers[idx] || "",
      komentar_ai: allAiContexts[idx]?.reflection || ""
    }));

    let blob;
    let filename = `QLC-Reflection-${new Date().toISOString().split('T')[0]}`;

    if (format === 'json') {
      blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      filename += '.json';
    } else {
      // Di Markdown, kita bisa beri placeholder visual yang lebih rapi
      const md = data.map(item =>
        `### ${item.pertanyaan}\n\n**Jawaban:**\n${item.jawaban || "_Belum ada jawaban_"}\n\n**Analisis Reflector AI:**\n${item.komentar_ai || "_Belum ada analisis_"}\n\n---`
      ).join('\n\n');

      blob = new Blob([md], { type: 'text/markdown' });
      filename += '.md';
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();

    // Membersihkan URL object untuk optimasi memori
    URL.revokeObjectURL(url);
    setShowSave(false);
  };

  // Helper untuk gaya tombol bulat agar tidak terkena reset 'all: unset' secara negatif
  const circleBtnStyle = (active, color) => ({
    all: 'unset',
    cursor: 'pointer',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: active ? color : 'white',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    border: '1px solid #E9E5D9',
    color: active ? 'white' : color,
    transition: 'all 0.3s'
  });

  return (
    <div className="floating-container">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".json"
        style={{ display: 'none' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button onClick={() => { setShowAI(!showAI); setShowNav(false); setShowConfirm(false); }} style={circleBtnStyle(showAI, '#E9C46A')}>
          <Sparkles size={22} />
        </button>

        {/* TOMBOL AI  */}
        <button onClick={() => { setShowNav(!showNav); setShowAI(false); setShowConfirm(false); }} style={circleBtnStyle(showNav, '#4A4E69')}>
          {showNav ? <X size={22} /> : <ClipboardList size={22} />}
        </button>

        {/* TOMBOL SAVE  */}
        <button onClick={() => { setShowSave(!showSave); setShowNav(false); setShowAI(false); }} style={circleBtnStyle(showSave, '#2D2D2A')}>
          <Download size={22} />
        </button>
      </div>

      {/* Pop-up Pilihan Save */}
      <AnimatePresence>
        {showSave && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="floating-window"
            style={{
              width: '300px', // Sedikit diperlebar
              padding: '24px',
              right: '70px',
              boxSizing: 'border-box' // Penting agar padding tidak menambah lebar total
            }}
          >
            <h4 style={{ margin: '0 0 16px 0', fontSize: '10px', letterSpacing: '0.2em', color: '#9A8C98', fontWeight: 'bold', textTransform: 'uppercase' }}>
              Data & Progres
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Gunakan style objek untuk tombol agar lebih terkontrol */}
              {[
                { icon: <FileText size={16} />, label: 'Simpan Markdown', act: () => exportData('md') },
                { icon: <FileJson size={16} />, label: 'Simpan JSON', act: () => exportData('json') },
                { icon: <FileDown size={16} />, label: 'Ekspor PDF', act: exportToPdf },
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={btn.act}
                  className="btn-nav"
                  style={{
                    width: '100%',
                    padding: '12px 5px',
                    borderRadius: '12px',
                    justifyContent: 'flex-start',
                    gap: '12px',
                    fontSize: '11px',
                    border: '1px solid #F0EFEB'
                  }}
                >
                  {btn.icon} <span>{btn.label}</span>
                </button>
              ))}

              <div style={{ height: '1px', background: '#F0EFEB', margin: '8px 0' }} />

              <button
                onClick={() => fileInputRef.current.click()}
                className="btn-nav"
                style={{
                  width: '100%',
                  padding: '12px 5px',
                  borderRadius: '12px',
                  justifyContent: 'flex-start',
                  gap: '12px',
                  fontSize: '11px',
                  color: '#4A4E69',
                  backgroundColor: '#F8F9FA'
                }}
              >
                <Upload size={16} /> <span>Muat File JSON</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNav && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="floating-window">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h4 style={{ margin: 0, fontSize: '10px', letterSpacing: '0.2em', color: '#9A8C98', fontWeight: 'bold', textTransform: 'uppercase' }}>Progress</h4>
              <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#4A4E69' }}>{Object.keys(answers).length} / {total}</span>
            </div>

            <div className="questions-grid custom-scrollbar">
              {Array.from({ length: total }).map((_, idx) => {
                const isFilled = answers[idx] && answers[idx].trim() !== "";
                const isActive = currentIndex === idx;
                return (
                  <button key={idx} onClick={() => onSelectQuestion(idx)}
                    style={{
                      all: 'unset', cursor: 'pointer', aspectRatio: '1/1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold',
                      backgroundColor: isActive ? '#4A4E69' : (isFilled ? '#D1FAE5' : '#FDFCFB'),
                      color: isActive ? 'white' : (isFilled ? '#065F46' : '#9A8C98'),
                      border: isActive ? '1px solid #4A4E69' : (isFilled ? '1px solid #A7F3D0' : '1px solid #F0EFEB')
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Tombol Trash di bagian bawah jendela progress */}
            <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #F0EFEB', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowConfirm(true)}
                style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', color: '#EF4444', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}
              >
                <Trash2 size={14} />
                <span>Clear All Progress</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pop-up Konfirmasi Hapus */}
      <AnimatePresence>
        {showConfirm && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(45, 45, 42, 0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              style={{ background: 'white', padding: '32px', borderRadius: '24px', width: '320px', textAlign: 'center', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.2)' }}
            >
              <div style={{ backgroundColor: '#FEF2F2', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#EF4444' }}>
                <AlertTriangle size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', color: '#2D2D2A', margin: '0 0 8px' }}>Hapus Progress?</h3>
              <p style={{ fontSize: '0.85rem', color: '#5E5E5A', lineHeight: '1.5', margin: '0 0 24px' }}>
                Tindakan ini akan menghapus seluruh jawaban Anda secara permanen. Apakah Anda yakin?
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setShowConfirm(false)} className="btn-nav" style={{ flex: 1, justifyContent: 'center', fontSize: '9px', padding: '12px' }}>Batal</button>
                <button onClick={handleClearRequest} className="btn-nav btn-next" style={{ flex: 1, justifyContent: 'center', fontSize: '9px', padding: '12px', borderColor: '#EF4444', color: '#EF4444' }}>Ya, Hapus</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAI && (
          <motion.div className="floating-window ai-window">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
              <Sparkles size={16} color="#E9C46A" />
              <span style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#E9C46A' }}>Reflector AI</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* MODE 1: CLUE */}
              <section>
                <p style={{ fontSize: '11px', color: '#9A8C98', marginBottom: '8px' }}>Bingung mulai dari mana?</p>
                <button
                  onClick={() => onGetAiHelp('clue')}
                  disabled={isClueLoading}
                  style={{ all: 'unset', cursor: 'pointer', fontSize: '10px', color: '#E9C46A', border: '1px solid #E9C46A', padding: '6px 12px', borderRadius: '4px' }}
                >
                  {isClueLoading ? "Thinking..." : "Minta Panduan"}
                </button>
                {aiContext.clue && (
                  <p style={{
                    marginTop: '12px', fontSize: '12px', lineHeight: '1.6',
                    color: '#D1D1D1', whiteSpace: 'pre-line'
                  }}>
                    {aiContext.clue}
                  </p>
                )}
              </section>

              {/* MODE 2: REFLECTION */}
              <section style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                <p style={{ fontSize: '11px', color: '#9A8C98', marginBottom: '12px' }}>
                  {aiContext.reflection ? "Analisis Refleksi" : "Sudah selesai menjawab?"}
                </p>

                {/* Tampilkan Refleksi jika sudah ada */}
                {aiContext.reflection && (
                  <div style={{
                    marginBottom: '16px', fontSize: '12px', lineHeight: '1.6',
                    color: '#D1D1D1', backgroundColor: 'rgba(255,255,255,0.05)',
                    padding: '12px', borderRadius: '8px', whiteSpace: 'pre-line',
                    borderLeft: '2px solid #4ADE80'
                  }}>
                    {aiContext.reflection}
                  </div>
                )}

                {/* Tombol pemicu AI - Teks berubah jika sudah ada refleksi */}
                <button
                  onClick={() => onGetAiHelp('reflection')}
                  disabled={isReflectionLoading || !answers[currentIndex]}
                  style={{
                    all: 'unset', cursor: 'pointer', fontSize: '10px',
                    color: '#4ADE80', border: '1px solid #4ADE80',
                    padding: '6px 12px', borderRadius: '4px',
                    opacity: (!answers[currentIndex] || isReflectionLoading) ? 0.5 : 1
                  }}
                >
                  {isReflectionLoading ? "Thinking..." : (aiContext.reflection ? "Perbarui Refleksi" : "Refleksikan Jawaban")}
                </button>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingControls;