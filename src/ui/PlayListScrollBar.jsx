import { useDispatch } from "react-redux";
import {
  addMusicToCollection,
  changeMusic,
} from "../features/MusicLibrary/musicSlice";

function ScrollBar({ title, playList }) {
  return (
    <div className="mt-[1rem]">
      <h1 className="max-md:text-[1.25rem] text-[1.5rem] font-bold">{title}</h1>
      <div className="flex overflow-x-scroll scrollbar-hide space-x-4 p-5 pl-0">
        {playList?.map((track) => {
          return <MusicList track={track} key={track.id} />;
        })}
      </div>
    </div>
  );
}

function MusicList({ track }) {
  const dispatch = useDispatch();

  function changeCurrentlyPlaying() {
    const newMusic = {
      id: track.album_id,
      title: track.name,
      author: track.artist_name,
      trackImage: track.album_image,
      authorAudio: track.audio,
    };

    dispatch(changeMusic(newMusic));
    dispatch(addMusicToCollection(newMusic));
  }
  return (
    <div
      className="flex flex-col gap-3 min-w-[30%] md:min-w-[200px] h-fit"
      onClick={changeCurrentlyPlaying}
    >
      <img
        src={track.album_image}
        alt="image"
        className=" md:rounded-3xl rounded-2xl  text-white  text-center"
      />
      <div>
        <p className="text-[0.8rem] md:text-[0.9rem] ">{track.name}</p>
        <p className="text-white text-[0.7rem] md:text-[0.82rem] opacity-[30%]">
          {track.artist_name}
        </p>
      </div>
    </div>
  );
}

export default ScrollBar;
