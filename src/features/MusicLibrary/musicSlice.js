import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  currentPlaying: {
    title: "What Is Love",
    author: "Melanie Ungar",
    durartion: 212,
    trackImage:
      "https://usercontent.jamendo.com?type=album&id=144705&width=300&trackid=1204669",
    authorAudio:
      "https://prod-1.storage.jamendo.com/?trackid=1204669&format=mp31&from=s5yzZ08f%2B%2B50%2FioHrSu2wA%3D%3D%7CTkN3UFTOH1oU3k3FkY%2Bvvg%3D%3D",
  },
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
