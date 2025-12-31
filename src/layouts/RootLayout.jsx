import { Outlet } from "react-router";
import Navbar from "../pages/Shared/Navbar/Navbar";
import Helpline from "../pages/Shared/Helpline/Helpline";
import Footer from "../pages/Shared/Footer/Footer";
import Banner from "../pages/Banner/Banner";
import Activities from "../pages/Activities/Activities";
import Courses from "../pages/Courses/Courses";
import Marquee from "../pages/Marquee/Marquee";
import NoticeBoard from "../pages/NoticeBoard/NoticeBoard";

const RootLayout = () => {
  return (
    <div>
      <Helpline></Helpline>
      <Navbar></Navbar>
      <Marquee></Marquee>
      <Outlet></Outlet>
      <NoticeBoard></NoticeBoard>
      <Banner></Banner>
      <Courses></Courses>
      <Activities></Activities>
      <Footer></Footer>
    </div>
  );
};

export default RootLayout;
