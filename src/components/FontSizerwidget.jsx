import { useState } from "react";

function FontSizerwidget() {
  const [fontSize, setFontSize] = useState(20);

  const growText = () => {
    if (fontSize < 100) {
      setFontSize(fontSize + 5);
    }
  };

  const shrinkText = () => {
    if (fontSize > 0) {
      setFontSize(fontSize - 5);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        color: "purple",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "purple" }}>Font Sizer widget</h1>
      <h2
        style={{
          fontSize: `${fontSize}px`,
          color: "purple",
        }}
      >
        We all are Amazing 💫
      </h2>
      <button onClick={growText}>Grow</button>
      <button onClick={shrinkText}>Shrink</button>
    </div>
  );
}

export default FontSizerwidget;
