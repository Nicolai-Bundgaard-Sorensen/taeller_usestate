import { useState } from "react";

const ClickCounter = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <p>Du har klikket på knappen {count} antal gange.</p>

      <button onClick={() => setCount(count + 1)}>
        Klik her
      </button>
    </div>
  );
};

export default ClickCounter;
