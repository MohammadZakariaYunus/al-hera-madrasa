import { Link } from "react-router";
import DigitalClock from "../../DigitalClock/DigitalClock";

const Helpline = () => {
  return (
    <div class="flex justify-center bg-white">
      <div className="top flex flex-col lg:flex-row justify-between items-center p-2 mb-1px gap-8 md:gap-16  ">
        <div>
          <img src="" alt="Logo" className="w-28" />
        </div>
        <div className="flex flex-col items-center gap-2 max-w-[90%] text-center">
          <p className="text-3xl font-bold text-black">
            مدرسة الهرعة الإعدادية والنموذجية
          </p>
          <p className="text-3xl font-bold text-blue-800">
            আল-হেরা প্রি-ক্যাডেট অ্যান্ড মডেল মাদরাসা
          </p>
          <p className="text-3xl font-bold text-black">
            Al-Hera Pre-Cadet and Model Madrasa
          </p>

          <p className=" font-bold text-black">
            পূর্ব নলতা, কালিগঞ্জ, সাতক্ষীরা
          </p>
          <p className="font-bold text-black">
            EIIN: 000000 || কেন্দ্র কোড :000 || মাদ্রাসা কোড : 00000 || Hotline
            : 01960-014680 ||
            <span> Office Time: 8:00 AM থেকে 5:00 PM</span>
          </p>
          <DigitalClock />
        </div>

        <div className="dropdown dropdown-center lg:dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 bg-[#026670] border-none text-white px-3 py-4 lg:px-4 lg:py-5 cursor-pointer"
          >
            Online Admission
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-[#026670] items-center rounded-box z-1 w-60 p-2 shadow-sm"
          >
            <li className="text-lg">
              <Link>প্লে গ্রুপ - নবম শ্রেণী (বিজ্ঞান)</Link>
            </li>
            <li className="text-lg">
              <Link>নুরানী বিভাগ</Link>
            </li>
            <li className="text-lg">
              <Link>নাজেরা বিভাগ</Link>
            </li>
            <li className="text-lg">
              <Link> হিফজ বিভাগ</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Helpline;
