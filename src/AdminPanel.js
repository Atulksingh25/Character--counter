// AdminPanel.jsx
import React, { useState } from "react";

const initial = [
  { id: 1, name: "Atul", role: "user" },
  { id: 2, name: "Admin", role: "admin" }
];

export default function AdminPanel() {
  const [users, setUsers] = useState(initial);
  const [currentRole] = useState("admin"); // toggle to 'user' to test RBAC
  const promote = (id) => setUsers((u) => u.map((x) => x.id === id ? { ...x, role: "admin" } : x));
  const remove = (id) => setUsers((u) => u.filter((x) => x.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <h3>Admin Panel (Role: {currentRole})</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} - {u.role}
            {currentRole === "admin" && (
              <>
                <button onClick={() => promote(u.id)} style={{ marginLeft: 8 }}>Promote</button>
                <button onClick={() => remove(u.id)} style={{ marginLeft: 4 }}>Remove</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
