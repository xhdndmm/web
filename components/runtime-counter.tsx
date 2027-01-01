"use client";

import { useEffect, useState } from "react";

const START_DATE = new Date("2024-06-28T20:32:00Z");

function calculateRuntime() {
  const diff = Math.max(0, Date.now() - START_DATE.getTime());

  const msPerSecond = 1000;
  const msPerMinute = msPerSecond * 60;
  const msPerHour = msPerMinute * 60;
  const msPerDay = msPerHour * 24;
  const msPerYear = msPerDay * 365.25;

  const years = Math.floor(diff / msPerYear);
  const days = Math.floor((diff % msPerYear) / msPerDay);
  const hours = Math.floor((diff % msPerDay) / msPerHour);
  const minutes = Math.floor((diff % msPerHour) / msPerMinute);
  const seconds = Math.floor((diff % msPerMinute) / msPerSecond);

  return (
    years +
    "年 " +
    days +
    "天 " +
    hours +
    "小时 " +
    minutes +
    "分 " +
    seconds +
    "秒"
  );
}

export function RuntimeCounter() {
  const [runtime, setRuntime] = useState("？");

  useEffect(() => {
    const update = () => setRuntime(calculateRuntime());

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="runtime-value" id="runtime_span" role="timer">
      {runtime}
    </span>
  );
}
