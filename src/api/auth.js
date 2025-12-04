export const login = async (username, password) => {
  const token = btoa(`${username}:${password}`);

  const response = await fetch("http://localhost:8080/empleados", {
    method: "GET",
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  if (response.status === 200) {
    localStorage.setItem("authToken", token);
    localStorage.setItem("username", username);
    return true;
  }
  return false;
};

export const getAuthHeader = () => {
  const token = localStorage.getItem("authToken");
  return token ? { Authorization: `Basic ${token}` } : {};
};
