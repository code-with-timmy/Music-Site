import { NavLink, Outlet } from "react-router-dom";

function Collection() {
  return (
    <div className="p-[0.5rem] w-full">
      <nav className="flex gap-3 w-full items-center max-md:justify-between">
        <NavLink
          to="my-collection"
          className={({ isActive }) =>
            isActive
              ? "bg-[#FACD66] max-md:w-full max-md:text-center text-black rounded-3xl text-[0.83rem] px-3 py-2"
              : "border border-[#EFEEE0] max-md:w-full max-md:text-center border-opacity-[25%] text-opacity-[25%] font-light text-white rounded-3xl text-[0.83rem] px-3 py-2"
          }
        >
          My collection
        </NavLink>
        <NavLink
          to="likes"
          className={({ isActive }) =>
            isActive
              ? "bg-[#FACD66] max-md:w-full max-md:text-center text-black rounded-3xl text-[0.83rem] px-3 py-2"
              : "border border-[#EFEEE0] max-md:w-full max-md:text-center border-opacity-[25%] text-opacity-[25%] font-light text-white rounded-3xl text-[0.83rem] px-3 py-2"
          }
        >
          Likes
        </NavLink>
      </nav>
      <div className="">
        <Outlet />
      </div>
    </div>
  );
}

export default Collection;
