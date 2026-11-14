'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const clients = [
  { name: "Velora Studio", image: "/framer/images/e851XiBgqX0v5iMKSUeNun5rkE8817.png" },
  { name: "Aster Bloom", image: "/framer/images/gLvlKb6qkmOwLV6G2FDLeYVmWY8817.png" },
  { name: "Morrow Labs", image: "/framer/images/4NbNuLeRuO1dgl2WeQ4uynVrxU8079.png" },
  { name: "Juniper House", image: "/framer/images/aG62tfTGP74a32gjBhjNVPtOI8817.png" },
  { name: "Kairo Works", image: "/framer/images/4i660nh96acd8cfUWnq8leCV0Y7657.png" },
  { name: "Solace Supply", image: "/framer/images/Pi59aIUfHFmKyqKpQmlwWVWf2U8817.png" }
];

const asciiArt = [
  "· · · : : r r # # # # # # # # # # # # # # r r : : · · · · · · · · · · · · ·",
  ": · : : r r # # # # # # # # # # # # # # r r : : · · · · · · · · · · · · · ·",
  "r r # # # # # # # # # # # # # # r r : : : : · · · · · · · · · · · · · : : ·",
  "# # # # # # # # # # # # # # # # r r r r : : : : : : : : : : : : : : : : r :",
  "# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "r r r r : : : : : : r r r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "r r r r : : : : : : r r r r # # # # # # # # # # # # # # # # # # # # # # # #",
  ": : : : · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  ": · : · · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "· · · · · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · : : r r # # # # # # # # # # # # r r r r : : : : : : : : : : : :",
  ": : : : : : r r # # # # # # # # # # # # # # r r r r : : : : : : : : : : : :",
  "r r r r r r # # # # # # # # # # # # # # # # r r r r # # # # # # # # # # # #",
  "r r r r r r # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "# # # # # # # # # # # # # # r r r r : : : : : : : : : : : : : : : : : : : :",
];

export default function AboutSection() {
  const [activeClientName, setActiveClientName] = useState("Morrow Labs");

  const currentClient = clients.find(c => c.name === activeClientName) || clients[2];

  return (
    <section className="about-section" id="about">
      {/* Top Tag */}
      <div className="about-top-tag">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
        <span>ABOUT US</span>
      </div>

      {/* Main Title */}
      <h2 className="about-main-title">
        Ideas with intent, built to perform
      </h2>

      {/* Main Grid Container */}
      <div className="about-grid">
        
        {/* Column 1: ASCII Art Pattern */}
        <div className="about-dots">
          <div className="about-ascii-box">
            {asciiArt.map((line, idx) => (
              <div key={idx} className="about-ascii-line">
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Content (About text + Clients) */}
        <div className="about-content">
          <div className="about-bio-block">
            <h3 className="about-subheading">
              About
            </h3>
            <p className="about-bio-text">
              Promo Partners is a full-service marketing and design agency building standout brands and high-converting digital experiences. We partner with startups and established teams across strategy, brand identity, web design, and motion. From positioning and art direction through design, build, and launch, we turn ambitious ideas into results-driven work that moves the needle.
            </p>
          </div>

          <div className="about-clients-block">
            <h3 className="about-subheading">
              Our Clients
            </h3>
            <div className="about-clients-container">
              <ul className="about-clients-list">
                {clients.map(client => (
                  <li 
                    key={client.name}
                    onMouseEnter={() => setActiveClientName(client.name)}
                    onClick={() => setActiveClientName(client.name)}
                    className={`about-client-item ${activeClientName === client.name ? 'is-active' : ''}`}
                  >
                    {client.name}
                  </li>
                ))}
              </ul>

              {/* Mobile Thumbnail Image (Visible on mobile next to client list) */}
              <div className="about-client-mobile-thumb">
                <Image 
                  src={currentClient.image} 
                  alt={currentClient.name}
                  fill
                  sizes="120px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Desktop Images */}
        <div className="about-images">
          <div className="about-img-box">
            <Image 
              src={currentClient.image} 
              alt={currentClient.name}
              fill
              sizes="280px"
              style={{ objectFit: 'cover' }}
            />
          </div>
          
          <div className="about-img-box about-img-box-secondary">
            <Image 
              src="/framer/images/e851XiBgqX0v5iMKSUeNun5rkE8817.png" 
              alt="Promo Partners Visual"
              fill
              sizes="220px"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
