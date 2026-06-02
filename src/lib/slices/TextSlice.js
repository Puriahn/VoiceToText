import { createSlice } from "@reduxjs/toolkit";
const initialState = { text: null };

const Text = createSlice({
  name: "text",
  initialState: initialState,
  reducers: {
    set(state, action) {
      state.text = action.payload;
    },
  },
});

export const textActions = Text.actions;
export default Text.reducer;
