import axios from 'axios';

export const API_BASE_URL = 'http://localhost:5272';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

export const getSneakers = async (filters = {}) => {
    const params = {};

    if (filters.brand && filters.brand !== 'ALL') {
        params.brand = filters.brand;
    }
    if (filters.color && filters.color !== 'ALL') {
        params.color = filters.color;
    }
    if (filters.sort && filters.sort !== 'NONE') {
        params.sort = filters.sort;
    }
    if (filters.search && filters.search.trim()) {
        params.search = filters.search.trim();
    }

    const response = await apiClient.get('/items', { params });
    return response.data;
};

export const getSneakerById = async (id) => {
    const response = await apiClient.get(`/items/${id}`);
    return response.data;
};

export const createSneaker = async (newItem) => {
    const response = await apiClient.post('/items', newItem);
    return response.data;
};

export const updateSneaker = async (id, updatedItem) => {
    const response = await apiClient.put(`/items/${id}`, updatedItem);
    return response.data;
};

export const deleteSneaker = async (id) => {
    const response = await apiClient.delete(`/items/${id}`);
    return response.data;
};

export const resolveImageUrl = (image) => {
    if (!image) return '';
    if (/^(https?:\/\/|data:|\/)/i.test(image)) {
        return image;
    }
    return `${API_BASE_URL}/${image}`;
};
