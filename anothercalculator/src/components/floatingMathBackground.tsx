import React, { useState, useEffect } from "react";

interface MathSymbol {
  id: number;
  symbol: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

const FloatingMathBackground: React.FC = () => {
  const [mathSymbols, setMathSymbols] = useState<MathSymbol[]>([]);

  // Array of math symbols to use
  const symbols = [
    "∑",
    "∫",
    "∆",
    "∇",
    "∞",
    "π",
    "α",
    "β",
    "γ",
    "δ",
    "ε",
    "ζ",
    "η",
    "θ",
    "λ",
    "μ",
    "ρ",
    "σ",
    "τ",
    "φ",
    "χ",
    "ψ",
    "ω",
    "∂",
    "∃",
    "∀",
    "∈",
    "∉",
    "∅",
    "∪",
    "∩",
    "⊂",
    "⊃",
    "⊆",
    "⊇",
    "≤",
    "≥",
    "≠",
    "≈",
    "≡",
    "∝",
    "⊥",
    "∠",
    "°",
    "√",
    "∛",
    "∜",
    "±",
    "∓",
    "×",
    "÷",
    "∘",
    "∙",
    "⋅",
    "∏",
    "∐",
    "⊕",
    "⊖",
    "⊗",
    "⊘",
    "⊙",
    "⊚",
    "⊛",
    "ℕ",
    "ℤ",
    "ℚ",
    "ℝ",
    "ℂ",
    "ℍ",
    "℘",
    "ℜ",
    "ℑ",
    "⟨",
    "⟩",
    "‖",
    "⊤",
    "⊥",
    "⊢",
    "⊣",
    "⊨",
    "⊩",
  ];

  const generateMathSymbols = () => {
    const newSymbols: MathSymbol[] = [];
    const symbolCount = 50; // Reduced for better performance

    for (let i = 0; i < symbolCount; i++) {
      newSymbols.push({
        id: i,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        x: Math.random() * 100, // Percentage
        y: Math.random() * 100, // Percentage
        size: Math.random() * 1.5 + 0.8, // Random size between 0.8rem and 2.3rem
        opacity: Math.random() * 0.7 + 0.3, // Random opacity between 0.3 and 1
        duration: Math.random() * 20 + 15, // Animation duration between 15-35 seconds
        delay: Math.random() * 20, // Random delay up to 20 seconds
      });
    }

    setMathSymbols(newSymbols);
  };

  useEffect(() => {
    generateMathSymbols();
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Night sky gradient background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(180deg, #1e1b4b 0%, #581c87 50%, #0f172a 100%)",
        }}
      />

      {/* Math symbols */}
      {mathSymbols.map((symbol) => (
        <div
          key={symbol.id}
          style={{
            position: "absolute",
            left: `${symbol.x}%`,
            top: `${symbol.y}%`,
            fontSize: `${symbol.size}rem`,
            color: "white",
            fontFamily: "serif",
            userSelect: "none",
            opacity: symbol.opacity,
            animation: `float-${symbol.id} ${
              symbol.duration
            }s ease-in-out infinite ${symbol.delay}s, twinkle-${
              symbol.id
            } 3s ease-in-out infinite ${symbol.delay * 0.5}s`,
          }}
        >
          {symbol.symbol}
        </div>
      ))}

      {/* CSS Animations */}
      <style>
        {mathSymbols
          .map(
            (symbol) => `
          @keyframes float-${symbol.id} {
            0%, 100% {
              transform: translateY(0px) translateX(0px) rotate(0deg);
            }
            25% {
              transform: translateY(-20px) translateX(10px) rotate(90deg);
            }
            50% {
              transform: translateY(-10px) translateX(-15px) rotate(180deg);
            }
            75% {
              transform: translateY(-30px) translateX(5px) rotate(270deg);
            }
          }
          
          @keyframes twinkle-${symbol.id} {
            0%, 100% {
              opacity: ${symbol.opacity};
              filter: brightness(1);
            }
            50% {
              opacity: ${symbol.opacity * 0.4};
              filter: brightness(1.5);
            }
          }
        `
          )
          .join("")}
      </style>
    </div>
  );
};

export default FloatingMathBackground;
