// "use client";
// import { useFetchCosmetic } from "@/Api/cosmetic";
// import React from "react";

// const Cosmetic = () => {
//   const { data: cosmeticData, isLoading, isError } = useFetchCosmetic();

//   if (isLoading) return <div>Loading items...</div>;
//   if (isError) return <div>Failed to load cosmetics.</div>;

//   // Access the specific category from your RootObject interfaces
//   const brItems = cosmeticData?.data?.br;

//   return (
//     <div className="p-4 bg-[#05053f] text-white text-center">
//       <h1 className="  mb-4 text-pink-500 font-bold text-4xl">
//         BATTLE ROYALE COSMETIC
//       </h1>
//       <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
//         {brItems?.map((item) => (
//           <div key={item.id} className="border p-2 rounded border-white">
//             {/* item now has full IntelliSense based on your Br interface */}

//             {item.images.icon && (
//               <img
//                 src={item.images.icon}
//                 alt={item.name}
//                 className="w-full h-auto"
//               />
//             )}
//             <div>
//               <p className="font-semibold ">{item.name}</p>
//               <p className="text-sm  text-white text-center">
//                 {item.rarity.displayValue}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Cosmetic;
