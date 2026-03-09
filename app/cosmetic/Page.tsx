"use client";
import { useFetchCosmetic } from "@/Api/cosmetic";
import React from "react";

const Cosmetic = () => {
  const { data: cosmeticData, isLoading, isError } = useFetchCosmetic();

  if (isLoading) return <div>Loading items...</div>;
  if (isError) return <div>Failed to load cosmetics.</div>;

  // Access the specific category from your RootObject interfaces
  const brItems = cosmeticData?.data?.br;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Battle Royale Cosmetics</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brItems?.map((item) => (
          <div key={item.id} className="border p-2 rounded">
            {/* item now has full IntelliSense based on your Br interface */}
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-gray-500">{item.rarity.displayValue}</p>
            {item.images.icon && (
              <img
                src={item.images.icon}
                alt={item.name}
                className="w-full h-auto"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cosmetic;
