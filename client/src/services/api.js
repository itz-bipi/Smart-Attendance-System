const BASE_URL = "http://localhost:5000/api";

// Student Register
export const registerStudent = async (data) => {
  const res = await fetch(`${BASE_URL}/students/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// Student Login
export const loginStudent = async (data) => {
  const res = await fetch(`${BASE_URL}/students/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};