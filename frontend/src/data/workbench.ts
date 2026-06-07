import type { FeatureItem, KpiItem, OperationRecord, EnvironmentMonitorData, ZoneEnvironment, EnvironmentAlert } from "../types";

const environmentThresholds = {
  temperatureMin: 18,
  temperatureMax: 26,
  humidityMin: 40,
  humidityMax: 65,
  noiseMax: 55,
};

const localZones: ZoneEnvironment[] = [
  {
    id: "zone-a1",
    name: "A区一层静音区",
    type: "静音区",
    temperature: 24.5,
    humidity: 52,
    noise: 38,
    lastUpdate: "2026-06-07 14:32:00",
    temperatureAlert: false,
    humidityAlert: false,
    noiseAlert: false,
  },
  {
    id: "zone-a2",
    name: "A区二层静音区",
    type: "静音区",
    temperature: 27.2,
    humidity: 48,
    noise: 42,
    lastUpdate: "2026-06-07 14:31:45",
    temperatureAlert: true,
    humidityAlert: false,
    noiseAlert: false,
  },
  {
    id: "zone-b1",
    name: "B区讨论区",
    type: "讨论区",
    temperature: 23.8,
    humidity: 55,
    noise: 62,
    lastUpdate: "2026-06-07 14:32:10",
    temperatureAlert: false,
    humidityAlert: false,
    noiseAlert: true,
  },
  {
    id: "zone-c1",
    name: "C区窗景区",
    type: "窗景区",
    temperature: 22.5,
    humidity: 72,
    noise: 45,
    lastUpdate: "2026-06-07 14:31:50",
    temperatureAlert: false,
    humidityAlert: true,
    noiseAlert: false,
  },
  {
    id: "zone-d1",
    name: "D区休息区",
    type: "休息区",
    temperature: 25.1,
    humidity: 58,
    noise: 48,
    lastUpdate: "2026-06-07 14:32:05",
    temperatureAlert: false,
    humidityAlert: false,
    noiseAlert: false,
  },
  {
    id: "zone-a3",
    name: "A区三层静音区",
    type: "静音区",
    temperature: 23.2,
    humidity: 50,
    noise: 35,
    lastUpdate: "2026-06-07 14:31:55",
    temperatureAlert: false,
    humidityAlert: false,
    noiseAlert: false,
  },
];

const localAlerts: EnvironmentAlert[] = [
  {
    zoneId: "zone-a2",
    zoneName: "A区二层静音区",
    zoneType: "静音区",
    metric: "temperature",
    metricLabel: "温度",
    value: 27.2,
    threshold: 26,
    severity: "warning",
    message: "A区二层静音区 温度过高",
  },
  {
    zoneId: "zone-b1",
    zoneName: "B区讨论区",
    zoneType: "讨论区",
    metric: "noise",
    metricLabel: "噪音",
    value: 62,
    threshold: 55,
    severity: "warning",
    message: "B区讨论区 噪音超标",
  },
  {
    zoneId: "zone-c1",
    zoneName: "C区窗景区",
    zoneType: "窗景区",
    metric: "humidity",
    metricLabel: "湿度",
    value: 72,
    threshold: 65,
    severity: "warning",
    message: "C区窗景区 湿度过高",
  },
];

export const localEnvironment: EnvironmentMonitorData = {
  zones: localZones,
  alerts: localAlerts,
  thresholds: environmentThresholds,
};

export const localFeatures: FeatureItem[] = [
  {
    "id": 1,
    "title": "座位热力图可视化",
    "description": "以楼层平面图形式展示所有座位状态（空闲/已约/使用中/不可用），支持按区域（静音区/讨论区/窗景区）筛选，点击座位查看详情。",
    "status": "已上线",
    "metric": "88%"
  },
  {
    "id": 2,
    "title": "按小时预约与选座",
    "description": "用户选择日期和时段（最小单位1小时），在座位图上点选心仪座位，系统自动检测时段冲突，预约成功后生成二维码。",
    "status": "排期中",
    "metric": "31 单"
  },
  {
    "id": 3,
    "title": "学习时长排行与成就徽章",
    "description": "记录用户累计学习时长，生成日/周/月排行榜，设置成就徽章（如连续7天打卡、学习100小时），增强学习动力。",
    "status": "巡检中",
    "metric": "10 项"
  },
  {
    "id": 4,
    "title": "静音区/讨论区分区管理",
    "description": "将自习室划分为静音区和讨论区，不同区域适用不同规则（静音区禁止交谈），预约时明确标注区域类型。",
    "status": "优化中",
    "metric": "4 级"
  },
  {
    "id": 5,
    "title": "违约黑名单与公告",
    "description": "用户预约后未签到或提前离场超过一定次数记入黑名单，限制预约权限；管理员可发布系统公告和活动通知，首页轮播展示。",
    "status": "可导出",
    "metric": "28 条"
  }
];

export const localKpis: KpiItem[] = [
  {
    "label": "今日处理",
    "value": "108",
    "trend": "+12%",
    "tone": "primary"
  },
  {
    "label": "预约/订单",
    "value": "46",
    "trend": "+8%",
    "tone": "warm"
  },
  {
    "label": "履约率",
    "value": "90%",
    "trend": "+3%",
    "tone": "cool"
  },
  {
    "label": "待处理",
    "value": "5",
    "trend": "需跟进",
    "tone": "neutral"
  }
];

export const operationRecords: OperationRecord[] = [
  {
    "key": "ldstudyroom-1",
    "name": "座位热力图可视化",
    "owner": "运营组",
    "status": "已上线",
    "metric": "88%",
    "priority": "高"
  },
  {
    "key": "ldstudyroom-2",
    "name": "按小时预约与选座",
    "owner": "管理员",
    "status": "排期中",
    "metric": "31 单",
    "priority": "中"
  },
  {
    "key": "ldstudyroom-3",
    "name": "学习时长排行与成就徽章",
    "owner": "服务台",
    "status": "巡检中",
    "metric": "10 项",
    "priority": "低"
  },
  {
    "key": "ldstudyroom-4",
    "name": "静音区/讨论区分区管理",
    "owner": "财务组",
    "status": "优化中",
    "metric": "4 级",
    "priority": "高"
  },
  {
    "key": "ldstudyroom-5",
    "name": "违约黑名单与公告",
    "owner": "审核组",
    "status": "可导出",
    "metric": "28 条",
    "priority": "中"
  }
];
