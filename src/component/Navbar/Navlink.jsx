import React, { useState, useEffect } from "react";
import SupabaseLogo from "./Supabaselogo";
import MobileMenuToggle from "./MobileMenu";
import MobileMenuActive from "./MobileMenuActive";

const MainNavigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Efek untuk mengunci scroll body saat menu terbuka
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function saat komponen di-unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // ==========================================
  // 2. TAMBAHKAN EFEK INI UNTUK HANDLE RESIZE
  // ==========================================
  useEffect(() => {
    const handleResize = () => {
      // Jika lebar layar >= 1024px (breakpoint 'lg' Tailwind)
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false); // Tutup menu mobile secara otomatis
      }
    };

    // Pasang event listener saat komponen dimuat
    window.addEventListener("resize", handleResize);

    // Bersihkan event listener saat komponen dilepas (cleanup)
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div className="h-[64.6667px] flex w-full">
      <nav
        aria-label="Main"
        data-orientation="horizontal"
        dir="ltr"
        className="relative z-10 text-white flex items-center w-full justify-between px-6 lg:px-0"
      >
        <div className="flex items-center">
          <SupabaseLogo />
          <ul
            data-orientation="horizontal"
            className=" relative z-10 items-center justify-center hidden pl-8 space-x-1 lg:flex h-16"
            dir="ltr"
          >
            <li className="text-sm font-kedua">
              <button
                id="radix-:Rimela6:-trigger-radix-:Rbimela6:"
                data-state="closed"
                aria-expanded="false"
                aria-controls="radix-:Rimela6:-content-radix-:Rbimela6:"
                className="group relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground hover:text-[#00c573] shadow-none focus-visible:outline-border-strong data-[state=open]:bg-background-surface-300 data-[state=open]:outline-border-strong border-transparent text-base md:text-sm leading-4 py-2 bg-transparent! hover:text-brand-link data-open:text-brand-link! data-radix-collection-item:focus-visible:ring-2 data-radix-collection-item:focus-visible:ring-foreground-lighter data-radix-collection-item:focus-visible:text-foreground px-2 h-auto"
                data-radix-collection-item=""
              >
                Product
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-chevron-down relative top-px ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </li>

            <li className="text-sm font-kedua">
              <button
                id="radix-:Rimela6:-trigger-radix-:Rjimela6:"
                data-state="closed"
                aria-expanded="false"
                aria-controls="radix-:Rimela6:-content-radix-:Rjimela6:"
                className="group relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground hover:text-[#00c573] shadow-none focus-visible:outline-border-strong data-[state=open]:bg-background-surface-300 data-[state=open]:outline-border-strong border-transparent text-base md:text-sm leading-4 py-2 bg-transparent! hover:text-brand-link data-open:text-brand-link! data-radix-collection-item:focus-visible:ring-2 data-radix-collection-item:focus-visible:ring-foreground-lighter data-radix-collection-item:focus-visible:text-foreground px-2 h-auto"
                data-radix-collection-item=""
              >
                Developers
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-chevron-down relative top-px ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </li>

            <li className="text-sm font-kedua">
              <button
                id="radix-:Rimela6:-trigger-radix-:Rrimela6:"
                data-state="closed"
                aria-expanded="false"
                aria-controls="radix-:Rimela6:-content-radix-:Rrimela6:"
                className="group relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground hover:text-[#00c573] shadow-none focus-visible:outline-border-strong data-[state=open]:bg-background-surface-300 data-[state=open]:outline-border-strong border-transparent text-base md:text-sm leading-4 py-2 bg-transparent! hover:text-brand-link data-open:text-brand-link! data-radix-collection-item:focus-visible:ring-2 data-radix-collection-item:focus-visible:ring-foreground-lighter data-radix-collection-item:focus-visible:text-foreground px-2 h-auto"
                data-radix-collection-item=""
              >
                Solutions
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-chevron-down relative top-px ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </li>

            <li className="text-sm font-kedua">
              <a
                className="group/menu-item flex items-center text-sm hover:text-[#00c573] select-none gap-3 rounded-md p-2 leading-none no-underline outline-hidden focus-visible:ring-2 focus-visible:ring-foreground-lighter group-hover:bg-transparent text-foreground focus-visible:text-brand-link"
                data-radix-collection-item=""
                href="/pricing"
              >
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1">
                    <p className="leading-snug text-foreground group-hover/menu-item:text-brand-link">
                      Pricing
                    </p>
                  </div>
                </div>
              </a>
            </li>

            <li className="text-sm font-kedua">
              <a
                className="group/menu-item flex items-center text-sm hover:text-[#00c573] select-none gap-3 rounded-md p-2 leading-none no-underline outline-hidden focus-visible:ring-2 focus-visible:ring-foreground-lighter group-hover:bg-transparent text-foreground focus-visible:text-brand-link"
                data-radix-collection-item=""
                href="/docs"
              >
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1">
                    <p className="leading-snug text-foreground group-hover/menu-item:text-brand-link">
                      Docs
                    </p>
                  </div>
                </div>
              </a>
            </li>

            <li className="text-sm font-kedua">
              <a
                className="group/menu-item flex items-center text-sm hover:text-[#00c573] select-none gap-3 rounded-md p-2 leading-none no-underline outline-hidden focus-visible:ring-2 focus-visible:ring-foreground-lighter group-hover:bg-transparent text-foreground focus-visible:text-brand-link"
                data-radix-collection-item=""
                href="/blog"
              >
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1">
                    <p className="leading-snug text-foreground group-hover/menu-item:text-brand-link">
                      Blog
                    </p>
                  </div>
                </div>
              </a>
            </li>
          </ul>
        </div>
        {/* ========================================= */}
        {/* MOBILE MENU OVERLAY                       */}
        {/* ========================================= */}

        {/* 2. Jika isMobileMenuOpen TRUE, maka tampilkan div ini */}
        {isMobileMenuOpen && <MobileMenuActive toggleMenu={toggleMenu} />}
      </nav>
      {/* Bagian Kanan: Tombol Desktop & Toggle Mobile */}
      <div className="flex items-center px-4 lg:px-0 mr-2 z-50 relative lg:hidden">
        {/* Teruskan state isMobileMenuOpen ke komponen MobileMenuToggle */}
        <MobileMenuToggle isOpen={isMobileMenuOpen} toggleMenu={toggleMenu} />
      </div>
    </div>
  );
};

export default MainNavigation;
