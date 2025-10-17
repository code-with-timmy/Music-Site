import { useDispatch, useSelector } from "react-redux";
import { formatDuration } from "../../utilities/helpers";
import {
  changeMusic,
  addMusicToLikes,
  addMusicToCollection,
  getMusicCollection,
} from "../MusicLibrary/musicSlice";
import { useState } from "react";

function TopChart({ topTracks }) {
  return (
    <div>
      <h1 className="text-[1.5rem] max-md:text-[1.25rem] font-semibold">
        Top Charts
      </h1>
      <ul className="flex max-md:overflow-x-scroll max-md:scrollbar-hide max-md:space-x-2 md:flex-col gap-2 mt-2">
        {topTracks?.map((track) => (
          <TopChartList
            key={track.album_id}
            title={track.name}
            author={track.artist_name}
            durartion={track.duration}
            trackImage={track.album_image}
            authorAudio={track.audio}
            id={track.album_id}
          />
        ))}
      </ul>
    </div>
  );
}

function TopChartList({
  id,
  title,
  author,
  durartion,
  trackImage,
  authorAudio,
}) {
  const [liked, setLiked] = useState(false);
  const dispatch = useDispatch();
  const musicCollection = useSelector(getMusicCollection);
  const newMusic = {
    title,
    author,
    durartion,
    trackImage,
    authorAudio,
  };

  function changeCurrentlyPlaying() {
    dispatch(changeMusic(newMusic));
    dispatch(addMusicToCollection(newMusic));
  }

  function handleAddMusicToLiked() {
    dispatch(addMusicToLikes(newMusic));
    setLiked(true);
  }

  return (
    <li className="flex justify-between items-center min-w-[85%] rounded-2xl bg-[#1A1E1F] p-4">
      <div
        className="grow flex max-md:flex-col md:items-center gap-5"
        onClick={changeCurrentlyPlaying}
      >
        <img
          src={trackImage}
          className=" max-md:w-[90px] h-[100px] w-[100px] max-md:h-[90px] rounded-xl"
          alt=""
        />
        <div className="flex flex-col gap-2">
          <h3 className="max-md:text-[1.0625rem]">{title}</h3>
          <p className="text-[0.75rem] opacity-[45%] text-white">{author}</p>
          <h4 className="text-[0.875rem]">{formatDuration(durartion)}</h4>
        </div>
      </div>

      <button
        onClick={handleAddMusicToLiked}
        className={`flex max-md:self-start self-center p-3 max-md:p-[0.4rem] rounded-full w-fit h-fit border-2 border-opacity-[25%] ${
          liked ? "border-none bg-[#609EAF]" : "border-white bg-transparent"
        }`}
      >
        <svg
          className={`${
            liked
              ? "fill-white stroke-white"
              : "fill-transparent stroke-[#609EAF]"
          } w-[16px] h-[16px] max-md:w-[14px] max-md:h-[14px]`}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M1.15388 7.69874C0.349134 5.18624 1.28963 2.31449 3.92738 1.46474C5.31488 1.01699 6.84638 1.28099 7.99988 2.14874C9.09113 1.30499 10.6789 1.01999 12.0649 1.46474C14.7026 2.31449 15.6491 5.18624 14.8451 7.69874C13.5926 11.6812 7.99988 14.7487 7.99988 14.7487C7.99988 14.7487 2.44838 11.7277 1.15388 7.69874Z"
            stroke-width="0.5625"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            opacity="0.4"
            d="M11 4.02501C11.8025 4.28451 12.3695 5.00076 12.4377 5.84151"
            stroke="#FACD66"
            stroke-width="0.5625"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </li>
  );
}

export default TopChart;
