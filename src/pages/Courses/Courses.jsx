import bannerBg from "../../assets/bg.webp";
import { BookMarked, Sparkles, Library, GraduationCap } from "lucide-react";
import cardBg from "../../assets/card-bg.webp";
const courses = [
  {
    title: "হিফজ বিভাগ",
    icon: BookMarked,
  },
  {
    title: "নূরানী বিভাগ",
    icon: Sparkles,
  },
  {
    title: "কিতাব বিভাগ",
    icon: Library,
  },
  {
    title: "একাডেমিক বিভাগ",
    icon: GraduationCap,
  },
];

const Courses = () => {
  return (
    <section
      className="relative py-20"
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundSize: "140px",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-[#026670] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Our Courses For Students
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          ইসলামি ও আধুনিক শিক্ষার সমন্বয়ে গঠিত আমাদের পাঠ্যক্রমসমূহ
        </p>

        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6"
                style={{ backgroundImage: `url(${cardBg})` }}
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-white/80 text-[#026670] mb-4 group-hover:scale-110 transition">
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h2 className="text-lg font-bold text-gray-800 mb-3">
                  {course.title}
                </h2>

                {/* Button */}
                <button className="btn btn-sm btn-outline border-[#026670] text-[#026670] hover:bg-[#026670] hover:text-white">
                  বিস্তারিত
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Courses;
