import React, { useRef, useState, useEffect } from "react";

export default function RealtimeCard() {
  const absoluteImage = (path) => `https://supabase.com${path}`;
  const realtimeCardRef = useRef(null);
  
  const [realtimeMouseCoords, setRealtimeMouseCoords] = useState({ x: 0, y: 0 });
  const [fakeCursor1, setFakeCursor1] = useState({ x: 0, y: 0 });
  const [fakeCursor2, setFakeCursor2] = useState({ x: 0, y: 0 });

  const handleRealtimeMouseMove = (e) => {
    if (!realtimeCardRef.current) return;
    const rect = realtimeCardRef.current.getBoundingClientRect();
    setRealtimeMouseCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setFakeCursor1({
        x: Math.floor(Math.random() * 120) - 60,
        y: Math.floor(Math.random() * 120) - 60,
      });
      setFakeCursor2({
        x: Math.floor(Math.random() * 140) - 70,
        y: Math.floor(Math.random() * 140) - 70,
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <a
      ref={realtimeCardRef}
      onMouseMove={handleRealtimeMouseMove}
      className="group relative w-full sm:h-[400px] flex flex-col gap-5 lg:flex-row focus:outline-hidden focus:border-none focus:ring-brand-600 focus:ring-2 focus:rounded-xl col-span-6 pointer-events-none xl:col-span-3 hover:cursor-[url('https://supabase.com/images/index/products/realtime-cursor-light.svg'),auto]! dark:hover:cursor-[url('https://supabase.com/images/index/products/realtime-cursor-dark.svg'),auto]!"
      href="/realtime"
    >
      <div className="group/panel rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! relative w-full h-full">
        <div className="z-10 rounded-[7px] md:rounded-[11px] relative overflow-hidden flex-1 flex flex-row sm:flex-col gap-4 items-start sm:items-center lg:items-start justify-between bg-background-surface-75 w-full h-full text-foreground-lighter [&_strong]:font-normal! [&_strong]:text-foreground! p-4 sm:py-6">
          <div className="relative z-10 h-full w-full mx-auto gap-2 sm:gap-4 flex flex-col items-start sm:items-center text-left sm:text-center lg:mx-0 lg:pl-2 lg:items-start lg:text-left">
            <div className="flex items-center gap-2 text-foreground">
              <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.15928 1.94531V5.84117M6.24345 5.84117L2.91385 2.40977M6.24345 8.53673H2.4248M16.7998 16.496L21.9988 15.2019C22.7217 15.022 22.8065 14.0285 22.1246 13.7286L9.73411 8.28034C9.08269 7.99391 8.41873 8.65652 8.70383 9.30851L14.0544 21.5445C14.3518 22.2247 15.341 22.1456 15.5266 21.4269L16.7998 16.496Z" stroke="currentColor" strokeMiterlimit="10" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.5" />
              </svg>
              <h2>Realtime</h2>
            </div>
            <div className="flex-1 flex flex-col justify-between gap-2">
              <p className="text-sm [&_strong]:text-foreground!">
                <strong>Build multiplayer experiences</strong>
                <br className="hidden sm:inline-block" /> with real-time data synchronization.
              </p>
            </div>
          </div>
          <figure className="absolute inset-0 xl:-bottom-2 2xl:bottom-0 z-0 w-full overflow-hidden pointer-events-auto hidden sm:block" role="img" aria-label="Supabase Realtime multiplayer app demo">
            <img draggable="false" alt="Supabase Realtime" loading="lazy" decoding="async" data-nimg="fill" className="hidden dark:block absolute object-cover xl:object-center inset-0" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/realtime-dark.svg")} />
            <img draggable="false" alt="Supabase Realtime" loading="lazy" decoding="async" data-nimg="fill" className="dark:hidden absolute object-cover xl:object-center inset-0" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/realtime-light.svg")} />

            <div className="absolute will-change-transform" style={{ position: "absolute", top: "60%", left: "30%", transform: `translate(${fakeCursor1.x}px, ${fakeCursor1.y}px) translate(-50%, -50%)`, transition: "transform 1.5s ease-in-out" }}>
              <svg width="30" height="38" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.58385 1.69742C2.57836 0.865603 1.05859 1.58076 1.05859 2.88572V35.6296C1.05859 37.1049 2.93111 37.7381 3.8265 36.5656L12.5863 25.0943C12.6889 24.96 12.8483 24.8812 13.0173 24.8812H27.3245C28.7697 24.8812 29.4211 23.0719 28.3076 22.1507L3.58385 1.69742Z" fill="hsl(var(--background-surface-200))" stroke="hsl(var(--foreground-lighter))" strokeLinejoin="round" />
              </svg>
              <div className="w-[66.70px]! h-[33.35px]! absolute left-full flex items-center justify-center gap-1 -top-6 border border-foreground-lighter/70 rounded-full bg-background-surface-100">
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_200ms_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_400ms_infinite] pause group-hover:run"></div>
              </div>
            </div>

            <div className="absolute will-change-transform scale-[80%]" style={{ position: "absolute", top: "80%", left: "65%", transform: `translate(${fakeCursor2.x}px, ${fakeCursor2.y}px) translate(-50%, -50%)`, transition: "transform 2s ease-in-out" }}>
              <svg width="20" height="28" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.58385 1.69742C2.57836 0.865603 1.05859 1.58076 1.05859 2.88572V35.6296C1.05859 37.1049 2.93111 37.7381 3.8265 36.5656L12.5863 25.0943C12.6889 24.96 12.8483 24.8812 13.0173 24.8812H27.3245C28.7697 24.8812 29.4211 23.0719 28.3076 22.1507L3.58385 1.69742Z" fill="hsl(var(--background-surface-200))" stroke="hsl(var(--foreground-lighter))" strokeLinejoin="round" />
              </svg>
              <div className="w-[55px]! h-[28px]! absolute left-full flex items-center justify-center gap-1 -top-6 border border-foreground-muted rounded-full bg-background-surface-100 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_200ms_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-foreground-lighter animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_400ms_infinite] pause group-hover:run"></div>
              </div>
            </div>

            <div className="absolute will-change-transform w-1 h-1 opacity-0 motion-safe:group-hover:opacity-100 delay-0 duration-75 transition-opacity" style={{ position: "absolute", top: "0px", left: "0px", transform: `translate(${realtimeMouseCoords.x}px, ${realtimeMouseCoords.y}px) translate(-50%, -50%)` }}>
              <div className="w-auto h-auto px-2.5 py-1.5 absolute left-full flex items-center justify-center gap-1 -top-6 border border-brand rounded-full bg-brand-300">
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_200ms_infinite] pause group-hover:run"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-[pulse_600ms_cubic-bezier(0.4,0,0.6,1)_400ms_infinite] pause group-hover:run"></div>
              </div>
            </div>

            <div className="visual-overlay absolute pointer-events-none w-full h-full max-h-[400px] lg:max-h-none inset-0 top-auto bg-[linear-gradient(to_top,transparent_0%,transparent_50%,hsl(var(--background-surface-75))_85%)]"></div>
          </figure>
          <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
        </div>
      </div>
    </a>
  );
}