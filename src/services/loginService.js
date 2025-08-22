export const loginUserCreate = async (userData) => {
  const url = `${import.meta.env.VITE_API_URL}api/Login`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/plain",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  return await response.json();
};

export const loginUserService = async (userName, password) => {
  const url = `${
    import.meta.env.VITE_API_URL
  }api/Login/check?userName=${encodeURIComponent(
    userName
  )}&password=${encodeURIComponent(password)}`;

  const response = await fetch(url, {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  return await response.json();
};
