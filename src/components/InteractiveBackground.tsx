"use client";

import React from "react";

export default function InteractiveBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" style={{ backgroundColor: '#e3dcce' }}>
      <div 
        className="absolute inset-[-50%] opacity-[0.15]"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)",
          animation: "driftLines 3s linear infinite",
        }}
      />
      <style>{`
        @keyframes driftLines {
          0% {
            transform: translate(0, 0);
          }
          100% {
            /* 60px spacing at 135deg means X and Y shifts of ~42.42px */
            transform: translate(42.42px, -42.42px);
          }
        }
      `}</style>
    </div>
  );
}
