import React, { useEffect, useState } from "react";

const ComingCard = () => {
  const targetDate = new Date("2025-01-01").getTime();
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-screen bg-black flex flex-col items-center justify-center text-white text-center px-4">

      <h1 className="text-5xl md:text-7xl font-bold mb-6">
        Coming Soon
      </h1>

      <div className="flex gap-4 text-xl md:text-3xl font-bold">
        <p>{time.days}d</p>
        <p>{time.hours}h</p>
        <p>{time.mins}m</p>
        <p>{time.secs}s</p>
      </div>

      <p className="text-gray-400 mt-6">We're launching something big…</p>
    </div>
  );
};

export default ComingCard;
