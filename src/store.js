import { configureStore } from "@reduxjs/toolkit";

import musicReducer from "./features/MusicLibrary/musicSlice";

const store = configureStore({
  reducer: {
    music: musicReducer,
  },
});

export default store;
