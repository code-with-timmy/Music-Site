import { useState } from "react";
import Logo from "./Logo";
import NavBar from "./NavBar";

function Header() {
  const [showMenuBar, setShowMenuBar] = useState(false);
  return (
    <div className="fixed top-0 right-0 bg-[#1D2123] h-[60px] md:w-[92%] z-[999] p-7 max-sm:w-full flex justify-between gap-6 items-center">
      <NavBar setShowMenuBar={setShowMenuBar} showMenuBar={showMenuBar} />

      <MenuButton setShowMenuBar={setShowMenuBar} />
      <div className="md:hidden">
        <Logo />
      </div>

      <Search />
    </div>
  );
}

function Search() {
  return (
    <div className="flex w-full flex-row max-sm:flex-row-reverse gap-2 items-center">
      <div>
        <svg
          className="w-[25px] h-[25px]"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z"
            stroke="white"
            stroke-opacity="0.25"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M14 14L11.1 11.1"
            stroke="white"
            stroke-opacity="0.25"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <input
        type="search"
        className="w-full text-[14px] max-md:hidden border-none  focus:outline-none bg-[#1D2123] placeholder:text-[14px]"
        placeholder="Search artists"
      />
      <input
        type="search"
        className="w-full md:hidden text-[14px] border-none  focus:outline-none bg-[#1D2123] placeholder:text-[14px]"
        placeholder=""
      />
    </div>
  );
}

function MenuButton({ setShowMenuBar }) {
  return (
    <div className="w-fit" onClick={() => setShowMenuBar(true)}>
      <svg
        className="md:hidden flex"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_107_495)">
          <path
            d="M4 8H20"
            stroke="#EFEEE0"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M4 16H20"
            stroke="#EFEEE0"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_107_495">
            <rect width="24" height="24" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default Header;
