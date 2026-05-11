import React, { useState, useEffect } from "react";

export default function AuthButtons() {

  const [starCount, setStarCount] = useState("loading...");

  useEffect(() => {
    // Mengambil data dari API publik GitHub untuk repository Supabase
    fetch("https://api.github.com/repos/supabase/supabase")
      .then((response) => response.json())
      .then((data) => {
        if (data.stargazers_count) {
          // Memformat angka menjadi format ringkas (misal: 102456 menjadi 102K)
          const formattedStars = Intl.NumberFormat("en-US", {
            notation: "compact",
            compactDisplay: "short",
          }).format(data.stargazers_count);
          
          setStarCount(formattedStars);
        }
      })
      .catch((error) => {
        console.error("Gagal mengambil data bintang GitHub:", error);
      });
  }, []);

  return (
    <div className="font-pertama hidden lg:flex items-center gap-2 animate-fade-in delay-300">
      <div className="flex items-center gap-2 transition-opacity opacity-100">
        
        {/* Tombol GitHub */}
        <a
          href="https://github.com/supabase/supabase"
          target="_blank"
          rel="noreferrer"
          className="relative flex justify-center cursor-pointer items-center space-x-2 text-center ease-out duration-200 rounded-md transition-all outline-none focus-visible:outline-4 focus-visible:outline-offset-1 border border-transparent hover:bg-[#292929] text-xs px-2.5 py-1 h-6.5 text-[#b4b4b4] hover:text-[#fafafa]"
        >
          <span className="truncate">
            <span className="flex items-center gap-1">
              <svg
                className="w-6 h-6"
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8.5 2.22168C5.23312 2.22168 2.58496 4.87398 2.58496 8.14677C2.58496 10.7642 4.27962 12.9853 6.63026 13.7684C6.92601 13.8228 7.03366 13.6401 7.03366 13.4827C7.03366 13.3425 7.02893 12.9693 7.02597 12.4754C5.38041 12.8333 5.0332 11.681 5.0332 11.681C4.76465 10.996 4.37663 10.8139 4.37663 10.8139C3.83954 10.4471 4.41744 10.4542 4.41744 10.4542C5.01072 10.4956 5.32303 11.0647 5.32303 11.0647C5.85065 11.9697 6.70774 11.7082 7.04431 11.5568C7.09873 11.1741 7.25134 10.9132 7.42051 10.7654C6.10737 10.6157 4.72621 10.107 4.72621 7.83683C4.72621 7.19031 4.95689 6.66092 5.33486 6.24686C5.27394 6.09721 5.07105 5.49447 5.39283 4.67938C5.39283 4.67938 5.88969 4.51967 7.01947 5.28626C7.502 5.15466 7.99985 5.08763 8.5 5.08692C9.00278 5.08929 9.50851 5.15495 9.98113 5.28626C11.1103 4.51967 11.606 4.67879 11.606 4.67879C11.9289 5.49447 11.7255 6.09721 11.6651 6.24686C12.0437 6.66092 12.2732 7.19031 12.2732 7.83683C12.2732 10.1129 10.8897 10.6139 9.5724 10.7606C9.78475 10.9434 9.97344 11.3048 9.97344 11.8579C9.97344 12.6493 9.96634 13.2887 9.96634 13.4827C9.96634 13.6413 10.0728 13.8258 10.3733 13.7678C11.5512 13.3728 12.5751 12.6175 13.3003 11.6089C14.0256 10.6002 14.4155 9.38912 14.415 8.14677C14.415 4.87398 11.7663 2.22168 8.5 2.22168Z"
                  fill="currentColor"
                ></path>
              </svg>
              {starCount}
            </span>
          </span>
        </a>

        {/* Tombol Sign In */}
        <a
          href="https://supabase.com/dashboard"
          className="relative flex justify-center cursor-pointer items-center space-x-2 text-center ease-out duration-200 rounded-md transition-all outline-none focus-visible:outline-4 focus-visible:outline-offset-1 border-[0.666667px] border-solid border-[#363636] bg-[#242424] hover:border-[#454545] text-white text-xs px-2.5 py-1 h-6.5"
        >
          <span className="truncate">Sign in</span>
        </a>

        {/* Tombol Start your project */}
        <a
          href="https://supabase.com/dashboard/sign-up"
          className="relative flex justify-center cursor-pointer items-center space-x-2 text-center ease-out duration-200 rounded-md transition-all outline-none focus-visible:outline-4 focus-visible:outline-offset-1 border border-[oklab(0.7623_-0.144565_0.0545538/0.3)] bg-[#006239] hover:bg-[oklab(0.7623_-0.144565_0.0545538/0.5)] hover:border-[#3ecf8e] text-white text-xs px-2.5 py-1 h-6.5"
        >
          <span className="truncate">Start your project</span>
        </a>

      </div>
    </div>
  );
}