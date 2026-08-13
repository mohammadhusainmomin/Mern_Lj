import React, { useState, useEffect } from "react";

const Counter = () => {
  const [char, setChar] = useState("");
  const [character, setCharacter] = useState(0);

  useEffect(() => {
    setCharacter(char.length);
  }, [char]);

  return (
    <>
      <span>Enter characters</span>
      <br />
      <textarea
        value={char}
        onChange={(e) => setChar(e.target.value)}
      ></textarea>

      <p>Character count: {character}</p>
    </>
  );
};

export default Counter;