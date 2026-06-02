import { createSlice } from "@reduxjs/toolkit";
const initialState = {s:'phoneNumber'};

const Login = createSlice({
  name: "login",
  initialState: initialState,
  reducers: {
    set(state,action){
        state.s=action.payload
    }
  },
});

export const loginActions = Login.actions;
export default Login.reducer;
