import { useState } from "react";
import { Link } from "react-router-dom";

export default function Guest() {
  const [show, setShow] = useState(false);
  return (
    <div className="justify-center flex items-center text-center ">
      <div className="justify-start flex text-right mr-auto">
        <div className="border-2 font-bold  border-[#01B89F] rounded-3xl text-[#01B89F] text-center px-5 w-40 py-2 overflow-hidden">
          <div
            onClick={() => setShow((prev) => !prev)}
            className="cursor-pointer select-none"
          >
            مهمان
          </div>

          <div
            className={`transition-all duration-300 ease-in-out border-t-2 border-[#01B89F] ${
              show ? "max-h-20 opacity-100 mt-3 pt-2" : "max-h-0 opacity-0 mt-0"
            } overflow-hidden`}
          >
            <a href="/login" className="cursor-pointer">
              خروج
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
