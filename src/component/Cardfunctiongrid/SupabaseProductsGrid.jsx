import React from "react";
import DatabaseCard from "./DatabaseCard";
import AuthCard from "./AuthCard";
import EdgeFunctionsCard from "./EdgeFunctionsCard";
import StorageCard from "./StorageCard";
import RealtimeCard from "./RealtimeCard";
import VectorCard from "./VectorCard";
import DataApisCard from "./DataApisCard";

export default function SupabaseProductsGrid() {
  return (
    <div className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 pt-0! grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-4 xl:gap-3 2xl:gap-6 md:grid-cols-12">
      {/* CSS Khusus untuk animasi Marquee (Hanya perlu di-load sekali di komponen induk) */}
      <style>
        {`
          /* Animasi Data APIs */
          @keyframes marqueeRight {
            0% { transform: translateX(-66.666%); }
            100% { transform: translateX(0%); }
          }
          .marquee-container-data {
            width: 300%;
            animation: marqueeRight 30s linear infinite;
            animation-play-state: paused;
          }
          .group:hover .marquee-container-data {
            animation-play-state: running;
          }

          /* Animasi Storage (Bergerak ke Kanan) */
          @keyframes slideRightStorage {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
          }
          .animate-slide-right {
            display: flex;
            width: max-content;
            animation: slideRightStorage 40s linear infinite;
          }
          .animate-slide-right:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Render Sub-Komponen */}
      <DatabaseCard />
      <AuthCard />
      <EdgeFunctionsCard />
      <StorageCard />
      <RealtimeCard />
      <VectorCard />
      <DataApisCard />

      {/* Footer Text */}
      <p className="text-xl sm:text-2xl text-foreground-lighter col-span-full tracking-[-.01rem]">
        <span className="text-foreground">Use one or all.</span> Best of breed products. Integrated as a platform.
      </p>
    </div>
  );
}