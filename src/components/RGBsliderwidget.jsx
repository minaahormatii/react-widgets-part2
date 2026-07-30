import { useState } from "react";

function RGBsliderwidget() {
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "lightblue",
        color: "purple",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "purple" }}>RGBslider widget</h1>
      <div
        style={{
          width: "150px",
          height: "150px",
          border: "1px solid black",
          backgroundColor: `RGB(${red}, ${green}, ${blue})`,
          marginBottom: "20px",
        }}
      ></div>
      <h3>RGB Values</h3>
      <p>Red: {red}</p>
      <p>Green: {green}</p>
      <p>Blue: {blue}</p>

      <div>
        <label>Red</label>
        <input
          type="range"
          min="0"
          max="255"
          value={red}
          onChange={(e) => setRed(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Green</label>
        <input
          type="range"
          min="0"
          max="255"
          value={green}
          onChange={(e) => setGreen(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Blue</label>
        <input
          type="range"
          min="0"
          max="255"
          value={blue}
          onChange={(e) => setBlue(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default RGBsliderwidget;
