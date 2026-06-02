"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function SideNav({ menu, setMenu }) {
  function handleHide() {
    setMenu((prevS) => !prevS);
  }
  return (
    <>
      <div
        className={`pt-5 no-scrollbar border-r-0 transform h-screen w-1/6 bg-[#01B89F]  z-20 transition-all overflow-y-auto fixed duration-300 ${
          menu ? "translate-x-0" : "translate-x-full"
        }  `}
        id="overlay"
        data-open="false"
      >
        <nav className="h-screen bg-[#01B89F] px-4 pt-8 sm:px-6 md:px-8 overflow-hidden">
          <ul className="flex flex-col gap-4 pb-6 h-[65vh] overflow-auto justify-center items-center no-scrollbar">
            <li>
              <Link to="/" className="flex flex-row gap-x-2 items-center hover:bg-[#02816E] text-center rounded-md transition-all px-2 py-3 justify-center text-xl font-bold text-white">
           <p className="text-xs lg:text-sm whitespace-nowrap"> تبدیل گفتار</p>
            <img className="invert size-6"  src="https://img.icons8.com/ios/50/radio-studio.png" alt="radio-studio"/>

        </Link>
            </li>

            <li>
              <Link to="/Archive" className="flex flex-row gap-x-2 items-center hover:bg-[#02816E] rounded-md transition-all px-2 py-3 justify-center text-xl font-bold text-white">
           <p className="text-xs lg:text-sm whitespace-nowrap">آرشیو</p>
            <img className="invert size-7" src="https://img.icons8.com/laces/64/archive.png" alt="archive"/>
            
        </Link>
            </li>
           
          </ul>
          <hr className="mx-auto w-4/5 border-t border-slate-300 pb-6" />
          <div>
            <Link
              to="/application"
              className="py-6 rounded-2xl flex w-auto items-center justify-center h-[3.25rem] bg-ahrom text-white"
            >
              دانلود اپلیکیشن
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

