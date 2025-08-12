import axios from "axios";

const base_url = "http://localhost:8080/user/";

const registerUser = async (user) => {
  try {
    const response = await axios.post(`${base_url}register`, user, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Register Error:", error);
    throw error;
  }
};

const loginUser = async (login) => {
  try {
    const response = await axios.post(`${base_url}login`, login, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Login Error:", error);
    throw error;
  }
};

export { registerUser, loginUser };
