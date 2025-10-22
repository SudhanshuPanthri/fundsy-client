"use client";
import userSession from "@/store/store";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "../ui/button";

type User = {
  Email: string | null,
}

const Header = () => {
  const [userData, setUserData] = useState<User | null>();
  const token = userSession(state => state.accessToken);
  const user = userSession(state => state.user);
  const isUserLoggedIn = !!token;

  useEffect(() => {
    setUserData(user);
  }, [user]);

  const onLogOut = () => {
    try {
      userSession.getState().logout();
    }
    catch (e) {
      console.log(e);
    }
  }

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
          <Link href={'/'} className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Dashboard
          </Link>
          <Link href={'/projects'} className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Projects
          </Link>
          <Link href={''} className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Explore
          </Link>
          <Link href={''} className="hover:scale-[1.095] transition-all ease-in-out duration-100 hover:bg-[#1A1A1A] rounded-md hover:text-[#fff] py-1 px-2 text-sm">
            Profile
          </Link>
        </ul>
      </div>
      <div className="mr-2 flex justify-center items-center gap-4">
        <h2>Hi, {userData?.Email}</h2>
        <Button className="cursor-pointer" onClick={onLogOut}>Log out</Button>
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
