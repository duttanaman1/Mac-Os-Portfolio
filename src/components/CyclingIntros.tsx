import { useState, useEffect } from "react";
import { portfolioData } from "@/lib/portfolioData";
import { TypewriterText } from "@/components/TypewriterText";

export default function CyclingIntro() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false); // fade out
      setTimeout(() => {
        setIndex((i) => (i + 1) % portfolioData.about.intros.length);
        setVisible(true); // fade in
      }, 600); // matches CSS transition duration
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span
      style={{
        transition: "opacity 0.6s ease",
        opacity: visible ? 1 : 0,
      }}
    >
      <TypewriterText text={portfolioData.about.intros[index]} />
    </span>
  );
}
