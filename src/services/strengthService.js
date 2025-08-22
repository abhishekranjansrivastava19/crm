import api from "../api/api";

export const schoolStrength = async () => {
  try {
    const response = await api.get("/api/v1/count");
    return response.data;
  } catch (error) {
    console.error("Failed to get school strength:", error);
    throw error;
  }
};
