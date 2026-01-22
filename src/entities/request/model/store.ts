import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Request, CreateRequestDto, UpdateRequestDto } from './types';

const STORAGE_KEY = 'requests';

export const useRequestStore = defineStore('request', () => {
  const requests = ref<Request[]>([]);
  const isLoaded = ref(false);

  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        requests.value = parsed.map((r: any) => ({
          ...r,
          createdAt: new Date(r.createdAt)
        }));
      }
      isLoaded.value = true;
    } catch (error) {
      console.error('Failed to load requests from storage:', error);
      isLoaded.value = true;
    }
  };

  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests.value));
    } catch (error) {
      console.error('Failed to save requests to storage:', error);
    }
  };

  const getAllRequests = computed(() => 
    [...requests.value].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  );

  const getRequestById = computed(() => (id: string) => 
    requests.value.find(r => r.id === id)
  );

  const createRequest = (dto: CreateRequestDto): Request => {
    const newRequest: Request = {
      id: crypto.randomUUID(),
      ...dto,
      createdAt: new Date()
    };
    requests.value.push(newRequest);
    saveToStorage();
    return newRequest;
  };

  const updateRequest = (id: string, dto: UpdateRequestDto): boolean => {
    const index = requests.value.findIndex(r => r.id === id);
    if (index === -1) return false;

    const currentRequest = requests.value[index];
    if (!currentRequest) return false;

    requests.value[index] = {
      id: currentRequest.id,
      title: dto.title ?? currentRequest.title,
      description: dto.description ?? currentRequest.description,
      category: dto.category ?? currentRequest.category,
      createdAt: currentRequest.createdAt
    };
    saveToStorage();
    return true;
  };

  const deleteRequest = (id: string): boolean => {
    const index = requests.value.findIndex(r => r.id === id);
    if (index === -1) return false;

    requests.value.splice(index, 1);
    saveToStorage();
    return true;
  };

  if (!isLoaded.value) {
    loadFromStorage();
  }

  return {
    requests: getAllRequests,
    isLoaded,
    getRequestById,
    createRequest,
    updateRequest,
    deleteRequest
  };
});

