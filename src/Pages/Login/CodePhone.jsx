import Input from "../../utils/Input";
import img from "../../../public/flowing-purple-mountain-spiral-bright-imagination-generated-by-ai.jpg";
import Timer from "./Timer";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginActions } from "../../lib/slices/LoginSlice";

export default function CodePhone() {
  const [showTimer, setShowTimer] = useState(true);
  const [warningDiv, setWarningDiv] = useState(false);
  const dsipatch = useDispatch();

  function handleSubmitPhone() {
    //validation i shoul add for code gushi
    const result = true;
    if (result) {
      handleMarahel("userName");
    } else {
      handleWarningDiv();
    }
  }
  function handleWarningDiv() {
    setWarningDiv(true);
    setTimeout(() => {
      handleHideWarning();
    }, 3000);
  }
  function handleHideWarning() {
    setWarningDiv(false);
  }

  function handleMarahel(marhale) {
    dsipatch(loginActions.set(marhale));
  }
  return (
    <div
    className="py-32 h-screen bg-gradient-to-t from-slate-500 to-fuchsia-900"
    style={{

        height: "100vh",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className=" shadow-2xl pt-12 rounded-md text-center items-center justify-center mx-auto w-[30rem] bg-gray-900 h-96">
        <div className="h-1/3">
          <div className="text-zinc-400">Welcome to</div>
          <div className="concept select-none concept-two ml-40 gap-x-4 cursor-pointer text-2xl mt-1">
            <div className="hover ">
              <h1>F</h1>
            </div>
            <div className="hover">
              <h1>O</h1>
            </div>
            <div className="hover">
              <h1>R</h1>
            </div>
            <div className="hover">
              <h1>E</h1>
            </div>
            <div className="hover">
              <h1>S</h1>
            </div>
            <div className="hover">
              <h1>T</h1>
            </div>
          </div>
        </div>
        <div className=" h-1/3 relative ">
          <Input placeHolder="Code" />
          <div
            className={`${
              warningDiv ? " visible " : " invisible "
            } text-red-500 pt-3 ml-24 text-sm flex`}
          >
            wrong code
          </div>
          {showTimer && <Timer finished={setShowTimer} />}
          {!showTimer && (
            <button className="pt-3 text-zinc-400"> Resend</button>
          )}
        </div>
        <div className=" h-1/3 relative ">
        <button
            to="/signup"
            onClick={handleSubmitPhone}
            className="absolute bottom-6 right-4  items-center inline-flex  p-0.5 m-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-indigo-500 to-pink-500 group-hover:from-indigo-500 group-hover:to-pink-500 hover:text-white dark:text-white "
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
            Submit
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
