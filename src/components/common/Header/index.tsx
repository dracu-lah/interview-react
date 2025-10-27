import { NavLink } from "react-router";

const Header = () => {
  return (
    <div className="flex justify-between border-b items-center p-4">
      <h1>Interview</h1>
      <ul className="flex gap-2 font-semibold">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
      </ul>
    </div>
  );
};

export default Header;
