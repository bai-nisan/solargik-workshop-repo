export enum DeploymentStatus {
  Pending = 0,
  InProgress = 1,
  Completed = 2,
  Failed = 3,
  Cancelled = 4
}

export enum DeploymentStepStatus {
  Pending = 0,
  InProgress = 1,
  Completed = 2,
  Failed = 3,
  Skipped = 4
}

export interface Device {
  id: number;
  name: string;
  serialNumber: string;
  ipAddress: string;
  currentFirmwareVersion: string;
  isOnline: boolean;
  lastSeenAt: string;
  createdAt: string;
  updatedAt: string;
  deployments?: Deployment[];
}

export interface Deployment {
  id: number;
  deviceId: number;
  firmwareVersion: string;
  description: string;
  status: DeploymentStatus;
  progressPercentage: number;
  errorMessage?: string;
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  device?: Device;
  steps?: DeploymentStep[];
}

export interface DeploymentStep {
  id: number;
  deploymentId: number;
  name: string;
  description: string;
  status: DeploymentStepStatus;
  order: number;
  errorMessage?: string;
  startedAt?: string;
  completedAt?: string;
}

export interface UpdateStatusRequest {
  status: DeploymentStatus;
  errorMessage?: string;
}