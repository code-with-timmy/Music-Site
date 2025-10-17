import { useDispatch, useSelector } from "react-redux";
import { changeMusic, getMusicCollection } from "../MusicLibrary/musicSlice";

function UserCollection() {
  const musicCollection = useSelector(getMusicCollection);
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 min-md:grid-cols-3 gap-6 mt-5">
      {!musicCollection.length > 0 && (
        <div className="text-white text-center opacity-[25%]">
          No Collection
        </div>
      )}
      {musicCollection?.map((music) => (
        <MusicCollectionList music={music} key={music.id} />
      ))}
    </div>
  );
}

function MusicCollectionList({ music }) {
  const dispatch = useDispatch();

  function changeSong() {
    dispatch(changeMusic(music));
  }
  return (
    <div className="relative overflow-hidden rounded-2xl h-[250px] sm:w-full min-md:w-[200px] md:w-[200px] md:h-[200px] group">
      <img
        src={music.trackImage}
        alt="Collection preview"
        className="w-full h-full scale-100 transform transition-transform duration-700 group-hover:scale-[1.2] brightness-50 blur-[1px]"
      />
      <div className="absolute inset-0 flex flex-row h-full items-center justify-between p-4 text-white">
        <div className="self-end flex gap-5 flex-col justify-between transform md:translate-y-10 md:group-hover:translate-y-0 transition-transform ease-in duration-300">
          <div className="">
            <h2 className="text-[24px] font-light">{music.title}</h2>
            <h3 className="text-[14px] opacity-[50%]">{music.author}</h3>
          </div>
          <div className="text-[14px]">2.3 likes</div>
        </div>
        <div
          onClick={changeSong}
          className="p-3 self-end rounded-full text-[#FACD66] bg-[#FACD66] bg-opacity-[0.4] group-hover:bg-opacity-[0.4] md:bg-opacity-0 transition-opacity ease-in duration-100  transpar h-fit z-10"
        >
          <svg
            className="z-20 fill-current group-hover:opacity-[100%] md:opacity-0 transition-opacity ease-in duration-100"
            width="9"
            height="10"
            viewBox="0 0 9 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0.333344 4.77262V2.9536C0.333344 0.619203 1.98563 -0.335721 4.0017 0.831476L5.57814 1.74094L7.15463 2.65041C9.17069 3.81761 9.17069 5.72764 7.15463 6.89484L5.57814 7.80431L4.0017 8.71377C1.98563 9.88097 0.333344 8.92605 0.333344 6.59165V4.77262Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default UserCollection;
