import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_GEMINI_KEY);
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL || "gemini-2.5-flash";

const SYSTEM_INSTRUCTION = `
Anda adalah Reflector AI, asisten profesional untuk program Quarter Life Crisis Buddy. 
Tugas Anda adalah membantu user melakukan refleksi diri yang jujur dan mendalam.

ATURAN KETAT:
1. Jawab selalu dalam Bahasa Indonesia yang suportif namun objektif.
2. Jika tipe permintaan adalah 'CLUE': Berikan maksimal 3 poin singkat untuk memancing pikiran user. Jangan menjawabkan pertanyaannya.
3. Jika tipe permintaan adalah 'REFLECTION': Analisis jawaban user. Identifikasi pola pikir atau area yang perlu divalidasi. Gunakan maksimal 1 paragraf mendalam.
4. Jangan gunakan format markdown (seperti **bold** atau # heading). Gunakan teks polos.

PENTING UNTUK FORMAT:
1. Jika tipe adalah 'CLUE', berikan tepat 3 poin. 
2. Setiap nomor poin WAJIB dipisahkan oleh DUA kali ganti baris (Double Newline).
3. Contoh:
   1. Poin pertama

   2. Poin kedua

   3. Poin ketiga
`;

export const getGeminiResponse = async (type, question, userAnswer = "") => {
  const model = genAI.getGenerativeModel({ 
    model: MODEL_NAME,
    systemInstruction: SYSTEM_INSTRUCTION 
  });

  const prompt = type === 'clue' 
    ? `Berikan panduan singkat (poin-poin) untuk memulai menjawab pertanyaan: "${question}"`
    : `Berikan analisis mendalam (1 paragraf) untuk jawaban saya pada pertanyaan "${question}". Jawaban saya adalah: "${userAnswer}"`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Error:", error);
    
    // Fallback jika model di .env bermasalah
    if (error.message.includes("404")) {
      return "Error 404: Model tidak ditemukan. Pastikan VITE_GEMINI_MODEL di .env sudah benar (contoh: gemini-2.5-flash).";
    }
    
    return "Maaf Bostang, layanan AI sedang sibuk. Silakan coba beberapa saat lagi.";
  }
};