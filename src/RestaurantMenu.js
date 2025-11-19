// RestaurantMenu.jsx
import React, { useState } from "react";

const MENU = [
  { id:1, name:"Paneer Butter Masala", cat:"Veg", price:250 },
  { id:2, name:"Chicken Biryani", cat:"Non-Veg", price:300 },
  { id:3, name:"Masala Dosa", cat:"Veg", price:150 }
];

export default function RestaurantMenu() {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState([]);
  const items = MENU.filter(m => cat==="All" ? true : m.cat === cat);

  const add = (i) => setCart((c)=>[...c,i]);

  return (
    <div style={{ padding:20 }}>
      <h3>Menu</h3>
      <div>
        <button onClick={()=>setCat("All")}>All</button>
        <button onClick={()=>setCat("Veg")}>Veg</button>
        <button onClick={()=>setCat("Non-Veg")}>Non-Veg</button>
      </div>
      <div style={{ marginTop:12 }}>
        {items.map(i=>(
          <div key={i.id} style={{ border:"1px solid #ddd", padding:8, marginBottom:6 }}>
            <b>{i.name}</b> - ₹{i.price}
            <button style={{ marginLeft:8 }} onClick={()=>add(i)}>Add</button>
          </div>
        ))}
      </div>
      <h4>Cart</h4>
      {cart.map((c,idx)=>(<div key={idx}>{c.name} - ₹{c.price}</div>))}
    </div>
  );
}
