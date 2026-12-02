import api from "./axios";

export const login = async (data) => await api.post("/auth/login", data)
export const logout = async () => await api.post("/auth/logout")




// async / await

// try / catch