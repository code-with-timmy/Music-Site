import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  currentPlaying: null,
  myLikedMusic: [],
  myCollection: [],
};

const musicSlice = createSlice({
  name: "music",
  initialState,
  reducers: {
    changeMusic(state, action) {
      state.currentPlaying = action.payload;
    },
    addMusicToLikes(state, action) {
      const alreadyExist = state.myLikedMusic.find(
        (music) => music.title === action.payload.title
      );
      if (alreadyExist) return;
      state.myLikedMusic.push(action.payload);
    },
    addMusicToCollection(state, action) {
      const alreadyExist = state.myCollection.find(
        (music) => music.title === action.payload.title
      );
      if (alreadyExist) return;
      state.myCollection.push(action.payload);
    },
  },
});

export const { changeMusic, addMusicToLikes, addMusicToCollection } =
  musicSlice.actions;

export default musicSlice.reducer;

export const getCurrentMusic = (state) => state.music.currentPlaying;
export const getLikedMusic = (state) => state.music.myLikedMusic;
export const getMusicCollection = (state) => state.music.myCollection;
