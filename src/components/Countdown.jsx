import { useEffect, useState } from "react";

import { wedding } from "../weddingData.js";

function calculateRemainingTime() {
  const weddingDate = new Date(
    `${wedding.dateISO}T13:00:00+01:00`
  ).getTime();

  const difference = Math.max(0, weddingDate - Date.now());

  return {
    Days: Math.floor(difference / 86400000),
    Hours: Math.floor(difference / 3600000) % 24,
    Minutes: Math.floor(difference / 60000) % 60,
    Seconds: Math.floor(difference / 1000) % 60,
  };
}

export default function Countdown() {
  const [remaining, setRemaining] = useState(calculateRemainingTime);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(calculateRemainingTime());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="countdown-grid">
      {Object.entries(remaining).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
