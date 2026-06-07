import { useEffect, useState } from "react";
import type { EnvironmentAlert } from "../types";

interface AlertCarouselProps {
  alerts: EnvironmentAlert[];
}

function AlertIcon({ severity }: { severity: "warning" | "danger" }) {
  if (severity === "danger") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export function AlertCarousel({ alerts }: AlertCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (alerts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % alerts.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [alerts.length]);

  if (alerts.length === 0) {
    return null;
  }

  const currentAlert = alerts[currentIndex];

  return (
    <section className={`alert-carousel severity-${currentAlert.severity}`} aria-label="环境异常预警">
      <div className="alert-badge">
        <AlertIcon severity={currentAlert.severity} />
        <span className="alert-count">
          {currentIndex + 1} / {alerts.length}
        </span>
      </div>
      <div className="alert-content">
        <div className="alert-main">
          <span className={`alert-severity severity-${currentAlert.severity}`}>
            {currentAlert.severity === "danger" ? "紧急" : "预警"}
          </span>
          <span className="alert-message">{currentAlert.message}</span>
        </div>
        <div className="alert-details">
          <span className="alert-zone">{currentAlert.zoneName}</span>
          <span className="alert-zone-type">{currentAlert.zoneType}</span>
          <span className="alert-metric">
            {currentAlert.metricLabel}：<strong>{currentAlert.value.toFixed(1)}</strong>
            <span className="alert-threshold">（阈值 {currentAlert.threshold}）</span>
          </span>
        </div>
      </div>
      <div className="carousel-indicators">
        {alerts.map((_, index) => (
          <button
            key={index}
            className={`indicator-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`查看第 ${index + 1} 条预警`}
          />
        ))}
      </div>
    </section>
  );
}
