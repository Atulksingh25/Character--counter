// CryptoDashboard.jsx
import React, { useEffect, useState } from "react";

export default function CryptoDashboard() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1")
      .then(r => r.json())
      .then(data => { if (mounted) setCoins(data); })
      .catch(console.error);
    return () => (mounted = false);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h3>Crypto Dashboard (Top 10)</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr><th>#</th><th>Name</th><th>Price (USD)</th><th>24h%</th></tr></thead>
        <tbody>
          {coins.map((c, i) => (
            <tr key={c.id}>
              <td style={{ padding: 6 }}>{i + 1}</td>
              <td style={{ padding: 6 }}>{c.name}</td>
              <td style={{ padding: 6 }}>${c.current_price.toLocaleString()}</td>
              <td style={{ padding: 6, color: c.price_change_percentage_24h >= 0 ? "green" : "red" }}>{c.price_change_percentage_24h?.toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
