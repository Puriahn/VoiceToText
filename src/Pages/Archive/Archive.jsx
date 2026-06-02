import { useEffect, useState } from "react";
import axios from "axios";
import Guest from "../../Components/Voice/Guest";

export default function Archive() {
  const [openId, setOpenId] = useState(null);
  const [archive, setArchive] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(archive);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [texts, setTexts] = useState({});

  useEffect(() => {
    if (archive?.length) {
      const result = getArchiveTextMap(archive);
      setTexts(result);
    }
  }, [archive]);
  const getArchiveTextMap = (archive) => {
    const map = {};

    archive.forEach((item) => {
      const text = item?.segments?.[0]?.text || "";
      map[item.id] = text;
    });

    return map;
  };
  const getTranscriptText = (item) => {
    if (!item?.segments) return "";

    return item.segments
      .map((s) => s.text)
      .filter(Boolean)
      .join(" ");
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
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://harf.roshan-ai.ir/api/requests/${id}/`, {
        headers: {
          Authorization: `Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItYk9Yand3MGFRVGNGVDQxQ29za250UWI3d0s4eGtqMnk1dEdvUG94LTQ0In0.eyJleHAiOjE4MDk5NDA5NTAsImlhdCI6MTc3OTE4MjU1MCwianRpIjoib25ydHJvOjFmY2I4YjQ1LTNkNTYtNDNhNS04NTQ0LTk0ODU4M2QxZjhjMiIsImlzcyI6Imh0dHBzOi8vc3NvLnJvc2hhbi1haS5pci9yZWFsbXMvcm9zaGFuIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6IjczM2M3NzZlLTM2ZDktNDhkOS1hOTZhLTM0MWQyMWJiZjFhZSIsInR5cCI6IkJlYXJlciIsImF6cCI6ImhhcmZfY2xpZW50Iiwic2lkIjoiZWU2ZTNhYmEtNjU1YS00YWVlLWFkZWQtMjVkNjU1OGNkOGJiIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLXJvc2hhbiIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBncm91cHMtc2NvcGUgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InRlc3QwMiB0ZXN0MDIiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiJ0ZXN0MDIxIiwiZ2l2ZW5fbmFtZSI6InRlc3QwMiIsImZhbWlseV9uYW1lIjoidGVzdDAyIiwiZW1haWwiOiJ0ZXN0MDIxQGdtYWlsLmNvbSJ9.mkltYHMc8X1A5IWoea-fK4cdNGPHpOgMu5VGJOQ5BQ6RSwkZohL_oE9-u5L46ZbXRIjFwmiF8zCvp44tOcvxsgps6-m9JLziQwgebAOXhHQDQKSo2pc9sIqta77GHbLw-INZENx8y8JlCiOiiOH6LbAMRsMB-8SAQ1FNZRpO55VRgwyY1NVbX7dFTeL5nsJvYlg0PoZxiC0S8c0EJmOebIZxhmvCDQPrMs-FtZjQgtnPlh065AUq0DsJRVadIOko9OMhhlMM1eY8V6RmwGPKrX-bJJPOc7eXCXFP5QYxRt7JlFeoGSEpxaTxoS13mZO8eY7Av72vwwq3k-LEw-rqYA`,
        },
      });

      setArchive((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error.response?.data);
    }
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert("متن کپی شد");
    } catch (err) {
      console.error(err);
    }
  };
  const formatDuration = (duration) => {
    if (!duration) return "-";

    const parts = duration.split(":");
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if (parts.length === 3) {
      hours = parseInt(parts[0], 10);
      minutes = parseInt(parts[1], 10);
      seconds = parseFloat(parts[2]);
    }

    const totalMinutes = hours * 60 + minutes;
    const sec = Math.floor(seconds);

    return `${totalMinutes}:${sec.toString().padStart(2, "0")}`;
  };
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };
  const getExtension = (filename) => {
    if (!filename) return "-";

    return filename.split(".").pop().toLowerCase();
  };
  useEffect(() => {
    const getArchive = async () => {
      try {
        const response = await axios.get(
          "https://harf.roshan-ai.ir/api/requests/",
          {
            headers: {
              Authorization: `Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItYk9Yand3MGFRVGNGVDQxQ29za250UWI3d0s4eGtqMnk1dEdvUG94LTQ0In0.eyJleHAiOjE4MDk5NDA5NTAsImlhdCI6MTc3OTE4MjU1MCwianRpIjoib25ydHJvOjFmY2I4YjQ1LTNkNTYtNDNhNS04NTQ0LTk0ODU4M2QxZjhjMiIsImlzcyI6Imh0dHBzOi8vc3NvLnJvc2hhbi1haS5pci9yZWFsbXMvcm9zaGFuIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6IjczM2M3NzZlLTM2ZDktNDhkOS1hOTZhLTM0MWQyMWJiZjFhZSIsInR5cCI6IkJlYXJlciIsImF6cCI6ImhhcmZfY2xpZW50Iiwic2lkIjoiZWU2ZTNhYmEtNjU1YS00YWVlLWFkZWQtMjVkNjU1OGNkOGJiIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLXJvc2hhbiIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBncm91cHMtc2NvcGUgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InRlc3QwMiB0ZXN0MDIiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiJ0ZXN0MDIxIiwiZ2l2ZW5fbmFtZSI6InRlc3QwMiIsImZhbWlseV9uYW1lIjoidGVzdDAyIiwiZW1haWwiOiJ0ZXN0MDIxQGdtYWlsLmNvbSJ9.mkltYHMc8X1A5IWoea-fK4cdNGPHpOgMu5VGJOQ5BQ6RSwkZohL_oE9-u5L46ZbXRIjFwmiF8zCvp44tOcvxsgps6-m9JLziQwgebAOXhHQDQKSo2pc9sIqta77GHbLw-INZENx8y8JlCiOiiOH6LbAMRsMB-8SAQ1FNZRpO55VRgwyY1NVbX7dFTeL5nsJvYlg0PoZxiC0S8c0EJmOebIZxhmvCDQPrMs-FtZjQgtnPlh065AUq0DsJRVadIOko9OMhhlMM1eY8V6RmwGPKrX-bJJPOc7eXCXFP5QYxRt7JlFeoGSEpxaTxoS13mZO8eY7Av72vwwq3k-LEw-rqYA`,
            },
          },
        );

        setArchive(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getArchive();
  }, []);

  const totalPages = Math.ceil(archive.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = archive.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="p-4">
      <Guest />

      <h2 className="text-lg flex justify-end font-bold mb-6">آرشیو من</h2>

      {loading ? (
        <p>در حال دریافت...</p>
      ) : archive.length === 0 ? (
        <p>هیچ موردی وجود ندارد</p>
      ) : (
        <>
          <div className="flex flex-row-reverse items-center border-b pb-3 font-bold text-sm w-full">
            <div className="w-1/2 text-right">نام فایل</div>
            <div className="w-1/4 text-center">تاریخ بارگذاری</div>
            <div className="w-1/6 text-center">نوع فایل</div>
            <div className="w-1/6 text-center">مدت زمان</div>
            <div className="w-1/3 text-center">عملیات</div>
          </div>

          <div className="flex flex-col w-full">
            {currentItems.map((item) => (
              <div key={item.id} className="flex flex-col w-full">
                <div
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                  className="flex flex-row-reverse items-center border-b py-3 text-sm hover:bg-gray-50 cursor-pointer"
                >
                  <div className="w-1/2 text-right flex items-center justify-end gap-2 truncate">
                    <span className="truncate max-w-[250px]">
                      {item.filename || "بدون نام"}
                    </span>

                    {item.filename?.includes("mp3") ? (
                      <img
                        className="size-6 border rounded-full p-1 border-black"
                        src="https://img.icons8.com/material-sharp/50/microphone.png"
                        alt="mic"
                      />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6 border rounded-full border-black p-1"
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
                    )}
                  </div>

                  <div className="w-1/4 text-center text-gray-500">
                    {formatDate(item.processed) || "-"}
                  </div>

                  <div className="w-1/6 text-center text-gray-500">
                    {getExtension(item.filename) || "-"}
                  </div>

                  <div className="w-1/6 text-center text-gray-500">
                    {formatDuration(item.duration) || "-"}
                  </div>

                  <div className="w-1/3 flex flex-row-reverse justify-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigator.clipboard.writeText(getTranscriptText(item));
                      }}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      📋
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(item);
                      }}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      ⬇️
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                      className="p-1 border rounded hover:bg-red-50"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {openId === item.id && (
                  <div className="bg-gray-50 p-4 text-right text-sm border-b">
                    <div className="leading-7 whitespace-pre-wrap max-h-32 overflow-y-auto pr-2">
                      {getTranscriptText(item) || "بدون متن"}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              قبلی
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-8 h-8 rounded border ${
                  currentPage === index + 1 ? "bg-[#01B89F] text-white" : ""
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              بعدی
            </button>
          </div>
        </>
      )}
    </div>
  );
}
