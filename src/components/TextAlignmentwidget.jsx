import { useState } from "react";

function TextAlignmentwidget() {
  const [textAlignment, setTextAlignment] = useState("center");

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        color: "purple",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "purple" }}>Text Alignment widget</h1>
      <h2 style={{ color: "purple", textAlign: textAlignment }}>
        We all are Amazing 💫
      </h2>
      <button onClick={() => setTextAlignment("left")}>left</button>
      <button onClick={() => setTextAlignment("center")}>center</button>
      <button onClick={() => setTextAlignment("right")}>right</button>
    </div>
  );
}

export default TextAlignmentwidget;
