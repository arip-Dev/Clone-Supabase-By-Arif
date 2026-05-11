import React from 'react';

export default function CallToAction() {
  return (
    <div className="bg-background font-pertama grid grid-cols-12 items-center gap-4 border-t py-32 text-center px-16 border-none">
      
      {/* Heading Text */}
      <div className="col-span-12">
        <h2 className="text-4xl leading-[1.2] mb-4 font-pertama">
          <span className="text-foreground-lighter">Build in a weekend,</span>
          <span className="text-foreground block sm:inline"> scale to millions</span>
        </h2>
      </div>
      
      {/* Buttons Container */}
      <div className="flex items-center justify-center gap-2 col-span-12 mt-4">
        
        {/* Primary Button (Start your project) */}
        <a 
          data-size="medium" 
          type="button" 
          tabIndex="0" 
          className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border bg-brand-400 dark:bg-brand-500 hover:bg-brand/80 dark:hover:bg-brand/50 text-foreground border-brand-500/75 dark:border-brand/30 hover:border-brand-600 dark:hover:border-brand focus-visible:outline-brand-600 data-[state=open]:bg-brand-400/80 dark:data-[state=open]:bg-brand-500/80 data-[state=open]:outline-brand-600 text-base md:text-sm px-4 py-2 h-[38px]" 
          href="https://supabase.com/dashboard"
        >
          <span className="truncate">Start your project</span>
        </a>
        
        {/* Secondary Button (Request a demo) */}
        <a 
          data-size="medium" 
          type="button" 
          tabIndex="0" 
          className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted hover:bg-selection border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover text-base md:text-sm px-4 py-2 h-[38px]" 
          href="/contact/sales"
        >
          <span className="truncate">Request a demo</span>
        </a>
        
      </div>
      
    </div>
  );
}