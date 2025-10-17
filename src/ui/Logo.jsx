import logo from "../assets/logo.svg";

function Logo() {
  return (
    <div className="flex items-center justify-center">
      <img src={logo} className="h-[34px] w-[34px]" alt="logo" />
    </div>
  );
}

export default Logo;
