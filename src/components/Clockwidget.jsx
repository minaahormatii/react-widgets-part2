import { useState, useEffect } from "react";

function Clockwidget() {
  const [time, setTime] = useState(new Date());
  const [showClock, setShowClock] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        color: "purple",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "purple" }}>Clock Widget</h1>
      {showClock && (
        <h2 style={{ color: "purple" }}>{time.toLocaleTimeString()}</h2>
      )}
      <button onClick={() => setShowClock(!showClock)}>
        {showClock ? "Unmount" : "Mount"}
      </button>
    </div>
  );
}

export default Clockwidget;
