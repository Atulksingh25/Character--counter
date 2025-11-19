import { useState } from "react";

export default function CharacterCounter() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <textarea 
        rows="4" 
        cols="40"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <p>Characters: {text.length}</p>
    </div>
  );
}
