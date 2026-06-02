import SideNav from "./SideNav";
import { useState } from "react";
import { Link } from 'react-router-dom';
import Left from "./Voice/Left";
import { useLocation } from "react-router-dom";
import Archive from "../Pages/Archive/Archive";
export default function MainPage() {
const location = useLocation(); 

  const isArchivePage = location.pathname.startsWith('/Archive');
  console.log(isArchivePage)
  const [mainMenu, setMainMenu] = useState(false);
  function handleMainMenu() {
    setMainMenu((prevS) => !prevS);
  }
  return (
    <div className={`flex flex-row-reverse h-screen `}>
      <SideNav menu={mainMenu} setMenu={setMainMenu} />
      <div className="small-scrollbar overflow-hidden sm:w-1/6 w-full h-full rounded-l-xl bg-[#01B89F]">
        <div
          className={`flex justify-end m-3 space-x-4 p-3 space-x-reverse`}
        >
          <button
            onClick={handleMainMenu}
            type="button"
            className="z-20 transition-transform duration-300"
            id="btnToggleMenu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={
                mainMenu
                  ? "rotate-90 duration-300 transition"
                  : "transtion duration-300"
              }
            >
              <line x1="3" y1="10" x2="21" y2="10" />
              <line x1="3" y1="20" x2="21" y2="20" />
            </svg>
          </button>
        </div>
        <div className="flex justify-center text-2xl font-bold text-white">
          آوا
        </div>
        <div className="my-36 mx-6">
          <div className="flex flex-col gap-5">
        <Link to="/" className="flex flex-row gap-x-2 items-center hover:bg-[#02816E] text-center rounded-md transition-all px-2 py-3 justify-center text-xl font-bold text-white">
           <p className="text-xs lg:text-sm whitespace-nowrap"> تبدیل گفتار</p>
            <img className="invert size-6"  src="https://img.icons8.com/ios/50/radio-studio.png" alt="radio-studio"/>

        </Link>
        <Link to="/Archive" className="flex flex-row gap-x-2 items-center hover:bg-[#02816E] rounded-md transition-all px-2 py-3 justify-center text-xl font-bold text-white">
           <p className="text-xs lg:text-sm whitespace-nowrap">آرشیو</p>
            <img className="invert size-7" src="https://img.icons8.com/laces/64/archive.png" alt="archive"/>
            
        </Link>
  </div>
        </div>
      </div>
      <div className="w-5/6">
      {isArchivePage?<Archive/>:<Left/>}
      </div>
    </div>
  );
}
