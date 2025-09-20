const API_URL = "http://localhost:4000/api";

export const loginRequest = async (credentials) => {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(credentials),
    });
    if (!res.ok) throw new Error("Login failed");
    return await res.json();
};  