import React from "react";

const HeroSection = () => {
  return (
    <div className="relative -mt-16.25">
      <div className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 pt-8 pb-10 md:pt-16 overflow-hidden">
        <div className="relative">
          <div className="mx-auto">
            <div className="mx-auto max-w-2xl lg:col-span-6 lg:flex lg:items-center justify-center text-center">
              <div className="relative z-10 lg:h-auto pt-22.5 lg:pt-22.5 lg:min-h-75 flex flex-col items-center justify-center sm:mx-auto md:w-3/4 lg:mx-0 lg:w-full gap-4 lg:gap-8">
                {/* Announcement Link */}
                <div className="relative w-fit max-w-xl flex justify-center">
                  <a
                    target="_self"
                    className="announcement-link text-nowrap group/announcement relative flex flex-row items-center p-1 pr-0.5 text-sm w-auto gap-1.5 text-left rounded-full border border-background-surface-300 hover:border-foreground-muted/30 shadow-md overflow-hidden focus-visible:outline-hidden focus-visible:ring-brand-600 focus-visible:ring-2 focus-visible:rounded-full pl-5"
                    href="/state-of-startups"
                  >
                    <span className="font-pertama text-foreground announcement-text line-clamp-1 w-full">
                      State of Startups 2026: Take the survey.
                    </span>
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
                      className="lucide lucide-chevron-right announcement-icon h-4 ml-2 -translate-x-1 text-foreground transition-transform group-hover/announcement:translate-x-0"
                    >
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
                    <div className="announcement-overlay absolute inset-0 -z-10 bg-linear-to-br opacity-70 group-hover/announcement:opacity-100 transition-opacity overflow-hidden rounded-full from-background-surface-100 to-background-surface-300 backdrop-blur-md "></div>
                  </a>
                </div>

                {/* Hero Headings & Text */}
                <div className="flex flex-col items-center font-pertama">
                  <h1 className="text-foreground text-4xl sm:text-5xl sm:leading-none lg:text-7xl">
                    <span className="block text-foreground">
                      Build in a weekend
                    </span>
                    <span className="text-brand block md:ml-0">
                      Scale to millions
                    </span>
                  </h1>
                  <p className="pt-2 text-foreground my-3 text-sm sm:mt-5 lg:mb-0 sm:text-base lg:text-lg">
                    Supabase is the Postgres development platform.
                    <br className="hidden md:block" />
                    Start your project with a Postgres database, Authentication,
                    instant APIs, Edge Functions, Realtime subscriptions,
                    Storage, and Vector embeddings.
                  </p>
                </div>

                {/* Call to Action Buttons */}
                <div className="flex items-center gap-2 font-pertama">
                  <a
                    data-size="medium"
                    type="button"
                    tabIndex={0}
                    className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border bg-brand-400 dark:bg-brand-500 hover:bg-brand/80 dark:hover:bg-brand/50 text-foreground border-brand-500/75 dark:border-brand/30 hover:border-brand-600 dark:hover:border-brand focus-visible:outline-brand-600 data-[state=open]:bg-brand-400/80 dark:data-[state=open]:bg-brand-500/80 data-[state=open]:outline-brand-600 text-base md:text-sm px-4 py-2 h-9.5"
                    href="https://supabase.com/dashboard"
                  >
                    <span className="truncate">Start your project</span>
                  </a>
                  <a
                    data-size="medium"
                    type="button"
                    tabIndex={0}
                    className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-pertama ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover text-base md:text-sm px-4 py-2 h-9.5"
                    href="/contact/sales"
                  >
                    <span className="truncate">Request a demo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
