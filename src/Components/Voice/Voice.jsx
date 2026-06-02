import { useState } from "react";
import RecordVoice from "./Record";
import { useSelector } from "react-redux";
import AfterRecord from "./afterRecord";
import FileUpload from "../file/File";

export default function Voice() {
  const text = useSelector((state) => state.Text.text);
  const [selected, setSelected] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState(0);
  return (
    <div className="mx-auto px-48 w-full mt-10">
      <div className="flex flex-row-reverse justify-start text-gray-500 select-none text-sm cursor-pointer">
        <div
          className={`pt-2 px-4 rounded-t-lg transition-colors ${
            selected === 1 ? "bg-[#01B89F] text-white" : ""
          }`}
          onClick={() => setSelected(1)}
        >
          ضبط صدا
        </div>
        <div
          className={`py-2 px-4 rounded-t-lg transition-colors ${
            selected === 2 ? "bg-[#01B89F] text-white" : ""
          }`}
          onClick={() => setSelected(2)}
        >
          بارگزاری فایل
        </div>
        <div
          className={`py-2 px-4 rounded-t-lg transition-colors ${
            selected === 3 ? "bg-[#01B89F] text-white" : ""
          }`}
          onClick={() => setSelected(3)}
        >
          لینک
        </div>
      </div>

      <div
        className={`p-4 border-2 border-[#01B89F] h-64 w-full flex flex-col rounded-b-lg ${
          text
            ? "justify-start items-end text-right"
            : "justify-center items-center text-center"
        }`}
      >
        {selected === 1 && (
          <>
            {text ? (
              <AfterRecord text={text} />
            ) : (
              <>
                <RecordVoice />
                
              </>
            )}
          </>
        )}
        {selected === 2&& (
          <>
            {text ? (
              <AfterRecord text={text} />
            ) : (
              <>
                <FileUpload />
                
              </>
            )}
          </>
        )}
        {selected === 3 && <p>محتوای لینک اینجا نمایش داده می‌شود.</p>}
      </div>
      <div className="justify-start flex text-right mr-auto">
        <div
          dir="rtl"
          className="flex flex-row mt-2 justify-start gap-3 text-center items-center"
        >
          <label className="text-sm text-gray-500 w-full">زبان گفتار: </label>
          <select
            className="py-1 w-fit px-3 text-xs md:text-sm text-center text-[#01B89F] border-2 border-[#01B89F] rounded-full"
            defaultValue={selectedLanguage}
          >
            <option
              onChange={(e) => setSelectedLanguage(e.target.value)}
              value={0}
            >
              فارسی
            </option>
            <option
              onChange={(e) => setSelectedLanguage(e.target.value)}
              value={1}
            >
              انگلیسی
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
