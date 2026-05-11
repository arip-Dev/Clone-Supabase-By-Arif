import React, { useState } from "react";

// 1. DATABASE KONTEN: Menyimpan semua data untuk ketiga tab
const tabData = [
  {
    id: "table-editor",
    label: "Table Editor",
    video:
      "https://xguihxuzqibwxjnimxev.supabase.co/storage/v1/object/public/videos/marketing/website/supabase-table-editor.webm",
    image: "/images/index/dashboard/supabase-table-editor.png",
    features: [
      {
        text: "Full CRUD",
        url: "/docs/guides/database/tables?queryGroups=database-method&database-method=sql&queryGroups=language&language=js",
      },
      {
        text: "Materialized Views",
        url: "/docs/guides/database/tables?queryGroups=database-method&database-method=sql&queryGroups=language&language=js#materialized-views",
      },
      {
        text: "Foreign Tables",
        url: "/docs/guides/database/tables?queryGroups=database-method&database-method=sql&queryGroups=language&language=js#joining-tables-with-foreign-keys",
      },
      { text: "Partitioned Tables", url: "/docs/guides/database/partitions" },
      {
        text: "Easy as a spreadsheet",
        url: "/docs/guides/database/overview#table-view",
      },
    ],
  },
  {
    id: "sql-editor",
    label: "SQL Editor",
    video:
      "https://xguihxuzqibwxjnimxev.supabase.co/storage/v1/object/public/videos/marketing/website/supabase-sql-editor.webm",
    image: "/images/index/dashboard/supabase-sql-editor.png",
    features: [
      {
        text: "AI SQL Editor",
        url: "/docs/guides/database/overview#the-sql-editor",
      },
      {
        text: "Row Level Security",
        url: "/docs/guides/database/postgres/row-level-security",
      },
      {
        text: "Save time using Templates",
        url: "/docs/guides/database/overview#the-sql-editor",
      },
      {
        text: "Save and reuse Queries",
        url: "/docs/guides/database/overview#the-sql-editor",
      },
    ],
  },
  {
    id: "rls-policies",
    label: "RLS Policies",
    video:
      "https://xguihxuzqibwxjnimxev.supabase.co/storage/v1/object/public/videos/marketing/website/supabase-rls.webm",
    image: "/images/index/dashboard/supabase-rls.png",
    features: [
      {
        text: "Email Logins",
        url: "/docs/guides/auth/auth-email-passwordless",
      },
      {
        text: "Magic Links",
        url: "/docs/guides/auth/auth-email-passwordless?queryGroups=language&language=js#with-magic-link",
      },
      {
        text: "20+ Third-party Logins",
        url: "/docs/guides/auth/social-login#set-up-a-social-provider-with-supabase-auth",
      },
      {
        text: "Custom Access Policies via RLS",
        url: "/docs/guides/database/postgres/row-level-security",
      },
      {
        text: "Password Recovery",
        url: "/docs/guides/auth/passwords?queryGroups=language&language=js#resetting-a-password",
      },
    ],
  },
];

export default function DashboardFeature() {
  // 2. STATE REACT: Mengatur tab mana yang sedang terbuka (Default: table-editor)
  const [activeTab, setActiveTab] = useState("table-editor");

  // Mengambil data spesifik berdasarkan tab yang sedang di-klik
  const currentTabData = tabData.find((tab) => tab.id === activeTab);

  return (
    <div
      id="dashboard"
      className="font-pertama sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 text-center"
    >
      {/* --- Heading --- */}
      <h3 className="mb-8 text-2xl md:text-4xl max-w-[300px] sm:max-w-none mx-auto text-foreground-lighter">
        <span className="text-foreground">
          Stay productive and manage your app
        </span>
        <br className="hidden sm:block" /> without leaving the dashboard
      </h3>

      <div className="relative flex flex-col gap-8 lg:gap-12 items-center">
        <div className="absolute top-[-500px] not-sr-only"></div>

        {/* --- 3. TOMBOL TAB (Otomatis dibuat dari Array) --- */}
        <div
          className="relative w-full col-span-full flex justify-center gap-2 text-foreground"
          role="tablist"
        >
          {tabData.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)} // Perintah untuk mengubah State saat diklik
                aria-selected={isActive}
                role="tab"
                className={`cursor-pointer py-1.5 px-3 lg:py-2 lg:px-8 border rounded-full bg-alternative text-sm transition-all hover:border-foreground-lighter hover:text-foreground ${
                  isActive
                    ? "opacity-100 border-foreground!"
                    : "opacity-80 border-foreground/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* --- 4. DAFTAR LINK / FITUR --- */}
        {/* Daftar ini akan berubah isinya secara instan saat tombol diklik */}
        <ul className="position order-last lg:order-2 w-ful flex flex-wrap items-center gap-x-8 gap-y-4 lg:gap-8 justify-center text-center mx-auto z-30 transition-opacity duration-300">
          {currentTabData.features.map((feature, index) => (
            <li key={index}>
              <a
                className="group cursor-pointer flex items-center gap-2 text-sm whitespace-nowrap text-foreground-light hover:text-foreground transition-colors hover:underline"
                href={feature.url}
              >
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
                  className="lucide lucide-check stroke-2 w-4"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <span>{feature.text}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* --- 5. MOCKUP VIDEO DASHBOARD --- */}
        <div className="relative rounded-2xl shadow-lg p-2 h-full border flex flex-col overflow-hidden lg:order-last bg-default w-full max-w-6xl mx-auto">
          {/* Titik kontrol jendela ala macOS */}
          <div className="w-full px-2 pt-1 pb-3 relative flex items-center gap-1.5 lg:gap-2">
            <div className="w-2 h-2 bg-border rounded-full"></div>
            <div className="w-2 h-2 bg-border rounded-full"></div>
            <div className="w-2 h-2 bg-border rounded-full"></div>
          </div>

          <div className="h-full w-full aspect-video border overflow-hidden rounded-lg">
            <div
              className="relative w-full max-w-full h-full"
              style={{ opacity: 1 }}
            >
              <div className="relative h-full w-full">
                {/* RAHASIA PENTING: Penambahan atribut `key={currentTabData.video}` 
                  memaksa browser untuk memutar video dari awal setiap kali Anda berpindah tab.
                */}
                <video
                  key={currentTabData.video}
                  className="relative z-10 block w-full h-full reduce-motion:hidden"
                  height="100%"
                  width="100%"
                  loop
                  autoPlay
                  muted /* Wajib ada 'muted' agar browser mengizinkan autoplay */
                  playsInline
                  poster={`https://supabase.com${currentTabData.image}`} // URL Absolute agar gambar tidak rusak di Localhost
                >
                  <source src={currentTabData.video} type="video/webm" />
                </video>

                {/* Fallback Image jika video gagal dimuat */}
                <img
                  alt={`Supabase dashboard ${currentTabData.label}`}
                  loading="lazy"
                  width="1920"
                  height="1080"
                  decoding="async"
                  data-nimg="1"
                  className="reduce-motion:block relative z-0 overflow-hidden"
                  srcSet={`https://supabase.com${currentTabData.image}&w=1920&q=75 1x, https://supabase.com${currentTabData.image}&w=3840&q=75 2x`}
                  src={`https://supabase.com${currentTabData.image}&w=3840&q=75`}
                  style={{ color: "transparent" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
