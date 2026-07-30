import { useState } from "react";

function ColorChangerwidget() {
  const [inputColor, SetInputColor] = useState("");
  const [color, setColor] = useState("black");

  const updateColor = () => {
    setColor(inputColor);
    SetInputColor("");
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
      <h1 style={{ color: "purple" }}>Color Changer widget</h1>
      <h2 style={{ color: color }}>{color}</h2>
      <input
        type="text"
        placeholder="Enter a color"
        value={inputColor}
        onChange={(e) => SetInputColor(e.target.value)}
      />
      <button onClick={updateColor}>Update</button>
    </div>
  );
}

export default ColorChangerwidget;
