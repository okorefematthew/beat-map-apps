"use client";
import React, { useState } from "react";
import { useFetchFurnitemap } from "@/Api/Map";
import {
  Calendar,
  Map as MapIcon,
  Loader2,
  Maximize,
  Link,
} from "lucide-react";
import CosmeticModal from "../components/Cosmetic";

const Displaymap = () => {
  const { data: Datamap, isLoading: isMapLoading } = useFetchFurnitemap();
  const [showcosmeticModal, setShowCosmeticModal] = useState(false);
  const handleCloseCosmeticModal = () => {
    setShowCosmeticModal(false);
  };

  if (isMapLoading)
    return (
      <div className="h-[750px] w-full flex items-center justify-center bg-slate-900/20 rounded-[3rem] border border-white/5 shadow-2xl">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-pink-500" size={48} />
          <span className="text-xs font-black uppercase tracking-widest text-slate-500">
            Syncing Satellite Data
          </span>
        </div>
      </div>
    );

  return (
    <div className="w-full mb-16 ">
      <div className="relative h-[750px] w-full  overflow-hidden border border-white/10 group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <img
          src={
            Datamap?.data?.images?.pois ||
            Datamap?.data?.images?.blank ||
            "https://via.placeholder.com"
          }
          alt="Current Game Map"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2000ms] ease-out"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#0a0a0f]/20" />

        <div className="absolute top-10 right-10 flex items-center gap-4">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono text-white/50 uppercase tracking-tighter">
            <span className="text-emerald-400">●</span> HQ_RENDER_4K
          </div>

          <span className="p- hover:bg-white/10 text-white transition-all flex font-bold  rounded-3xl  px-4  gap-2">
            <button
              className="flex"
              onClick={() => {
                setShowCosmeticModal(true);
              }}
            >
              <Maximize size={18} className="flex mt-1" />
              {/* COSMETIC */}
            </button>
          </span>
        </div>

        <div className="absolute inset-0 p-12 lg:p-20 flex flex-col justify-end">
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex items-center gap-3 text-pink-500 mb-6">
              <div className="p-3 bg-pink-500/20 rounded-2xl backdrop-blur-2xl border border-pink-500/30">
                <MapIcon size={32} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-[0.5em] uppercase text-pink-400">
                  Tactical Satellite
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic">
                  Live Feed // Grid Sector 4G
                </span>
              </div>
            </div>

            <h2 className="text-7xl lg:text-[10rem] font-black text-white italic uppercase tracking-tighter leading-[0.8] mb-8 select-none">
              Island <br />
              <span className="text-pink-500 drop-shadow-[0_0_30px_rgba(236,72,153,0.6)]">
                Status
              </span>
            </h2>

            <div className="flex flex-wrap gap-6 mt-4">
              <div className="bg-white/5 backdrop-blur-2xl px-8 py-4 rounded-3xl border border-white/10 flex items-center gap-4 group/tag hover:bg-white/10 transition-all hover:translate-y-[-4px]">
                <Calendar size={24} className="text-blue-400" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    Global Rotation
                  </span>
                  <span className="text-xl font-black uppercase text-white tracking-tight">
                    {Datamap?.data?.allNames?.[0] || "Chapter 5 / Season 2"}
                  </span>
                </div>
              </div>

              <div className="bg-emerald-500/10 backdrop-blur-2xl px-8 py-4 rounded-3xl border border-emerald-500/20 flex items-center gap-4">
                <div className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-emerald-400/50 font-bold uppercase tracking-widest">
                    Network Status
                  </span>
                  <span className="text-xl font-black uppercase text-emerald-400">
                    Operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {showcosmeticModal && (
            <CosmeticModal setShowCosmeticModal={setShowCosmeticModal} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Displaymap;
