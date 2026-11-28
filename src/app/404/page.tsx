import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return (
    <main style={{padding: 40, fontFamily: "Inter, ui-sans-serif, system-ui"}}>
      <h1 style={{fontSize: 96, margin: 0}}>404</h1>
      <p style={{fontSize: 18, marginTop: 8}}>This page could not be found.</p>
    </main>
  );
}
