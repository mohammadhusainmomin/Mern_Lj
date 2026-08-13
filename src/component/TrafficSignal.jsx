import React, { useState } from "react";

function TrafficSignal() {
  const [color, SetColor] = useState("red");

  const changeColor = () => {
    if (color === "red") {
        SetColor("yellow");
    } else if (color === "yellow") {
        SetColor("green");
    } else {
        SetColor("red");
    }   
  };

  return (
    <>
    <div className="App">
    <span className=" text-Black text-center py-5">Click Next To Change Color</span> <br/>
    <span>🦈</span><br/>
    <button
      onClick={changeColor}
     
      style={{
        backgroundColor: color,
        color: "white",
        padding: "10px 20px",
        border: "none",
      }}
    >
      Next
    </button>
    </div>
    </>
  );
}

export default TrafficSignal;