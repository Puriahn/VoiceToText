import { useRef, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { textActions } from "../../lib/slices/TextSlice";

export default function FileUpload() {
    const dispatch=useDispatch()
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const openFilePicker = () => {
    fileInputRef.current.click();
  };

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("فایل انتخاب نشده");

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("media", file);

      const res = await axios.post(
        "https://harf.roshan-ai.ir/api/transcribe_files/",
        formData,
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItYk9Yand3MGFRVGNGVDQxQ29za250UWI3d0s4eGtqMnk1dEdvUG94LTQ0In0.eyJleHAiOjE4MDk5NDA5NTAsImlhdCI6MTc3OTE4MjU1MCwianRpIjoib25ydHJvOjFmY2I4YjQ1LTNkNTYtNDNhNS04NTQ0LTk0ODU4M2QxZjhjMiIsImlzcyI6Imh0dHBzOi8vc3NvLnJvc2hhbi1haS5pci9yZWFsbXMvcm9zaGFuIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6IjczM2M3NzZlLTM2ZDktNDhkOS1hOTZhLTM0MWQyMWJiZjFhZSIsInR5cCI6IkJlYXJlciIsImF6cCI6ImhhcmZfY2xpZW50Iiwic2lkIjoiZWU2ZTNhYmEtNjU1YS00YWVlLWFkZWQtMjVkNjU1OGNkOGJiIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLXJvc2hhbiIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBncm91cHMtc2NvcGUgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InRlc3QwMiB0ZXN0MDIiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiJ0ZXN0MDIxIiwiZ2l2ZW5fbmFtZSI6InRlc3QwMiIsImZhbWlseV9uYW1lIjoidGVzdDAyIiwiZW1haWwiOiJ0ZXN0MDIxQGdtYWlsLmNvbSJ9.mkltYHMc8X1A5IWoea-fK4cdNGPHpOgMu5VGJOQ5BQ6RSwkZohL_oE9-u5L46ZbXRIjFwmiF8zCvp44tOcvxsgps6-m9JLziQwgebAOXhHQDQKSo2pc9sIqta77GHbLw-INZENx8y8JlCiOiiOH6LbAMRsMB-8SAQ1FNZRpO55VRgwyY1NVbX7dFTeL5nsJvYlg0PoZxiC0S8c0EJmOebIZxhmvCDQPrMs-FtZjQgtnPlh065AUq0DsJRVadIOko9OMhhlMM1eY8V6RmwGPKrX-bJJPOc7eXCXFP5QYxRt7JlFeoGSEpxaTxoS13mZO8eY7Av72vwwq3k-LEw-rqYA`,
          },
        }
      );

       const text = res?.data?.[0]?.segments?.[0]?.text;
      
            console.log("TEXT FROM API file component:", text);
      
            if (text) {
              dispatch(textActions.set(text));
            }
    } catch (err) {
        console.log(err)
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,video/*"
        onChange={handleChange}
        className="hidden"
      />
      <button
        onClick={openFilePicker}
        className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V4m0 0l-4 4m4-4l4 4"
          />
        </svg>

        انتخاب فایل
      </button>

      {file && (
        <p className="text-sm text-gray-500">
          {file.name}
        </p>
      )}


      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-[#01B89F] text-white px-4 py-2 rounded-md"
      >
        {loading ? "در حال ارسال..." : "ارسال فایل"}
      </button>
    </div>
  );
}