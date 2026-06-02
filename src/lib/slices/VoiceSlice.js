import { createSlice } from "@reduxjs/toolkit";
const initialState = { voice: null };

const Voice = createSlice({
  name: "voice",
  initialState: initialState,
  reducers: {
    set(state, action) {
      state.voice = action.payload;
    },
  },
});

export const voiceActions = Voice.actions;
export default Voice.reducer;
