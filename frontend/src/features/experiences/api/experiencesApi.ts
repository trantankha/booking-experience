import { api } from '@/lib/api';
import { Experience, ApiResponse } from '../types/experience.types';

export const experiencesApi = {
    getExperiences: async (skip: number = 0, limit: number = 20): Promise<ApiResponse<Experience[]>> => {
        const response = await api.get('/experiences', { params: { skip, limit } });
        return response.data;
    },

    getExperienceById: async (id: string): Promise<ApiResponse<Experience>> => {
        const response = await api.get(`/experiences/${id}`);
        return response.data;
    }
};
