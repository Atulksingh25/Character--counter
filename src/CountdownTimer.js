// CountdownTimer.jsx
import React, { useEffect, useState, useRef } from "react";

export default function CountdownTimer({ seconds = 10 }) {
  const [time, setTime] = useState(seconds);
  const [running, setRunning] = useState(false);
  const alarmRef = useRef(null);

  useEffect(() => {
    let id;
    if (running && time > 0) {
      id = setInterval(() => setTime((t) => t - 1), 1000);
    }
    if (time === 0 && running) {
      setRunning(false);
      if (alarmRef.current) alarmRef.current.play();
    }
    return () => clearInterval(id);
  }, [running, time]);

  return (
    <div style={{ padding: 20 }}>
      <h3>Countdown: {time}s</h3>
      <button onClick={() => { setTime(seconds); setRunning(true); }}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>
      <button onClick={() => { setTime(seconds); setRunning(false); }}>Reset</button>
      <audio ref={alarmRef} src="https://www.soundjay.com/buttons/sounds/beep-07.mp3" />
    </div>
  );
}
