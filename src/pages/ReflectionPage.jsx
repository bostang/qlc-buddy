import React, { useState, useEffect } from 'react';
import FloatingControls from '../components/FloatingControls';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getGeminiResponse } from '../services/aiService';
import html2pdf from 'html2pdf.js';

const ReflectionPage = ({ questions, onGoHome }) => {
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClueLoading, setIsClueLoading] = useState(false);
  const [isReflectionLoading, setIsReflectionLoading] = useState(false);
  const textareaRef = React.useRef(null);
  const [aiContexts, setAiContexts] = useState({});

  // 3. Update fungsi getAiHelp untuk menyimpan berdasarkan index
  const getAiHelp = async (type) => {
    if (type === 'reflection' && !answers[currentIndex]) return;

    const setLoading = type === 'clue' ? setIsClueLoading : setIsReflectionLoading;
    setLoading(true);

    try {
      const response = await getGeminiResponse(
        type,
        questions[currentIndex],
        answers[currentIndex] || ""
      );

      // Simpan ke dalam objek berdasarkan currentIndex
      setAiContexts(prev => ({
        ...prev,
        [currentIndex]: {
          ...prev[currentIndex],
          [type]: response
        }
      }));
    } catch (err) {
      console.error("AI Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('qlc_buddy_v1');
    if (saved) setAnswers(JSON.parse(saved));
  }, []);

  const saveAnswer = (text) => {
    const newAnswers = { ...answers, [currentIndex]: text };
    setAnswers(newAnswers);
    localStorage.setItem('qlc_buddy_v1', JSON.stringify(newAnswers));
  };

  const handleClearAll = () => {
    setAnswers({});
    localStorage.removeItem('qlc_buddy_v1');
    setCurrentIndex(0); // Kembali ke pertanyaan pertama
  };

  const handleLoadAnswers = (newAnswers, newAiContexts) => {
    setAnswers(newAnswers);
    if (newAiContexts) setAiContexts(newAiContexts); // Update state AI Contexts
    localStorage.setItem('qlc_buddy_v1', JSON.stringify(newAnswers));
    // Opsional: simpan aiContexts ke localStorage juga jika ingin persisten setelah refresh
    setCurrentIndex(0);
  };

  const exportAllToPdf = () => {
    const printElement = document.createElement('div');
    printElement.style.padding = '40px';
    printElement.style.backgroundColor = '#FFFDF5';
    printElement.style.fontFamily = 'serif';

    let contentHtml = `<h1 style="text-align: center; color: #2D2D2A; margin-bottom: 40px;">Personal Reflection Journal</h1>`;

    questions.forEach((q, index) => {
      const answer = answers[index];
      // Mengambil konteks AI untuk pertanyaan ini (jika ada)
      const aiInsight = aiContexts[index]?.reflection;

      if (answer && answer.trim() !== "") {
        contentHtml += `
      <div style="margin-bottom: 40px; border-bottom: 1px solid #E9E5D9; padding-bottom: 20px;">
        <p style="color: #E9C46A; font-weight: bold; font-size: 10px; tracking: 0.1em; margin-bottom: 5px; font-family: sans-serif;">QUESTION ${index + 1}</p>
        <h3 style="color: #2D2D2A; margin-top: 0; font-size: 18px;">${q}</h3>
        
        <div style="margin-bottom: 20px;">
          <p style="color: #5E5E5A; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${answer}</p>
        </div>

        ${aiInsight ? `
        <div style="background-color: #fcfaf2; border-left: 3px solid #E9C46A; padding: 15px 20px; margin-top: 20px;">
          <p style="color: #E9C46A; font-weight: bold; font-size: 9px; margin-bottom: 8px; text-transform: uppercase; font-family: sans-serif;">AI Reflection Insight</p>
          <p style="color: #7A7A75; font-style: italic; line-height: 1.5; font-size: 13px; margin: 0;">"${aiInsight}"</p>
        </div>
        ` : ''}
      </div>
    `;
      }
    });

    printElement.innerHTML = contentHtml;

    const opt = {
      margin: 15,
      filename: `Reflection_Journal_${new Date().toISOString().slice(0, 10)}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(printElement).save();
  };

  return (
    <div id="root">
      <FloatingControls
        answers={answers}
        total={questions.length}
        questions={questions}
        onLoadAnswers={handleLoadAnswers}
        onSelectQuestion={setCurrentIndex}
        currentIndex={currentIndex}
        onClearAll={handleClearAll}
        aiContext={aiContexts[currentIndex] || { clue: "", reflection: "" }}
        allAiContexts={aiContexts}
        isClueLoading={isClueLoading}
        isReflectionLoading={isReflectionLoading}
        onGetAiHelp={getAiHelp}
        onExportPdf={exportAllToPdf}
      />

      <main id="reflection-content" className="w-full max-w-2xl px-6 flex flex-col items-center">
        <span className="text-[#E9C46A] font-sans text-[10px] tracking-[0.3em] uppercase mb-4 font-bold">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <h2 className="text-4xl text-[#2D2D2A] font-serif mb-12 leading-tight text-center">
          {questions[currentIndex]}
        </h2>

        <textarea
          ref={textareaRef}
          className="w-full min-h-[350px] bg-white rounded-[2rem] p-10 shadow-xl shadow-black/[0.03] border border-[#E9E5D9] focus:ring-2 focus:ring-[#E9C46A]/20 focus:border-[#E9C46A] text-xl leading-relaxed placeholder:text-[#D6D3D1] resize-none font-serif transition-all"
          placeholder="Biarkan hatimu berbicara..."
          value={answers[currentIndex] || ""}
          onChange={(e) => saveAnswer(e.target.value)}
          spellCheck="false"
        />

        <div className="nav-buttons">
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(currentIndex - 1)}
            className="btn-nav"
          >
            <ArrowLeft size={16} />
            <span>Previous</span>
          </button>

          <button
            disabled={currentIndex === questions.length - 1}
            onClick={() => setCurrentIndex(currentIndex + 1)}
            className="btn-nav btn-next"
          >
            <span>Next Question</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default ReflectionPage;