import bannerBg from "../../../src/assets/bg.webp";
import person from "../../../src/assets/men1.jpg";

const Banner = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: "100px" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
          {/* Image Card */}
          <div className="border-2 border-[#026670] p-3 rounded-2xl w-full sm:w-80 md:w-96">
            <img
              src={person}
              alt="Principal"
              className="w-full rounded-lg shadow-2xl"
            />
            <p className="text-[#026670] text-xl font-bold text-center mt-4 font-bangla">
              অধ্যক্ষের বাণী
            </p>
          </div>

          {/* Text Section */}
          <div className="w-full text-center lg:text-left">
            <h1 className="text-[#212529] text-xl sm:text-2xl font-bold">
              Welcome Message
            </h1>

            <p className="text-[#026670] py-3 text-xl sm:text-2xl lg:text-3xl font-bold">
              Al-Hera Pre-Cadet and Model Madrasa
            </p>

            <hr className="border-[#026670] my-2" />

            <h2 className="text-[#212529] text-xl sm:text-2xl font-bold font-bangla mt-2">
              বিসমিল্লাহির রাহমানির রাহীম
            </h2>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-3 font-bangla">
              আলহামদুলিল্লাহ, ওয়াসসালাতু ওয়াসসালামু আলা রাসূলিল্লাহ। আম্মা
              বা'দ- সর্বশ্রেষ্ঠ জাতি মুসলিম উম্মাহ...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
