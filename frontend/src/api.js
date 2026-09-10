const API_BASE_URL = "http://127.0.0.1:5000";

export async function loginUser(data) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function registerUser(data) {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function logoutUser() {
  const response = await fetch(`${API_BASE_URL}/logout`, {
    method: "POST",
  });

  return response.json();
}

export async function uploadDocument(file, userId) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("user_id", userId);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  return response.json();
}

export async function getDocuments() {
  const response = await fetch(`${API_BASE_URL}/documents`);
  return response.json();
}

export async function getDocument(id) {
  const response = await fetch(
    `${API_BASE_URL}/document/${id}`
  );

  return response.json();
}

export async function searchDocuments(query) {
  const response = await fetch(
    `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`
  );

  return response.json();
}