// PricingTable.jsx
import React from "react";
import "./pricing.css";

export default function PricingTable() {
  const plans = [
    { name: "Basic", price: 0, features: ["1 project", "Community support"] },
    { name: "Pro", price: 9, features: ["10 projects", "Email support"] },
    { name: "Enterprise", price: 49, features: ["Unlimited", "Priority support"] },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Pricing</h2>
      <div className="pricing-grid">
        {plans.map((p) => (
          <div className="card" key={p.name}>
            <h3>{p.name}</h3>
            <h4>${p.price}/mo</h4>
            <ul>
              {p.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
            <button>Choose</button>
          </div>
        ))}
      </div>
    </div>
  );
}
