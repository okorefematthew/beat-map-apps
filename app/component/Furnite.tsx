"use client";

import React, { useState } from "react";
import {
  Play,
  Download,
  Star,
  Users,
  Music,
  Loader2,
  Link,
} from "lucide-react";
import { useFetchFurnite } from "@/Api/axios";
import CosmeticModal from "../components/Cosmetic";

const Furnite = () => {
  const { data: Datafurnite, isLoading, isError } = useFetchFurnite();
  const [showcosmeticModal, setShowCosmeticModal] = useState(false);

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center gap-4">
        <Loader2 className="text-pink-500 animate-spin" size={48} />
        <p className="text-slate-400 font-medium animate-pulse">
          Syncing Beatmaps...
        </p>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <p className="text-red-400">
          Failed to load maps. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 p-8 font-sans">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-10 flex flex-col md:flex-row justify-between items-center md:items-end border-b border-white/10 pb-6 gap-6">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Beatmap <span className="text-pink-500">Explorer</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Select a map to begin your rhythm session
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 flex items-center gap-2">
            <Music size={16} className="text-pink-500" />
            <span className="text-xs font-bold uppercase">
              {Datafurnite?.data?.length || 0} Maps Loaded
            </span>
          </div>

          <button
            className="px-6 py-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold transition-all active:scale-95 shadow-lg shadow-pink-600/20"
            onClick={() => setShowCosmeticModal(true)}
          >
            COSMETIC
          </button>
        </div>
      </div>

      <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {Datafurnite?.data?.map((kyt) => (
          <div
            key={kyt.id || kyt.name}
            className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-pink-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
          >
            <div className="relative h-40 overflow-hidden">
              <img
                src={
                  kyt?.images?.showcase ||
                  kyt?.images?.missionIcon ||
                  "https://via.placeholder.com"
                }
                alt={kyt?.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

              <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                <div className="bg-pink-500 p-4 rounded-full shadow-xl shadow-pink-900/40 transform scale-90 group-hover:scale-100 transition-transform">
                  <Play fill="white" className="text-white ml-1" size={24} />
                </div>
              </button>
            </div>

            <div className="p-5">
              <h3
                className="text-lg font-bold text-white truncate mb-1"
                title={kyt?.name}
              >
                {kyt?.name || "Unknown Beatmap"}
              </h3>

              <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                <div className="flex items-center gap-1">
                  <Users size={14} className="text-blue-400" />
                  <span>{kyt?.maxPlayers || 0} Players</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{kyt?.isTournament ? "Pro" : "4.5 Stars"}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-lg text-xs font-bold transition-colors">
                  PREVIEW
                </button>

                <a
                  href={`https://www.fortnite.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    title="Download Map Data"
                    className="bg-pink-600/10 hover:bg-pink-600 text-pink-500 hover:text-white p-2 rounded-lg transition-all border border-pink-500/20 active:scale-95"
                  >
                    <Download size={18} />
                  </button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showcosmeticModal && (
        <CosmeticModal setShowCosmeticModal={setShowCosmeticModal} />
      )}
    </div>
  );
};

export default Furnite;
