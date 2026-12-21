import { createSlice } from "@reduxjs/toolkit";

import { sessionA } from "../services/apis"

if (sessionA) {
  localStorage.removeItem("token")
  localStorage.removeItem("user")
}

const initialState = {
  signupData: null,
  loading: false,
  token: !sessionA && localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setSignupData(state, value) {
      state.signupData = value.payload;
    },
    setLoading(state, value) {
      state.loading = value.payload;
    },
    setToken(state, value) {
      state.token = value.payload;
    },
  },
});

export const { setSignupData, setLoading, setToken } = authSlice.actions;

export default authSlice.reducer;
