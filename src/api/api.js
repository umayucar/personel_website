import axios from "axios";

const api = axios.create({
  baseURL: "https://reqres.in/api",
});

export const sendData = (data) => {
  return api.post("/workintech", data);
};

export default api;
