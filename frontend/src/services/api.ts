import axios from 'axios';
import { Device, Deployment, UpdateStatusRequest } from '../types';

const API_BASE_URL = 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Device API
export const deviceApi = {
  getAll: () => apiClient.get<Device[]>('/device'),
  getById: (id: number) => apiClient.get<Device>(`/device/${id}`),
  create: (device: Omit<Device, 'id' | 'createdAt' | 'updatedAt'>) => 
    apiClient.post<Device>('/device', device),
  update: (id: number, device: Device) => 
    apiClient.put<Device>(`/device/${id}`, device),
  delete: (id: number) => apiClient.delete(`/device/${id}`),
};

// Deployment API
export const deploymentApi = {
  getAll: () => apiClient.get<Deployment[]>('/deployment'),
  getById: (id: number) => apiClient.get<Deployment>(`/deployment/${id}`),
  getByDeviceId: (deviceId: number) => 
    apiClient.get<Deployment[]>(`/deployment/device/${deviceId}`),
  create: (deployment: Omit<Deployment, 'id' | 'createdAt' | 'updatedAt'>) => 
    apiClient.post<Deployment>('/deployment', deployment),
  updateProgress: (id: number, progressPercentage: number) => 
    apiClient.patch<Deployment>(`/deployment/${id}/progress`, progressPercentage),
  updateStatus: (id: number, request: UpdateStatusRequest) => 
    apiClient.patch<Deployment>(`/deployment/${id}/status`, request),
};

export default apiClient;