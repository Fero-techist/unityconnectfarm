// components/Navbar.jsx
import { Heart, ShoppingCart, Search } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="w-full text-white flex-400 border-b border-gray-200">
      <div className="lg:px-12 md:px-10 px-6 mx-auto   mb-2 flex items-center justify-between">
        <div>
          <img
            onClick={() => navigate("/")}
            className=" w-40 cursor-pointer"
            src={Logo}
            alt="logo"
          />
        </div>

        <ul className="hidden md:flex montserrat items-center gap-10 text-sm text-white">
          <NavLink to="/">
            <li className="font-medium border-b-2 border-black pb-1 cursor-pointer">
              Home
            </li>
          </NavLink>

          <NavLink to="/contact">
            <li className="hover:text-black cursor-pointer">Contact</li>
          </NavLink>

          <NavLink to="/about">
            <li className="hover:text-black cursor-pointer">About</li>
          </NavLink>

          <NavLink to="/signin">
            <li className="hover:text-black cursor-pointer">Sign Up</li>
          </NavLink>
        </ul>

        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-60 bg-gray-100 font-medium rounded-md pl-4 pr-10 py-2 text-sm outline-none"
            />
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          {/* Icons */}
          <Heart className="cursor-pointer" />
          <ShoppingCart className="cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
