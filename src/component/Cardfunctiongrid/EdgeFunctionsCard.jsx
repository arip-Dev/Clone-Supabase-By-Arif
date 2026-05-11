import React, { useRef, useState } from "react";

export default function EdgeFunctionsCard() {
  const absoluteImage = (path) => `https://supabase.com${path}`;
  const edgeTextRef = useRef("deploy");
  const edgeAnimRef = useRef(false);
  const [edgeText, setEdgeText] = useState("deploy");

  const handleEdgeMouseEnter = () => {
    if (edgeAnimRef.current) return;
    edgeAnimRef.current = true;

    const currentWord = edgeTextRef.current;
    const targetWord = currentWord === "deploy" ? "serve" : "deploy";
    let tempText = currentWord;

    const deleteChar = () => {
      if (tempText.length > 0) {
        tempText = tempText.slice(0, -1);
        setEdgeText(tempText);
        setTimeout(deleteChar, 50);
      } else {
        setTimeout(typeChar, 150);
      }
    };

    let typeIndex = 0;
    const typeChar = () => {
      if (typeIndex < targetWord.length) {
        tempText += targetWord[typeIndex];
        setEdgeText(tempText);
        typeIndex++;
        setTimeout(typeChar, 100);
      } else {
        edgeTextRef.current = targetWord;
        edgeAnimRef.current = false;
      }
    };

    deleteChar();
  };

  return (
    <a
      onMouseEnter={handleEdgeMouseEnter}
      className="group relative w-full sm:h-[400px] flex flex-col gap-5 lg:flex-row focus:outline-hidden focus:border-none focus:ring-brand-600 focus:ring-2 focus:rounded-xl col-span-6 xl:col-span-3"
      href="/edge-functions"
    >
      <div className="group/panel rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! relative w-full h-full">
        <div className="z-10 rounded-[7px] md:rounded-[11px] relative overflow-hidden flex-1 flex flex-row sm:flex-col gap-4 items-start sm:items-center lg:items-start justify-between bg-background-surface-75 w-full h-full text-foreground-lighter [&_strong]:font-normal! [&_strong]:text-foreground! p-4 sm:py-6">
          <div className="relative z-10 h-full w-full mx-auto gap-2 sm:gap-4 flex flex-col items-start sm:items-center text-left sm:text-center lg:mx-0 lg:pl-2 lg:items-start lg:text-left">
            <div className="flex items-center gap-2 text-foreground">
              <svg width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.6594 21.8201C8.10788 22.5739 9.75418 23 11.5 23C17.299 23 22 18.299 22 12.5C22 10.7494 21.5716 9.09889 20.8139 7.64754M16.4016 3.21191C14.9384 2.43814 13.2704 2 11.5 2C5.70101 2 1 6.70101 1 12.5C1 14.287 1.44643 15.9698 2.23384 17.4428M2.23384 17.4428C1.81058 17.96 1.55664 18.6211 1.55664 19.3416C1.55664 20.9984 2.89979 22.3416 4.55664 22.3416C6.21349 22.3416 7.55664 20.9984 7.55664 19.3416C7.55664 17.6847 6.21349 16.3416 4.55664 16.3416C3.62021 16.3416 2.78399 16.7706 2.23384 17.4428ZM21.5 5.64783C21.5 7.30468 20.1569 8.64783 18.5 8.64783C16.8432 8.64783 15.5 7.30468 15.5 5.64783C15.5 3.99097 16.8432 2.64783 18.5 2.64783C20.1569 2.64783 21.5 3.99097 21.5 5.64783ZM18.25 12.5C18.25 16.2279 15.2279 19.25 11.5 19.25C7.77208 19.25 4.75 16.2279 4.75 12.5C4.75 8.77208 7.77208 5.75 11.5 5.75C15.2279 5.75 18.25 8.77208 18.25 12.5Z" stroke="currentColor" strokeMiterlimit="10" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.5" />
              </svg>
              <h2>Edge Functions</h2>
            </div>
            <div className="flex-1 flex flex-col justify-between gap-2">
              <p className="text-sm [&_strong]:text-foreground!">
                Easily write custom code
                <br className="hidden sm:inline-block" /> <strong>without deploying or scaling servers.</strong>
              </p>
            </div>
          </div>
          <figure className="absolute inset-0 z-20 hidden sm:block" role="img" aria-label="Supabase Edge Functions visual composition">
            <img draggable="false" alt="Supabase Edge Functions globe" decoding="async" data-nimg="fill" className="hidden dark:block absolute inset-0 object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/edge-functions-dark.svg")} />
            <img draggable="false" alt="Supabase Edge Functions globe" decoding="async" data-nimg="fill" className="dark:hidden absolute inset-0 object-cover object-center" style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }} src={absoluteImage("/images/index/products/edge-functions-light.svg")} />
            <div className="absolute inset-0 top-[48%] xl:top-[45%] w-full max-w-[200px] h-fit mx-auto px-2.5 py-1.5 flex items-center justify-start rounded-full bg-background-surface-100 border border-strong text-xs text-foreground-lighter text-left">
              <span className="mr-2">$</span>supabase
              <span className="ml-1 text-brand inline-flex items-center">
                functions <span className="ml-1 inline-block w-[45px] text-left">{edgeText}</span>
              </span>
            </div>
          </figure>
          <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
        </div>
      </div>
    </a>
  );
}