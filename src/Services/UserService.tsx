import axios from "axios";

const base_url = "http://localhost:8080/users/";

const registerUser = async (user: any) => {
  return axios.post(`${base_url}register`, user, {
    withCredentials: true, // ✅ add this
  })
  .then(res => res.data)
  .catch(error => {
    console.error("Error:", error);
    throw error; // Optional: rethrow to catch in caller
  });
};

const LoginUser = async (login: any) => {
  return axios.post(`${base_url}login`, login, {
    withCredentials: true, // ✅ also here
  })
  .then(res => res.data)
  .catch(error => {
    console.error("Error:", error);
    throw error;
  });
};

export { registerUser, LoginUser };
