import { useState } from "react";

export default function CounterStep() {
  const [count, setCount] = useState(0);

  const inc = (step) => setCount(count + step);
  const dec = (step) => setCount(count - step);

  return (
    <div style={{ padding: 20 }}>
      <h2>Counter: {count}</h2>

      <button onClick={() => inc(1)}>+1</button>
      <button onClick={() => inc(5)}>+5</button>
      <button onClick={() => inc(10)}>+10</button>

      <br /><br />

      <button onClick={() => dec(1)}>-1</button>
      <button onClick={() => dec(5)}>-5</button>
      <button onClick={() => dec(10)}>-10</button>
    </div>
  );
}
