"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export default function EnquireButton() {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      alert("Call Now: 9149089121 or Email: careermantra.info@gmail.com");
    }
  };

  return (
    <Button
      className="mt-8 w-full md:w-fit bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 px-8 text-lg shadow-xl transition-all duration-300 transform hover:scale-[1.01]"
      onClick={handleClick}
    >
      Enquire Now for Admissions / Details
    </Button>
  );
}
