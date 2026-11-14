'use client';

import { useEffect, useState } from 'react';

export default function IntroAnimation() {
  const [show, setShow] = useState(true);
  const [text, setText] = useState('');
  const fullText = 'PromoPartners';

  useEffect(() => {
    let currentIndex = 0;
    let typingInterval: NodeJS.Timeout;
    
    // Start typing after a short delay to sync with CSS fade-in
    const startDelay = setTimeout(() => {
      typingInterval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, 100);
    }, 400);

    // Unmount after slide-up animation completes (2.8s delay + 0.8s animation)
    const timer = setTimeout(() => setShow(false), 3700);
    
    return () => {
      clearTimeout(startDelay);
      clearInterval(typingInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="intro-overlay">
      <div style={{ textAlign: 'center' }}>
        <div className="intro-brand">{text}</div>
        <div className="intro-sub">Marketing Agency</div>
      </div>
    </div>
  );
}
