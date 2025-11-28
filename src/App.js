import React, { useState, useCallback } from "react";
import ChildButton from "./ChildButton";

function App() {
  const [count, setCount] = useState(0);

  // ✅ useCallback prevents function recreation
  const bookEvent = useCallback(() => {
    console.log("✅ Event Booked!");
    alert("Event Successfully Booked!");
  }, []);

  console.log("🔁 Parent Component Rendered");

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🎟️ Event Booking Portal</h1>

      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <br /><br />

      <ChildButton onBook={bookEvent} />
    </div>
  );
}

export default App;
