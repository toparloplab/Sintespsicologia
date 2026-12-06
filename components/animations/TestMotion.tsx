"use client";

import { motion } from "motion/react";

export default function TestMotion() {
  return (
    <div style={{ padding: "40px", background: "#F3EBDD" }}>
      <h2 style={{ color: "#075B55" }}>
        PRUEBA DE MOTION
      </h2>

      <button
  onClick={() => alert("JavaScript funciona")}
  style={{
    marginTop: "20px",
    padding: "12px 20px",
    background: "#075B55",
    color: "white",
    border: "none",
    borderRadius: "10px",
  }}
>
  Probar JavaScript
</button>

      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 2 }}
        style={{
          width: "150px",
          height: "100px",
          backgroundColor: "#075B55",
          borderRadius: "20px",
        }}
      />
    </div>
    
  );
}

