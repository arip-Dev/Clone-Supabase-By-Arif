import React from 'react';

const MobileMenuToggle = ({ isOpen, toggleMenu }) => {
  return (
    <div className="flex items-center lg:hidden">
      <button 
        type="button"
        onClick={toggleMenu}
        className="text-foreground-lighter focus:ring-[#3ecf8e] bg-transparent hover:text-foreground-light transition-colors hover:bg-overlay inline-flex items-center justify-center rounded-md p-2 focus:outline-hidden focus:ring-2 focus:ring-inset" 
        aria-expanded={isOpen}
      >
        <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
        
        {/* Ikon Hamburger */}
        <svg 
          className={`${isOpen ? 'hidden' : 'block'} w-6 h-6 text-[#898989]`} 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>

        {/* Ikon Silang / Close */}
        <svg 
          className={`${isOpen ? 'block' : 'hidden'} w-6 h-6 text-[#898989]`} 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default MobileMenuToggle;