import axios from "axios";
import { setCredentials, clearAuth } from "../store/authSlice";
import { store } from "../store/store";

export async function login(email, password) {
  const res = await axios.post("/auth/login", { email, password });
  const { access_token, user } = res.data;

  store.dispatch(setCredentials({ accessToken: access_token, user }));
}

export async function refreshToken() {
  try {
    const res = await axios.post("/auth/refresh");
    const { access_token, user } = res.data;

    store.dispatch(setCredentials({ accessToken: access_token, user }));
  } catch (err) {
    store.dispatch(clearAuth());
  }
}

export async function logout() {
  await axios.post("/auth/logout");
  store.dispatch(clearAuth());
}
