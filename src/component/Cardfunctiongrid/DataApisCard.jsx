import React from "react";

export default function DataApisCard() {
  const absoluteImage = (path) => `https://supabase.com${path}`;

  return (
    <a
      className="group relative w-full sm:h-[400px] flex flex-col gap-5 lg:flex-row focus:outline-hidden focus:border-none focus:ring-brand-600 focus:ring-2 focus:rounded-xl col-span-6 xl:col-span-3"
      href="https://supabase.com/docs/guides/api"
    >
      <div className="group/panel rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! relative w-full h-full">
        <div className="z-10 rounded-[7px] md:rounded-[11px] relative overflow-hidden flex-1 flex flex-row sm:flex-col gap-4 items-start sm:items-center lg:items-start justify-between bg-background-surface-75 w-full h-full text-foreground-lighter [&_strong]:font-normal! [&_strong]:text-foreground! p-4 sm:py-6">
          <div className="relative z-10 h-full w-full mx-auto gap-2 sm:gap-4 flex flex-col items-start sm:items-center text-left sm:text-center lg:mx-0 lg:pl-2 lg:items-start lg:text-left">
            <div className="flex items-center gap-2 text-foreground">
              <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.13477 12.8129C4.13477 14.1481 4.43245 15.4138 4.96506 16.5471M12.925 4.02271C11.5644 4.02271 10.276 4.33184 9.12614 4.88371M21.7152 12.8129C21.7152 11.4644 21.4115 10.1867 20.8688 9.0447M12.925 21.6032C14.2829 21.6032 15.5689 21.2952 16.717 20.7454M16.717 20.7454C17.2587 21.5257 18.1612 22.0366 19.1831 22.0366C20.84 22.0366 22.1831 20.6935 22.1831 19.0366C22.1831 17.3798 20.84 16.0366 19.1831 16.0366C17.5263 16.0366 16.1831 17.3798 16.1831 19.0366C16.1831 19.6716 16.3804 20.2605 16.717 20.7454ZM4.96506 16.5471C4.16552 17.086 3.63965 17.9999 3.63965 19.0366C3.63965 20.6935 4.98279 22.0366 6.63965 22.0366C8.2965 22.0366 9.63965 20.6935 9.63965 19.0366C9.63965 17.3798 8.2965 16.0366 6.63965 16.0366C6.01951 16.0366 5.44333 16.2248 4.96506 16.5471ZM9.12614 4.88371C8.58687 4.08666 7.67444 3.56274 6.63965 3.56274C4.98279 3.56274 3.63965 4.90589 3.63965 6.56274C3.63965 8.2196 4.98279 9.56274 6.63965 9.56274C8.2965 9.56274 9.63965 8.2196 9.63965 6.56274C9.63965 5.94069 9.45032 5.36285 9.12614 4.88371ZM20.8688 9.0447C21.6621 8.50486 22.1831 7.59464 22.1831 6.56274C22.1831 4.90589 20.84 3.56274 19.1831 3.56274C17.5263 3.56274 16.1831 4.90589 16.1831 6.56274C16.1831 8.2196 17.5263 9.56274 19.1831 9.56274C19.8081 9.56274 20.3884 9.37165 20.8688 9.0447Z" stroke="currentColor" strokeMiterlimit="10" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.5" />
              </svg>
              <h2>Data APIs</h2>
            </div>
            <div className="flex-1 flex flex-col justify-between gap-2">
              <p className="text-sm [&_strong]:text-foreground!">
                Instant ready-to-use <strong>Restful APIs</strong>.
              </p>
            </div>
          </div>
          <figure className="absolute inset-0 overflow-hidden hidden sm:block">
            <div className="absolute z-0 inset-0 overflow-hidden">
              <div className="marquee-container-data flex flex-nowrap h-full">
                <div className="relative h-full aspect-330/430! items-end pb-2 z-10 flex w-1/3 shrink-0">
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="hidden dark:block h-full! w-full object-contain aspect-330/430!" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-dark.svg")} />
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="dark:block h-full! w-full aspect-330/430! not-sr-only" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-light.svg")} />
                </div>
                <div className="relative h-full aspect-330/430! items-end pb-2 z-10 flex w-1/3 shrink-0">
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="hidden dark:block h-full! w-full object-contain aspect-330/430!" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-dark.svg")} />
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="dark:block h-full! w-full aspect-330/430! not-sr-only" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-light.svg")} />
                </div>
                <div className="relative h-full aspect-330/430! items-end pb-2 z-10 flex w-1/3 shrink-0">
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="hidden dark:block h-full! w-full object-contain aspect-330/430!" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-dark.svg")} />
                  <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="1" className="dark:block h-full! w-full aspect-330/430! not-sr-only" style={{ color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-lines-light.svg")} />
                </div>
              </div>
              <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="fill" className="hidden dark:block absolute h-full! aspect-330/430 inset-0 z-10 object-contain -mt-1.5 object-center bottom-0" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-dark.svg")} />
              <img draggable="false" alt="Supabase restful DataAPIs" loading="lazy" decoding="async" data-nimg="fill" className="dark:hidden absolute h-full aspect-330/430 inset-0 z-10 object-contain -mt-1.5 object-center bottom-0" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/data-apis-light.svg")} />
            </div>
          </figure>
          <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
        </div>
      </div>
    </a>
  );
}