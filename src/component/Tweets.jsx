import React from 'react';

// 1. Data semua Tweet
const tweets = [
  {
    handle: "nerdburn",
    image: "%2Fimages%2Ftwitter-profiles%2F66VSV9Mm_400x400.png",
    url: "https://twitter.com/nerdburn/status/1356857261495214085",
    text: "It’s fun, feels lightweight, and really quick to spin up user auth and a few tables. Almost too easy! Highly recommend.",
    hideOnMobile: false,
  },
  {
    handle: "patrickc",
    image: "%2Fimages%2Ftwitter-profiles%2F_iAaSUQf_400x400.jpg",
    url: "https://x.com/patrickc/status/1979157875600617913",
    text: "Very impressed by @supabase's growth. For new startups, they seem to have gone from \"promising\" to \"standard\" in remarkably short order.",
    hideOnMobile: false,
  },
  {
    handle: "Aliahsan_sfv",
    image: "%2Fimages%2Ftwitter-profiles%2F2SQwtv8c_400x400.jpg",
    url: "https://x.com/Aliahsan_sfv/status/1967167095894098210",
    text: "Okay, I finally tried Supabase today and wow... why did I wait so long? 😅 Went from 'how do I even start' to having auth + database + real-time updates working in like 20 minutes. Sometimes the hype is actually justified! #Supabase",
    hideOnMobile: false,
  },
  {
    handle: "yatsiv_yuriy",
    image: "%2Fimages%2Ftwitter-profiles%2FY1swF6ef_400x400.jpg",
    url: "https://x.com/yatsiv_yuriy/status/1979182362480071162",
    text: "Supabase is the best product experience I've had in years.\nNot just tech - taste.\nFrom docs to latency to the URL structure that makes you think \"oh, that's obvious\"\nFeels like every other platform should study how they built it\n@supabase I love you",
    hideOnMobile: false,
  },
  {
    handle: "adeelibr",
    image: "%2Fimages%2Ftwitter-profiles%2Fk0aPYRHF_400x400.jpg",
    url: "https://x.com/adeelibr/status/1981356783818985774",
    text: "@supabase shout out, their MCP is awesome. It's helping me create better row securities and telling me best practises for setting up a supabase app",
    hideOnMobile: false,
  },
  {
    handle: "TyronBache",
    image: "%2Fimages%2Ftwitter-profiles%2F89h9ROOs_400x400.jpg",
    url: "https://x.com/TyronBache/status/1924425289959928039",
    text: "Really impressed with @supabase's Assistant.\n\nIt has helped me troubleshoot and solve complex CORS Configuration issues on Pinger.",
    hideOnMobile: false,
  },
  {
    handle: "MinimEditor",
    image: "%2Fimages%2Ftwitter-profiles%2F5KvPPRZz_400x400.jpg",
    url: "https://x.com/MinimEditor/status/1954422981708722372",
    text: "I’ve always used Supabase just as a database.\n\nYesterday, I helped debug a founder’s vibe-coding project built with React + React Router — no backend server.\nThe “backend” was entirely Supabase Edge Functions as the API.\nFirst time using Supabase this way.\nImpressive.",
    hideOnMobile: false,
  },
  {
    handle: "orlandopedro_",
    image: "%2Fimages%2Ftwitter-profiles%2FJwLEqyeo_400x400.jpg",
    url: "https://x.com/orlandopedro_/status/1958618806143578336",
    text: "Love @supabase custom domains\n\nmakes the auth so much better",
    hideOnMobile: false,
  },
  {
    handle: "sdusteric",
    image: "%2Fimages%2Ftwitter-profiles%2FFQsUZJMC_400x400.jpg",
    url: "https://x.com/sdusteric/status/1957703488470921550",
    text: "Loving #Supabase MCP. Claude Code would not only plan what data we should save but also figure out a migration script by checking what the schema looks like on Supabase via MCP.",
    hideOnMobile: false,
  },
  {
    handle: "SteinlageScott",
    image: "%2Fimages%2Ftwitter-profiles%2FnbmmwDll_400x400.jpg",
    url: "https://x.com/SteinlageScott/status/1958603243401183701",
    text: "I love @supabase's built-in Advisors. The security and performance linters improve everything and boost my confidence in what I'm building!",
    hideOnMobile: false,
  },
  {
    handle: "BowTiedQilin",
    image: "%2Fimages%2Ftwitter-profiles%2FZmOmQeTl_400x400.jpg",
    url: "https://x.com/BowTiedQilin/status/1497602628410388480",
    text: "Working with @supabase has been one of the best dev experiences I've had lately.\n\nIncredibly easy to set up, great documentation, and so many fewer hoops to jump through than the competition.\n\nI definitely plan to use it on any and all future projects.",
    hideOnMobile: false,
  },
  {
    handle: "adm_lawson",
    image: "%2Fimages%2Ftwitter-profiles%2FI5pY1PAA_400x400.jpg",
    url: "https://x.com/adm_lawson/status/1958216298309066887",
    text: "Love supabse edge functions. Cursor+Supabase+MCP+Docker desktop is all I need",
    hideOnMobile: false,
  },
  {
    handle: "gokul_i",
    image: "%2Fimages%2Ftwitter-profiles%2FEtC0mhne_400x400.jpg",
    url: "https://x.com/gokul_i/status/1958880167889133811",
    text: "First time running @supabase in local. It just works. Very good DX imo.",
    hideOnMobile: false,
  },
  {
    handle: "dadooos_",
    image: "%2Fimages%2Ftwitter-profiles%2FT42R9GFf_400x400.jpg",
    url: "https://x.com/dadooos_/status/1947924753618243663",
    text: "Run supabase locally and just wow in silence! I am impressed! This is the kind of tooling I would want for my team.",
    hideOnMobile: true,
  },
  {
    handle: "Rodrigo66799141",
    image: "%2Fimages%2Ftwitter-profiles%2FukFtCkww_400x400.jpg",
    url: "https://x.com/Rodrigo66799141/status/1959246083957100851",
    text: "After a week of diving deep into Supabase for my new SaaS project, I'm really impressed with its Auth and RLS features. It makes security much simpler for solo founders. #buildinpublic #SaaS",
    hideOnMobile: true,
  },
  {
    handle: "xthemadgeniusx",
    image: "%2Fimages%2Ftwitter-profiles%2FXE8Oyngj_400x400.jpg",
    url: "https://x.com/xthemadgeniusx/status/1960049950110384250",
    text: "Lately been using Supabase over AWS/ GCP for products to save on costs and rapid builds(Vibe Code) that do not need all the Infra and the hefty costs that come with AWS/ GCP out the door. Great solution overall.",
    hideOnMobile: true,
  },
  {
    handle: "pontusab",
    image: "%2Fimages%2Ftwitter-profiles%2FJwLEqyeo_400x400.jpg",
    url: "https://x.com/pontusab/status/1958603243401183701",
    text: "I love everything about Supabase.",
    hideOnMobile: true,
  },
  {
    handle: "viratt_mankali",
    image: "%2Fimages%2Ftwitter-profiles%2FGtrVV2dD_400x400.jpg",
    url: "https://x.com/viratt_mankali/status/1963290133421240591",
    text: "Love how Supabase makes full stack features this easy. Using it with Next.js and loving the experience!",
    hideOnMobile: true,
  }
];

// 2. Komponen Desain 1 Kartu Tweet (Ditambah h-full agar tinggi kartu sejajar di Mobile)
const TweetCard = ({ handle, image, text, url, wrapperClass = "" }) => (
  <a target="_blank" rel="noopener noreferrer" className={`font-pertama mb-4 z-0 break-inside-avoid-column block ${wrapperClass}`} href={url}>
    <div className="bg-background-surface-75 border border-border group-hover/tweet-card:border-foreground-muted transition-colors rounded-2xl p-6 drop-shadow-xs h-full">
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 overflow-hidden rounded-full border border-control shrink-0">
            <img
              alt={`@${handle} twitter image`}
              loading="lazy"
              width={64}
              height={64}
              decoding="async"
              className="object-cover w-full h-full"
              src={`https://supabase.com/_next/image?url=${image}&w=128&q=75`}
            />
          </div>
          <p className="text-foreground text-sm font-medium truncate">@{handle}</p>
          
          <div className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black">
            <svg className="h-[12px] w-[12px]" fill="white" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
        </div>
      </div>
      <p className="text-foreground-lighter mt-3 text-base whitespace-pre-line">{text}</p>
    </div>
  </a>
);

// 3. Komponen Utama
export default function TestimonialMarquee() {
  return (
    <div className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 relative w-full px-0! lg:px-16! xl:px-0! pb-0! mb-16 md:mb-12 lg:mb-12 pt-6! max-w-[1400px]">
      
      {/* Definisi Animasi CSS */}
      <style>
        {`
          /* Sembunyikan scrollbar untuk mode mobile agar lebih bersih */
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }

          /* Animasi Marquee Vertikal (Bergerak ke atas) untuk Desktop */
          @keyframes marqueeVertical {
            0% { transform: translateY(0%); }
            100% { transform: translateY(-50%); }
          }
          .animate-marquee-vertical {
            animation: marqueeVertical 40s linear infinite;
          }
        `}
      </style>

      {/* --- MODE MOBILE (Memakai Native Tailwind CSS Scroll Snap) --- */}
      {/* 
        Perubahan: 
        1. Menghapus class `swiper` yang membutuhkan JS.
        2. Menggunakan `flex overflow-x-auto` agar menyamping dan bisa di-scroll.
        3. Menambahkan `snap-x snap-mandatory` agar kartu otomatis pas di tengah layar saat di-swipe.
        4. Menentukan ukuran spesifik kartu `w-[85vw]` agar lebarnya proporsional di HP. 
      */}
      <div className="lg:hidden w-full overflow-hidden pb-4">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 hide-scrollbar">
          {tweets.slice(0, 13).map((tweet, i) => (
            <div key={`mobile-${i}`} className="w-[85vw] sm:w-[350px] shrink-0 snap-center flex items-stretch">
              <TweetCard {...tweet} wrapperClass="group w-full h-full" />
            </div>
          ))}
        </div>
      </div>

      {/* --- MODE DESKTOP (Memakai Animasi CSS Vertikal) --- */}
      <div className="group overflow-hidden relative transition-all max-h-[500px] w-auto flex-nowrap hidden lg:flex">
        
        {/* Lajur 1 (Track Kiri) */}
        {/* Perubahan: Mengganti class animasi bawaan dengan `animate-marquee-vertical` yang kita buat di <style> */}
        <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 xl:columns-5 gap-4 h-fit pr-4 w-screen min-w-[900px] xl:min-w-[1600px] max-w-[1600px] animate-marquee-vertical group-hover:pause motion-reduce:animate-none motion-reduce:will-change-none will-change-transform transition-transform">
          {tweets.map((tweet, i) => (
            <TweetCard 
              key={`track1-${i}`} 
              {...tweet} 
              wrapperClass={`group/tweet-card min-w-[200px] ${tweet.hideOnMobile ? 'hidden md:block' : 'block'}`} 
            />
          ))}
          {/* Duplicate set of tweets to make the infinite loop smooth */}
          {tweets.map((tweet, i) => (
            <TweetCard 
              key={`track1-dup-${i}`} 
              {...tweet} 
              wrapperClass={`group/tweet-card min-w-[200px] ${tweet.hideOnMobile ? 'hidden md:block' : 'block'}`} 
            />
          ))}
        </div>

        {/* Lajur 2 (Track Kanan untuk layar sangat lebar) */}
        <div className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 xl:columns-5 gap-4 h-fit pr-4 w-screen min-w-[900px] xl:min-w-[1600px] max-w-[1600px] animate-marquee-vertical group-hover:pause motion-reduce:animate-none motion-reduce:will-change-none will-change-transform transition-transform">
          {tweets.map((tweet, i) => (
            <TweetCard 
              key={`track2-${i}`} 
              {...tweet} 
              wrapperClass={`group/tweet-card min-w-[200px] ${tweet.hideOnMobile ? 'hidden md:block' : 'block'}`} 
            />
          ))}
          {/* Duplicate set of tweets to make the infinite loop smooth */}
          {tweets.map((tweet, i) => (
            <TweetCard 
              key={`track2-dup-${i}`} 
              {...tweet} 
              wrapperClass={`group/tweet-card min-w-[200px] ${tweet.hideOnMobile ? 'hidden md:block' : 'block'}`} 
            />
          ))}
        </div>

        {/* Overlay Efek Pudar di Bawah */}
        <div className="absolute pointer-events-none w-full h-full max-h-[400px] lg:max-h-none inset-0 top-auto lg:bg-[radial-gradient(50%_100%_at_50%_0,transparent_0%,transparent_50%,hsl(var(--background-default))_100%)]"></div>
      
      </div>
    </div>
  );
}