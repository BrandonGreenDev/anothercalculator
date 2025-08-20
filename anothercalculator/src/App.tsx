import React from "react";

import Calculator from "./components/Calculator";
import FloatingMathBackground from "./components/floatingMathBackground";

function App() {
  return (
    <div
      className="relative min-h-screen w-full"
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      <FloatingMathBackground />
      <div
        className="relative z-10 p-8"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Calculator />
      </div>
    </div>
  );
}

export default App;
