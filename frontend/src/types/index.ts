export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  status: string;
  metric: string;
}

export interface KpiItem {
  label: string;
  value: string;
  trend: string;
  tone: string;
}

export interface OperationRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  metric: string;
  priority: string;
}

export interface EnvironmentThresholds {
  temperatureMin: number;
  temperatureMax: number;
  humidityMin: number;
  humidityMax: number;
  noiseMax: number;
}

export interface ZoneEnvironment {
  id: string;
  name: string;
  type: "静音区" | "讨论区" | "窗景区" | "休息区";
  temperature: number;
  humidity: number;
  noise: number;
  lastUpdate: string;
  temperatureAlert: boolean;
  humidityAlert: boolean;
  noiseAlert: boolean;
}

export interface EnvironmentAlert {
  zoneId: string;
  zoneName: string;
  zoneType: string;
  metric: "temperature" | "humidity" | "noise";
  metricLabel: string;
  value: number;
  threshold: number;
  severity: "warning" | "danger";
  message: string;
}

export interface EnvironmentMonitorData {
  zones: ZoneEnvironment[];
  alerts: EnvironmentAlert[];
  thresholds: EnvironmentThresholds;
}

export interface OverviewResponse {
  appName: string;
  appCode: string;
  description: string;
  features: FeatureItem[];
  kpis: KpiItem[];
  records: OperationRecord[];
  environment: EnvironmentMonitorData;
}
