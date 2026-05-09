import client from "./client";

// Create a new short URL
export const createUrl = async ({ alias, originalURL, expTime }) => {
    const response = await client.post("/url", { alias, originalURL, expTime });
    return response.data;
};

// Get all URLs (paginated)
export const getUrls = async ({ limit = 20, page = 1 } = {}) => {
    const response = await client.get("/url", { params: { limit, page } });
    return response.data;
};

// Get a single URL by ID
export const getUrlById = async (id) => {
    const response = await client.get(`/url/${id}`);
    return response.data;
};

// Get QR code for a URL
export const getUrlQR = async (id) => {
    const response = await client.get(`/url/${id}/qr`);
    return response.data;
};

// Delete a URL by ID
export const deleteUrl = async (id) => {
    const response = await client.delete(`/url/${id}`);
    return response.data;
};

// Update a URL (toggle isActive, change alias, etc.)
export const updateUrl = async (id, updates) => {
    const response = await client.patch(`/url/${id}`, updates);
    return response.data;
};

// Get stats for a URL
export const getUrlStats = async (id) => {
    const response = await client.get(`/url/${id}/stats`);
    return response.data;
};