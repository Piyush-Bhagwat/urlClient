import client from "./client";

export const loginUser = async ({ userName, password }) => {
    const response = await client.post("/user/login", { userName, password });
    return response.data; // { statusCode, data: { token, userName, email, displayName, _id }, message, success }
};

export const registerUser = async ({ displayName, userName, email, password }) => {
    const response = await client.post("/user/signup", { displayName, userName, email, password });
    return response.data;
};

export const me = async () => {
    const response = await client.get("/me");
    return response.data
}