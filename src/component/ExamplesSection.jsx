import React from "react";

export default function ExamplesSection() {
  return (
    <div id="examples" className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 xl:pt-32 pb-0!">
      <div className="text-center flex flex-col items-center font-pertama">
        
        {/* Headings */}
        <h3 className="text-4xl leading-[1.2] mb-4 text-foreground">Start building in seconds</h3>
        <p className="block mb-[1em] mx-0 [unicode-bidi:isolate] text-foreground-light max-w-[300px] md:max-w-none">
          Kickstart your next project with templates built by us and our community.
        </p>
        
        {/* Buttons Container */}
        <div className="flex justify-center gap-2 py-4">
          
          {/* Button 1: View all examples */}
          <a 
            data-size="small" 
            type="button" 
            className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted hover:bg-selection border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover text-base md:text-sm leading-4 px-3 py-2 h-full" 
            tabIndex={0} 
            href="/docs/guides/examples"
          >
            <span className="truncate">View all examples</span>
          </a>
          
          {/* Button 2: Official GitHub library */}
          <a 
            data-size="small" 
            type="button" 
            tabIndex={0} 
            className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted hover:bg-selection border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover text-base md:text-sm leading-4 px-3 py-2 h-[34px]" 
            href="https://github.com/supabase/supabase/tree/master/examples"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="inline-flex items-center justify-center shrink-0 [&_svg]:h-[18px] [&_svg]:w-[18px] text-foreground-lighter">
              <div className="relative" style={{ width: "14px", height: "14px" }}>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 16 16" 
                  fill="none" 
                  stroke="none" 
                  className="sbui-icon w-full! h-full!" 
                  width="100%" 
                  height="100%"
                >
                  <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M8 0C3.5816 0 0 3.58719 0 8.01357C0 11.5535 2.292 14.5575 5.4712 15.6167C5.8712 15.6903 6.0168 15.4431 6.0168 15.2303C6.0168 15.0407 6.0104 14.5359 6.0064 13.8679C3.7808 14.3519 3.3112 12.7935 3.3112 12.7935C2.948 11.8671 2.4232 11.6207 2.4232 11.6207C1.6968 11.1247 2.4784 11.1343 2.4784 11.1343C3.2808 11.1903 3.7032 11.9599 3.7032 11.9599C4.4168 13.1839 5.576 12.8303 6.0312 12.6255C6.1048 12.1079 6.3112 11.7551 6.54 11.5551C4.764 11.3527 2.896 10.6647 2.896 7.59438C2.896 6.71998 3.208 6.00398 3.7192 5.44398C3.6368 5.24158 3.3624 4.42639 3.7976 3.32399C3.7976 3.32399 4.4696 3.10799 5.9976 4.14479C6.65022 3.9668 7.32355 3.87614 8 3.87519C8.68 3.87839 9.364 3.96719 10.0032 4.14479C11.5304 3.10799 12.2008 3.32319 12.2008 3.32319C12.6376 4.42639 12.3624 5.24158 12.2808 5.44398C12.7928 6.00398 13.1032 6.71998 13.1032 7.59438C13.1032 10.6727 11.232 11.3503 9.4504 11.5487C9.73762 11.7959 9.99282 12.2847 9.99282 13.0327C9.99282 14.1031 9.98322 14.9679 9.98322 15.2303C9.98322 15.4447 10.1272 15.6943 10.5336 15.6159C12.1266 15.0816 13.5115 14.0602 14.4924 12.696C15.4733 11.3318 16.0007 9.69382 16 8.01357C16 3.58719 12.4176 0 8 0Z" 
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
            <span className="truncate">Official GitHub library</span>
          </a>
        </div>
      </div>
    </div>
  );
}