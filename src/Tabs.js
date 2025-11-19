import { useState } from "react";

export default function Tabs() {
  const [active, setActive] = useState("home");

  const content = {
    home: "Welcome to Home Tab",
    about: "About us content here",
    contact: "Contact form will come here"
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setActive("home")}>Home</button>
      <button onClick={() => setActive("about")}>About</button>
      <button onClick={() => setActive("contact")}>Contact</button>

      <h3 style={{ marginTop: 20 }}>{content[active]}</h3>
    </div>
  );
}
