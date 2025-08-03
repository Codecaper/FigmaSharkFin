import { useState, useEffect } from "react";
import platinumLogo from "figma:asset/4a2b01dd0703d5d4a9f9e7be7a375c45b517799b.png";
import goldLogo from "figma:asset/12c4eac798c3f9cee03ce891af952d67831d7e25.png";
import copperLogo from "figma:asset/85974689364f808afa246cdcd75f09d8e296970b.png";

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AnimatedLogo({ size = "md", className = "" }: AnimatedLogoProps) {
  const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

  const logos = [
    { src: platinumLogo, alt: "ATROYOUNCE Platinum Logo", metal: "Platinum" },
    { src: goldLogo, alt: "ATROYOUNCE Gold Logo", metal: "Gold" },
    { src: copperLogo, alt: "ATROYOUNCE Copper Logo", metal: "Copper" }
  ];

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-16 h-16"
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogoIndex((prev) => (prev + 1) % logos.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [logos.length]);

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {logos.map((logo, index) => (
        <img
          key={index}
          src={logo.src}
          alt={logo.alt}
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
            index === currentLogoIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}