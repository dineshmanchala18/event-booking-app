import React from "react";

function ChildButton({ onBook }) {
  console.log("🔁 Child Component Rendered");

  return (
    <div>
      <button onClick={onBook}>
        ✅ Book Event
      </button>
    </div>
  );
}

export default React.memo(ChildButton);
