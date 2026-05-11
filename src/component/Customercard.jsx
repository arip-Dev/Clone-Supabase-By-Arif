import React from 'react';

// ==========================================
// 1. DATA PELANGGAN & GAMBAR (Diambil dari Supabase)
// ==========================================
const CustomerLogos = [
  { name: 'Quivr', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fquivr.png&w=640&q=75', link: '#' },
  { name: 'Tinloof', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Ftinloof.png&w=640&q=75', link: '#' },
  { name: '1Password', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2F1password.png&w=640&q=75', link: '#' },
  { name: 'Next Door Lending', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fnext-door-lending.png&w=640&q=75', link: '#' },
  { name: 'Shotgun', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fshotgun.png&w=640&q=75', link: '#' },
  { name: 'Mozilla', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fmozilla.png&w=640&q=75', link: '#' },
  { name: 'Mobbin', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fmobbin.png&w=640&q=75', link: '#' },
  { name: 'HappyTeams', imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Fhappyteams.png&w=640&q=75', link: '#' },
];

const CustomerStories = [
  {
    title: "Maergo's Express Delivery: How Supabase Helped Achieve Scalability, Speed, and Cost Saving",
    imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Flight%2Fmaergo.png&w=3840&q=75',
    link: '/customers/maergo'
  },
  {
    title: "Bootstrapped founder builds an AI app with Supabase and scales to $1M in 5 months.",
    imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Flight%2Fchatbase.png&w=3840&q=75',
    link: '/customers/chatbase'
  },
  {
    title: "Scaling securely: one million users in 7 months protected with Supabase Auth",
    imgUrl: 'https://supabase.com/_next/image?url=%2Fimages%2Fcustomers%2Flogos%2Flight%2Fpebblely.png&w=3840&q=75',
    link: '/customers/pebblely'
  }
];

// ==========================================
// 2. KOMPONEN KARTU KECIL (Hanya Logo)
// ==========================================
const LogoCard = ({ logo }) => {
  const CardContent = (
    <div className="group/panel relative rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! w-full md:w-[250px] h-full grow pointer-events-none">
      <div className="relative z-10 w-full h-full rounded-[7px] md:rounded-[11px] bg-background-surface-75 overflow-hidden text-foreground-light flex items-center justify-center">
        <img alt={logo.name} width="300" height="150" loading="lazy" decoding="async" className="w-full opacity-50 group-hover/panel:opacity-75 transition-opacity max-w-[140px] filter dark:invert" style={{ color: 'transparent' }} src={logo.imgUrl} />
        <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
      </div>
    </div>
  );

  if (logo.link) {
    return (
      <a className="col-span-12 md:col-span-4 w-full h-full grow cursor-pointer" href={logo.link}>
        {/* Hapus pointer-events-none jika ada link */}
        <div className="group/panel relative rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! w-full md:w-[250px] h-full grow">
          <div className="relative z-10 w-full h-full rounded-[7px] md:rounded-[11px] bg-background-surface-75 overflow-hidden text-foreground-light flex items-center justify-center">
            <img alt={logo.name} width="300" height="150" loading="lazy" decoding="async" className="w-full opacity-50 group-hover/panel:opacity-75 transition-opacity max-w-[140px] filter dark:invert" style={{ color: 'transparent' }} src={logo.imgUrl} />
            <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
          </div>
        </div>
      </a>
    );
  }

  return CardContent;
};

// ==========================================
// 3. KOMPONEN KARTU BESAR (Cerita Pelanggan)
// ==========================================
const StoryCard = ({ story }) => (
  <a className="col-span-12 md:col-span-4 w-full md:w-[450px] h-full" href={story.link}>
    <div className="group/panel rounded-lg md:rounded-xl p-px bg-background-surface-75 bg-linear-to-b from-border to-border/50 dark:to-surface-100 hover:shadow-md flex items-center justify-center hover:bg-none hover:bg-stronger! relative w-full h-full group cursor-pointer overflow-hidden text-left transition">
      <div className="relative z-10 w-full rounded-[7px] md:rounded-[11px] bg-background-surface-75 overflow-hidden text-foreground-light h-full p-4 md:p-8 flex flex-col gap-6 justify-between">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right not-sr-only absolute top-8 right-8 -rotate-45 stroke-1 -translate-x-1 translate-y-1 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0">
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
        <div className="relative box-content opacity-50 group-hover:opacity-75 transition-opacity">
          <div className="relative h-[33px] w-auto max-w-[145px]">
            <img alt={story.title} decoding="async" className="object-contain object-left" src={story.imgUrl} style={{ position: 'absolute', height: '100%', width: '100%', inset: '0px', color: 'transparent' }} />
          </div>
        </div>
        <p className="text-base text-foreground-lighter">{story.title}</p>
        <div className="absolute z-10 inset-0 w-full h-full pointer-events-none opacity-20"></div>
      </div>
    </div>
  </a>
);

// ==========================================
// 4. KOMPONEN UTAMA (Yang diexport)
// ==========================================
export default function CustomersMarquee() {
  return (
    <div id="customers" className="overflow-hidden pb-16 md:pb-24 font-pertama">
      
      {/* HEADER SECTION */}
      <div className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 pb-8! w-full flex gap-4 justify-between flex-col xl:flex-row xl:items-end">
        <div className="xl:w-1/2">
          <div className="space-y-4">
            <span className="text-foreground-lighter block font-mono text-xs uppercase tracking-widest">Customer Stories</span>
            <h3 className="text-4xl leading-[1.2] mb-4 text-foreground lg:max-w-md">
              <span>Trusted by the world’s</span>
              <span className="text-foreground-light inline"> most innovative companies.</span>
            </h3>
          </div>
          <p className="text-foreground-lighter max-w-3xl text-lg sm:mt-4">
            See how Supabase empowers companies of all sizes to accelerate their growth and streamline their work.
          </p>
        </div>
        
        <div className="flex gap-2">
          <a data-size="tiny" type="button" tabIndex="0" className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border bg-brand-400 dark:bg-brand-500 hover:bg-brand/80 dark:hover:bg-brand/50 text-foreground border-brand-500/75 dark:border-brand/30 hover:border-brand-600 dark:hover:border-brand focus-visible:outline-brand-600 data-[state=open]:bg-brand-400/80 dark:data-[state=open]:bg-brand-500/80 data-[state=open]:outline-brand-600 text-xs px-2.5 py-1 h-[26px]" href="/customers">
            <span className="truncate">View all stories</span>
          </a>
          <a data-size="tiny" type="button" tabIndex="0" className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-hidden transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted hover:bg-selection border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover text-xs px-2.5 py-1 h-[26px]" href="/events">
            <span className="truncate">View events</span>
          </a>
        </div>
      </div>

      {/* MOBILE MARQUEE (Swiper Mockup) */}
      <div className="md:hidden w-full h-[230px]">
        <div className="swiper swiper-initialized swiper-horizontal px-6! w-full h-full overflow-visible swiper-backface-hidden">
          <div className="swiper-wrapper" style={{ transform: 'translate3d(0px, 0px, 0px)' }}>
            
            <div className="swiper-slide swiper-slide-active flex w-full h-full! w-[250px]!" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-[250px]">
                <LogoCard logo={CustomerLogos[0]} />
                <LogoCard logo={CustomerLogos[1]} />
              </div>
            </div>
            
            <div className="swiper-slide swiper-slide-next flex w-full h-full! w-[250px]!" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-[250px]">
                <LogoCard logo={CustomerLogos[2]} />
                <LogoCard logo={CustomerLogos[3]} />
              </div>
            </div>

            <div className="swiper-slide flex h-full! w-full max-w-[450px]" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-full">
                <StoryCard story={CustomerStories[0]} />
              </div>
            </div>

            <div className="swiper-slide flex w-full h-full! w-[250px]!" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-[250px]">
                <LogoCard logo={CustomerLogos[4]} />
                <LogoCard logo={CustomerLogos[5]} />
              </div>
            </div>

            <div className="swiper-slide flex h-full! w-full max-w-[450px]" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-full">
                <StoryCard story={CustomerStories[1]} />
              </div>
            </div>

            <div className="swiper-slide flex w-full h-full! w-[250px]!" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-[250px]">
                <LogoCard logo={CustomerLogos[6]} />
                <LogoCard logo={CustomerLogos[7]} />
              </div>
            </div>

            <div className="swiper-slide flex h-full! w-full max-w-[450px]" style={{ marginRight: '12px' }}>
              <div className="flex flex-col h-full! gap-3 w-full">
                <StoryCard story={CustomerStories[2]} />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* DESKTOP INFINITE MARQUEE (Animated) */}
      {/* Terdapat 2 block marquee identik yang digabungkan untuk animasi infinite seamless */}
      <div className="group/tw-marquee w-full items-stretch h-[300px] min-w-[300px] flex-nowrap mb-16 md:mb-24 lg:mb-24 gap-4 hidden md:flex">
        
        {/* Blok Marquee 1 */}
        <div className="relative left-0 z-10 w-auto h-full flex items-end motion-safe:run motion-safe:animate-[marquee_50000ms_linear_both_infinite] group-hover/tw-marquee:pause will-change-transform transition-transform gap-4">
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[0]} />
            <LogoCard logo={CustomerLogos[1]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[2]} />
            <LogoCard logo={CustomerLogos[3]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[0]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[4]} />
            <LogoCard logo={CustomerLogos[5]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[1]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[6]} />
            <LogoCard logo={CustomerLogos[7]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[2]} />
          </div>
        </div>

        {/* Blok Marquee 2 (Duplikat untuk efek Infinite Scroll) */}
        <div className="relative left-0 z-10 w-auto h-full flex items-end motion-safe:run motion-safe:animate-[marquee_50000ms_linear_both_infinite] group-hover/tw-marquee:pause will-change-transform transition-transform gap-4">
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[0]} />
            <LogoCard logo={CustomerLogos[1]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[2]} />
            <LogoCard logo={CustomerLogos[3]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[0]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[4]} />
            <LogoCard logo={CustomerLogos[5]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[1]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[250px]">
            <LogoCard logo={CustomerLogos[6]} />
            <LogoCard logo={CustomerLogos[7]} />
          </div>
          <div className="flex flex-col h-full! gap-4 w-[450px]">
            <StoryCard story={CustomerStories[2]} />
          </div>
        </div>

      </div>
    </div>
  );
}