import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   userInfo: localStorage.getItem("userInfo")
//     ? JSON.parse(localStorage.getItem("userInfo") as string)
//     : null,
//   recoveryEmail: null,
// };

const initialState = {
  userInfo: null,
  recoveryEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, { payload }) => {
      state.userInfo = payload;

      // localStorage.setItem("userInfo", JSON.stringify(payload));
    },
    setUserRole: (state, { payload }) => {
      if (state.userInfo?.user) {
        state.userInfo.user.role = payload;
      }
    },
    recoveryEmail: (state, { payload }) => {
      state.recoveryEmail = payload;
    },

    logout: (state) => {
      state.userInfo = null;
      // localStorage.removeItem("userInfo");
    },
  },
});

export const { setCredentials, setUserRole, recoveryEmail, logout } =
  authSlice.actions;
export default authSlice.reducer;
