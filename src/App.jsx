import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import IntroductionPage from "./pages/IntroductionPage";
import ReflectionPage from "./pages/ReflectionPage";
import CreditPage from "./pages/CreditPage"; // Import file baru
import Navbar from "./components/Navbar";
import questionsData from "./data/questions.json";

export default function App() {
  const [page, setPage] = useState(() => {
    return localStorage.getItem("qlc_current_page") || "landing";
  });

  // Fungsi helper untuk navigasi agar lebih bersih
  const navigateTo = (target) => {
    setPage(target);
    localStorage.setItem("qlc_current_page", target);
  };

  return (
    <>
      <Navbar onGoHome={() => navigateTo("landing")} />
      
      {page === "landing" && (
        <LandingPage 
          onStart={() => navigateTo("reflection")} 
          onReadIntro={() => navigateTo("intro")} 
        />
      )}

      {page === "intro" && (
        <IntroductionPage 
          onBack={() => navigateTo("landing")} 
          onGoToCredit={() => navigateTo("credit")} // Kirim fungsi navigasi ke Credit
        />
      )}

      {page === "credit" && (
        <CreditPage onBack={() => navigateTo("intro")} />
      )}

      {page === "reflection" && (
        <ReflectionPage questions={questionsData} />
      )}
    </>
  );
}