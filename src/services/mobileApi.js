const API_URL = "https://mobilestore2-3.onrender.com/";

export const getMobiles = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const addMobile = async (mobile) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(mobile)
  });

  return response.json();
};

export const updateMobile = async (id, mobile) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(mobile)
  });

  return response.json();
};

export const deleteMobile = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  return response;
};