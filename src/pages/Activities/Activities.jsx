import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import bannerBg from "../../assets/bg.webp";
import banner1 from "../../assets/banner1.png";
import banner2 from "../../assets/banner2.png";
import banner3 from "../../assets/banner3.png";

// 🔹 dynamic images (admin controlled later)
const activityImages = [
  { id: 1, image: banner1 },
  { id: 2, image: banner2 },
  { id: 3, image: banner3 },
];

const Activities = () => {
  return (
    <section
      className="relative py-14"
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundSize: "120px",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-white/85"></div>

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <h1 className="text-[#026670] text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8">
          Our Activities
        </h1>

        <Carousel
          autoPlay
          infiniteLoop
          interval={4000}
          showThumbs={false}
          showStatus={false}
          swipeable
          emulateTouch
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          {activityImages.map((item) => (
            <div
              key={item.id}
              className="relative w-full
                h-55
                sm:h-80
                md:h-105
                lg:h-130"
            >
              <img
                src={item.image}
                alt="Activity"
                className="w-full h-full object-center"
              />

              {/* optional gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-t to-transparent"></div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default Activities;
