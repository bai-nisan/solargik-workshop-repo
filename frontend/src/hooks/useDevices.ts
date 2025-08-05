import { useQuery, useMutation, useQueryClient } from 'react-query';
import { deviceApi } from '../services/api';
import { Device } from '../types';

export const useDevices = () => {
  return useQuery('devices', () => 
    deviceApi.getAll().then(response => response.data)
  );
};

export const useDevice = (id: number) => {
  return useQuery(['device', id], () => 
    deviceApi.getById(id).then(response => response.data)
  );
};

export const useCreateDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (device: Omit<Device, 'id' | 'createdAt' | 'updatedAt'>) =>
      deviceApi.create(device).then(response => response.data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('devices');
      },
    }
  );
};

export const useUpdateDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    ({ id, device }: { id: number; device: Device }) =>
      deviceApi.update(id, device).then(response => response.data),
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['device', data.id]);
        queryClient.invalidateQueries('devices');
      },
    }
  );
};

export const useDeleteDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (id: number) => deviceApi.delete(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('devices');
      },
    }
  );
};