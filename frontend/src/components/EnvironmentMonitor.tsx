import type { ZoneEnvironment, EnvironmentThresholds } from "../types";

interface EnvironmentMonitorProps {
  zones: ZoneEnvironment[];
  thresholds: EnvironmentThresholds;
}

function MetricDisplay({
  label,
  value,
  unit,
  alert,
}: {
  label: string;
  value: number;
  unit: string;
  alert: boolean;
}) {
  return (
    <div className="metric-display">
      <span className="metric-label">{label}</span>
      <strong className={`metric-number ${alert ? "alert-danger" : ""}`}>
        {value.toFixed(1)}
        <span className="metric-unit">{unit}</span>
      </strong>
    </div>
  );
}

function ZoneCard({ zone, thresholds }: { zone: ZoneEnvironment; thresholds: EnvironmentThresholds }) {
  const hasAlert = zone.temperatureAlert || zone.humidityAlert || zone.noiseAlert;

  return (
    <article className={`zone-card ${hasAlert ? "has-alert" : ""}`} key={zone.id}>
      <header className="zone-header">
        <div>
          <strong className="zone-name">{zone.name}</strong>
          <span className="zone-type">{zone.type}</span>
        </div>
        {hasAlert && <span className="alert-pill">异常</span>}
      </header>
      <div className="zone-metrics">
        <MetricDisplay
          label="温度"
          value={zone.temperature}
          unit="°C"
          alert={zone.temperatureAlert}
        />
        <MetricDisplay
          label="湿度"
          value={zone.humidity}
          unit="%"
          alert={zone.humidityAlert}
        />
        <MetricDisplay
          label="噪音"
          value={zone.noise}
          unit="dB"
          alert={zone.noiseAlert}
        />
      </div>
      <footer className="zone-footer">
        <span className="update-time">更新于 {zone.lastUpdate}</span>
        <div className="threshold-info">
          <span>正常范围</span>
          <span>温度 {thresholds.temperatureMin}-{thresholds.temperatureMax}°C</span>
          <span>湿度 {thresholds.humidityMin}-{thresholds.humidityMax}%</span>
          <span>噪音 ≤{thresholds.noiseMax}dB</span>
        </div>
      </footer>
    </article>
  );
}

export function EnvironmentMonitor({ zones, thresholds }: EnvironmentMonitorProps) {
  const alertCount = zones.filter((z) => z.temperatureAlert || z.humidityAlert || z.noiseAlert).length;
  const normalCount = zones.length - alertCount;

  return (
    <section className="environment-monitor" aria-label="环境监控面板">
      <header className="monitor-header">
        <div>
          <h2 className="monitor-title">环境监控面板</h2>
          <p className="monitor-subtitle">实时监测各区域温湿度与噪音指标</p>
        </div>
        <div className="monitor-summary">
          <span className="summary-item normal">
            <span className="summary-dot" />
            正常 {normalCount}
          </span>
          <span className="summary-item alert">
            <span className="summary-dot" />
            异常 {alertCount}
          </span>
        </div>
      </header>
      <div className="zone-grid">
        {zones.map((zone) => (
          <ZoneCard key={zone.id} zone={zone} thresholds={thresholds} />
        ))}
      </div>
    </section>
  );
}
