import api from "../api/api";
export const importExcelFile = async (file) => {
  const formdata = new FormData();
  formdata.append("file", file);
  try {
    const response = await api.post("/import-data", formdata, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};
