import { configureStore } from "@reduxjs/toolkit";
import login from "./slices/LoginSlice";
import text from "./slices/TextSlice";
import voice from "./slices/VoiceSlice";

const store = configureStore({
  reducer: {
    Login: login,
    Text: text,
    Voice:voice,
  },
});

export default store;
