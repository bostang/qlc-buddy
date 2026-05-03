import React from 'react';

const Navbar = ({ onGoHome }) => {
  return (
    <nav className="fixed top-8 left-8 z-[100]">
      <button 
        onClick={onGoHome}
        className="flex items-center gap-3 group transition-all bg-transparent border-none cursor-pointer"
      >
        {/* Kontainer dengan ukuran tetap yang sangat ketat */}
        <div 
          style={{ width: '40px', height: '40px' }} 
          className="bg-[#2D2D2A] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform overflow-hidden"
        >
          <img 
            src="/qlc-buddy.png" 
            alt="Logo" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '100%', 
              objectFit: 'contain',
              display: 'block' 
            }}
            className="p-1.5"
          />
        </div>
        
        <div className="flex flex-col items-start leading-tight">
          {/* <span className="text-sm font-bold tracking-tighter text-[#2D2D2A]">QLC</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A8C98]">Buddy</span> */}
        </div>
      </button>
    </nav>
  );
};

export default Navbar;