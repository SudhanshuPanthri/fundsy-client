"use client";
import { useState, useEffect } from "react";

const Header = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsUserLoggedIn(!!token);
  }, []);

  return isUserLoggedIn ? (
    <div className="w-full py-6 px-2 flex justify-between items-center h-[8dvh]">
      <div className="">
        <h2 className="ml-2 text-lg antialiased uppercase tracking-widest">
          Fundsy.io
        </h2>
        {/* icon */}
      </div>
      <div className="flex">
        {/* contents */}
        <ul className="flex gap-4 cursor-pointer">
          <li className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Dashboard
          </li>
          <li className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Projects
          </li>
          <li className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Campaign
          </li>
          <li className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Profile
          </li>
        </ul>
      </div>
      <div className="mr-2">
        <h2>Hi, User</h2>
      </div>
    </div>
  ) : (
    <div className="w-full py-6 px-2 flex justify-between items-center h-[8dvh]">
      <div className="w-full py-6 px-2 h-[8dvh]">
        <h2 className="ml-2 text-lg antialiased uppercase">Fundsy.io</h2>
        {/* icon */}
      </div>
    </div>
  );
};

export default Header;
