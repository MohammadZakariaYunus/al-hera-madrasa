import bannerBg from "../../../src/assets/bg.webp";
import { useEffect, useState } from "react";
import { notices as noticeData } from "./notices";

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [showDetail, setShowDetail] = useState(false); // mobile

  useEffect(() => {
    const sorted = [...noticeData].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    setNotices(sorted);
    setSelectedNotice(sorted[0]); //  first notice active
  }, []);

  const openNotice = (notice) => {
    setSelectedNotice(notice);
    setShowDetail(true);
  };

  return (
    <div
      className="relative min-h-6xl bg-cover bg-center p-4"
      style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: "100px" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-white/80 pointer-events-none"></div>
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADER */}
        <h1 className="text-[#026670] text-center my-6 text-3xl sm:text-4xl lg:text-5xl font-bold mb-10">
          Notice Board
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Notice List */}
          <div
            className={`bg-linear-to-br from-green-50 to-white
 text-[#212529] rounded-xl shadow-md border border-base-300

            ${showDetail ? "hidden lg:block" : "block"}`}
          >
            <ul className="divide-y">
              {notices.map((notice) => (
                <li
                  key={notice.id}
                  onClick={() => openNotice(notice)}
                  className={`p-4 cursor-pointer transition
  ${
    selectedNotice?.id === notice.id
      ? "bg-green-100 border-l-4 border-green-600"
      : "hover:bg-green-200"
  }`}
                >
                  <p className="font-semibold text-sm">{notice.title}</p>
                  <p className="text-xs opacity-60 mt-1">{notice.date}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Notice Detail */}
          <div
            className={`lg:col-span-2 border border-base-300
  bg-linear-to-br from-green-50 to-white
  text-[#212529] rounded-xl shadow-md p-6
  max-h-[75vh] overflow-y-auto
  ${showDetail ? "block" : "hidden lg:block"}`}
          >
            {selectedNotice ? (
              <>
                {/* Mobile Back Button */}
                <button
                  onClick={() => setShowDetail(false)}
                  className="btn btn-ghost btn-sm mb-4 lg:hidden"
                >
                  ← Back
                </button>

                <h2 className="text-2xl font-bold mb-2">
                  {selectedNotice.title}
                </h2>

                <p className="text-xl opacity-60 mb-4">{selectedNotice.date}</p>

                <p className="leading-relaxed text-base">
                  {selectedNotice.description}
                </p>
              </>
            ) : (
              <p className="opacity-60">Select a notice to view details</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;
