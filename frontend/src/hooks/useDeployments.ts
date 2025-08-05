import { useQuery, useMutation, useQueryClient } from 'react-query';
import { deploymentApi } from '../services/api';
import { Deployment, UpdateStatusRequest } from '../types';

export const useDeployments = () => {
  return useQuery('deployments', () => 
    deploymentApi.getAll().then(response => response.data),
    {
      refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
    }
  );
};

export const useDeployment = (id: number) => {
  return useQuery(['deployment', id], () => 
    deploymentApi.getById(id).then(response => response.data),
    {
      refetchInterval: 2000, // More frequent updates for individual deployment
    }
  );
};

export const useDeploymentsByDevice = (deviceId: number) => {
  return useQuery(['deployments', 'device', deviceId], () => 
    deploymentApi.getByDeviceId(deviceId).then(response => response.data)
  );
};

export const useCreateDeployment = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (deployment: Omit<Deployment, 'id' | 'createdAt' | 'updatedAt'>) =>
      deploymentApi.create(deployment).then(response => response.data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('deployments');
      },
    }
  );
};

export const useUpdateDeploymentProgress = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    ({ id, progressPercentage }: { id: number; progressPercentage: number }) =>
      deploymentApi.updateProgress(id, progressPercentage).then(response => response.data),
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['deployment', data.id]);
        queryClient.invalidateQueries('deployments');
      },
    }
  );
};

export const useUpdateDeploymentStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    ({ id, request }: { id: number; request: UpdateStatusRequest }) =>
      deploymentApi.updateStatus(id, request).then(response => response.data),
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['deployment', data.id]);
        queryClient.invalidateQueries('deployments');
      },
    }
  );
};