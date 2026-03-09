"use client";
import React from "react";
import Displaymap from "./component/Displaymap";
import Furnite from "./component/Furnite";
// import Cosmetic from "./cosmetic/Cosmetic";
const page = () => {
  return (
    <div>
      <Displaymap />
      {/* <Cosmetic /> */}
      <Furnite />
    </div>
  );
};

export default page;
