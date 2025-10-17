import { Outlet, useNavigation } from "react-router-dom";
import Header from "./Header";

import MusicPlayer from "../features/MusicLibrary/MusicPlayer";
import Loader from "./Loader";

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <div>
      {isLoading && <Loader />}
      <Header />

      <div className=" md:w-[92%] w-full p-5 mt-[55px] pb-[100px] md:absolute md:right-0 z-10 md:pr-[3rem]">
        <main>
          <Outlet />
        </main>
      </div>
      <MusicPlayer />
    </div>
  );
}

export default AppLayout;
