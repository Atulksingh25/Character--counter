// MultiStepForm.jsx
import React, { useState } from "react";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "", addr: "" });

  const next = () => setStep((s) => Math.min(3, s+1));
  const prev = () => setStep((s) => Math.max(1, s-1));

  if (step === 1)
    return (<div style={{ padding:20 }}><h3>Step 1</h3><input placeholder="Name" value={data.name} onChange={e=>setData({...data,name:e.target.value})} /><br/><button onClick={next}>Next</button></div>);

  if (step === 2)
    return (<div style={{ padding:20 }}><h3>Step 2</h3><input placeholder="Email" value={data.email} onChange={e=>setData({...data,email:e.target.value})} /><br/><button onClick={prev}>Prev</button><button onClick={next}>Next</button></div>);

  return (
    <div style={{ padding:20 }}>
      <h3>Review</h3>
      <p>Name: {data.name}</p>
      <p>Email: {data.email}</p>
      <button onClick={prev}>Prev</button>
      <button onClick={()=>alert("Submitted!")}>Submit</button>
    </div>
  );
}
