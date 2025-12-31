import mosqueBg from "../../assets/mosque.png";
import NoticeBoard from "../NoticeBoard/NoticeBoard";
import DigitalClock from "../DigitalClock/DigitalClock";

const Home = () => {
  return (
    <div className="hero min-h-screen bg-linear-to-r from-green-100 to-white">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img src={mosqueBg} className="max-w-sm rounded-lg " />
        <div className="hero-text font-bold text-gray-800 text-center md:text-left md:w-2/3">
          <h1 className="text-4xl font-bold">
            আল-হেরা প্রি-ক্যাডেট অ্যান্ড মডেল মাদরাসায় আপনাকে স্বাগতম
          </h1>
          <p className="mt-2.5 font-normal md:text-xl text-gray-700 text-lg md:w-4/6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
