import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { textActions } from "../../lib/slices/TextSlice";
import { voiceActions } from "../../lib/slices/VoiceSlice";

export default function AfterRecord({ text }) {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("simple");
  const audioUrl = useSelector((state) => state.Voice.voice);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert("متن کپی شد");
    } catch (err) {
      console.error(err);
    }
  };
  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transcription.txt";
    a.click();

    URL.revokeObjectURL(url);
  };
  const handleRestart = () => {
    dispatch(textActions.set(null));
    dispatch(voiceActions.set(null));
  };
  return (
    <div className="h-full w-full flex flex-col">
      <div className="flex text-sm  text-gray-500 flex-row-reverse justify-between border-b">
        <div className="flex flex-row-reverse gap-5">
          <button
            onClick={() => setActiveTab("simple")}
            className={`pb-2 transition-all ${
              activeTab === "simple"
                ? "border-b-2 border-[#01B89F] text-[#01B89F] font-bold"
                : "border-b-2 border-transparent"
            }`}
          >
            متن ساده
          </button>

          <button
            onClick={() => setActiveTab("timed")}
            className={`pb-2 transition-all ${
              activeTab === "timed"
                ? "border-b-2 border-[#01B89F] text-[#01B89F] font-bold"
                : "border-b-2 border-transparent"
            }`}
          >
            متن زمان‌بندی شده
          </button>
        </div>

        <div className="flex justify-center items-center gap-5">
          <button
            className="rounded-full px-3 py-1 text-white bg-[#01B89F]"
            onClick={handleRestart}
          >
            شروع مجدد
          </button>

          <img
            className="hover:cursor-pointer"
            onClick={handleCopy}
            width="20"
            height="0"
            src="https://img.icons8.com/forma-thin/50/copy.png"
            alt="copy"
          />

          <img
            className="hover:cursor-pointer"
            onClick={handleDownload}
            width="22"
            height="22"
            src="https://img.icons8.com/windows/32/download--v1.png"
            alt="download--v1"
          />
        </div>
      </div>

      <div className="mt-4">{text}</div>

      {audioUrl&&<div className="flex mt-auto w-full">
        <audio className="w-full" controls src={audioUrl} />
      </div>}
    </div>
  );
}
