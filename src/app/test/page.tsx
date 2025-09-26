"use client";

import { useState } from "react";

export default function TestPage() {
  const [value, setValue] = useState("");

  console.log("🟢 TEST SAYFASI - Value:", value);

  return (
    <div style={{ padding: "50px" }}>
      <h1>🔧 INPUT TEST SAYFASI</h1>

      {/* TEST 1: Basit Input */}
      <div style={{ margin: "20px 0" }}>
        <h3>Test 1: Basit Input</h3>
        <input
          type="text"
          value={value}
          onChange={(e) => {
            console.log("⌨️ TEST INPUT DEĞİŞTİ:", e.target.value);
            setValue(e.target.value);
          }}
          style={{ padding: "10px", border: "2px solid blue", width: "300px" }}
        />
        <p>Değer: "{value}"</p>
      </div>

      {/* TEST 2: Farklı Input */}
      <div style={{ margin: "20px 0" }}>
        <h3>Test 2: Textarea</h3>
        <textarea
          value={value}
          onChange={(e) => {
            console.log("⌨️ TEST TEXTAREA DEĞİŞTİ:", e.target.value);
            setValue(e.target.value);
          }}
          style={{ padding: "10px", border: "2px solid green", width: "300px" }}
        />
      </div>

      {/* TEST 3: Buton */}
      <div style={{ margin: "20px 0" }}>
        <h3>Test 3: Buton</h3>
        <button
          onClick={() => console.log("🖱️ BUTON TIKLANDI")}
          style={{ padding: "10px", background: "red", color: "white" }}
        >
          Beni Tıkla
        </button>
      </div>
    </div>
  );
}
