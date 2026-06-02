import Input from "../../utils/Input";
import img from "../../../public/images.jpg";
import { Link } from "react-router-dom";
import { loginActions } from "../../lib/slices/LoginSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";

export default function PhoneNumber() {
  const [phoneNumber, setPhoneNumber] = useState();
  const [warningDiv, setWarningDiv] = useState(false);
  const dsipatch = useDispatch();

  function handlePhoneNumber(event) {
    setPhoneNumber(event.target.value);
  }

  function handleSubmitPhone() {
    var regex = new RegExp("^(\\+98|0)?9\\d{9}$");
    var result = regex.test(phoneNumber);
    if (result) {
      handleMarahel("codePhone");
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
        <div className=" h-2/3 relative ">
          <Input
            placeHolder="Phone Number"
            onChange={(e) => handlePhoneNumber(e)}
            maxLength={11}
          />
          <div
            className={`${
              warningDiv ? " visible " : " invisible "
            } text-red-500 pt-3 ml-24 text-sm flex`}
          >
            fill the feild
          </div>
          {/* <button
            
            className="absolute bottom-6 right-4 h-14 w-28 items-center justify-center inline-flex  p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 opacity-90 hover:opacity-100 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white "
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 rounded-md">
              Login
            </span>
          </button> */}
          <button
            to="/signup"
            onClick={handleSubmitPhone}
            className="absolute bottom-6 right-4  items-center inline-flex  p-0.5 m-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-indigo-500 to-pink-500 group-hover:from-indigo-500 group-hover:to-pink-500 hover:text-white dark:text-white "
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
              SignUp
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
