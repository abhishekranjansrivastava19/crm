export const schoolCreate = async (schoolData) => {
  const url = `${import.meta.env.VITE_API_URL}api/School`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/plain", // Optional, matches curl
    },
    body: JSON.stringify(schoolData), // ✅ Properly send JSON
  });

  if (!response.ok) {
    const errorText = await response.text();
    try {
      const error = JSON.parse(errorText);
      throw new Error(error.message || "School not created");
    } catch {
      throw new Error(errorText || "School not created");
    }
  }

  const resText = await response.text();
  return resText ? JSON.parse(resText) : {};
};

export const schoolList = async () => {
  const url = `${import.meta.env.VITE_API_URL}api/School`;

  const response = await fetch(url, {
    method: "GET",
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "school not found");
  }
  return await response.json();
};

export const schoolUpdate = async (id, updatedData) => {
  const url = `${import.meta.env.VITE_API_URL}api/School/${id}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData), // ✅ send the updated school object
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "School not updated");
  }

  return await response.json();
};

export const schoolDelete = async (id) => {
  const url = `${import.meta.env.VITE_API_URL}api/School/DeleteUser`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(id), // ✅ Just the raw ID number
  });

  // ⛔ If no content returned, avoid parsing JSON
  if (!response.ok) {
    const text = await response.text();
    let errorMessage;
    try {
      const error = JSON.parse(text);
      errorMessage = error.message;
    } catch {
      errorMessage = text || "School not deleted";
    }
    throw new Error(errorMessage);
  }

  // ✅ Only parse if content exists
  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : {};
};
