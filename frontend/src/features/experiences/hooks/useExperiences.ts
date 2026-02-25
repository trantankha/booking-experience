import { useQuery } from '@tanstack/react-query';
import { experiencesApi } from '../api/experiencesApi';
import { Experience, ApiResponse } from '../types/experience.types';

export const useExperiences = (skip: number = 0, limit: number = 20) => {
    return useQuery<ApiResponse<Experience[]>, Error>({
        queryKey: ['experiences', { skip, limit }],
        queryFn: () => experiencesApi.getExperiences(skip, limit),
    });
};

export const useExperience = (id: string, enabled: boolean = true) => {
    return useQuery<ApiResponse<Experience>, Error>({
        queryKey: ['experiences', id],
        queryFn: () => experiencesApi.getExperienceById(id),
        enabled: !!id && enabled,
    });
};
