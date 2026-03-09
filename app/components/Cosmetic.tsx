"use client";

import { useFetchCosmetic } from "@/Api/cosmetic";
import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { Loader2 } from "lucide-react";

interface Props {
  setShowCosmeticModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const CosmeticModal = ({ setShowCosmeticModal }: Props) => {
  const { data: cosmeticData, isLoading, isError } = useFetchCosmetic();

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
        <Loader2 className="text-pink-500 animate-spin" size={40} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
        <div className="text-center bg-slate-900 p-8 rounded-2xl border border-red-500/50">
          <p className="text-white font-bold mb-4">Failed to load locker.</p>
          <button
            onClick={() => setShowCosmeticModal(false)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    );
  }
  const brItems = cosmeticData?.data?.br;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <div
        className="absolute inset-0 bg-[#0a0a0f]/90 backdrop-blur-xl"
        onClick={() => setShowCosmeticModal(false)}
      />

      <div className="relative w-full max-w-7xl h-full max-h-[90vh] flex flex-col shadow-2xl border border-white/10 bg-[#11111a] rounded-3xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
          <div>
            <h1 className="text-2xl md:text-4xl font-black italic tracking-tighter text-white uppercase">
              Locker <span className="text-pink-500">Cosmetics</span>
            </h1>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">
              {brItems?.length || 0} Items Available
            </p>
          </div>
          <button
            onClick={() => setShowCosmeticModal(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
            aria-label="Close modal"
          >
            <IoCloseOutline size={32} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {brItems?.map((item) => (
              <div
                key={item.id}
                className="group relative bg-slate-900/50 border border-white/5 rounded-2xl p-3 hover:border-pink-500/50 transition-all duration-300 hover:bg-slate-800"
              >
                <div className="relative aspect-square mb-3 rounded-xl overflow-hidden bg-gradient-to-b from-white/5 to-transparent">
                  {item.images.icon && (
                    <img
                      src={item.images.icon}
                      alt={item.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  <div className="absolute bottom-1 right-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/60 text-pink-400 border border-pink-500/20 backdrop-blur-sm font-bold">
                      {item.rarity.displayValue}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-bold text-white text-sm truncate uppercase">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                    {item.type?.displayValue || "Cosmetic"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default CosmeticModal;
