import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    getUrls,
    createUrl,
    deleteUrl,
    updateUrl,
    getUrlQR,
    getUrlStats,
} from "../api/url.api";

export const useUrls = ({ page = 1, limit = 20 } = {}) => {
    return useQuery({
        queryKey: ["urls", page, limit],
        queryFn: () => getUrls({ page, limit }),
        select: (data) => data.data,
    });
};

export const useCreateUrl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createUrl,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["urls"] }),
    });
};

export const useDeleteUrl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteUrl,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["urls"] }),
    });
};

export const useUpdateUrl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, updates }) => updateUrl(id, updates),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["urls"] }),
    });
};

export const useUrlQR = (id) => {
    return useQuery({
        queryKey: ["qr", id],
        queryFn: () => getUrlQR(id),
        enabled: !!id,
        select: (data) => data.data,
    });
};

export const useUrlStats = (id) => {
    return useQuery({
        queryKey: ["stats", id],
        queryFn: () => getUrlStats(id),
        enabled: !!id,
        select: (data) => data.data,
    });
};