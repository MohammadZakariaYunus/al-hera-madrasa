import { Link, NavLink } from "react-router";

const Navbar = () => {
  const navItems = (
    <>
      <li>
        <NavLink to="/">হোম</NavLink>
      </li>
      <li>
        <details>
          <summary>পরিচিতি</summary>
          <ul className="p-2 bg-green-100 w-60 z-1">
            <li>
              <a>এক নজরে মাদরাসা </a>
            </li>
            <li>
              <a>বৈশিষ্ট্য</a>
            </li>
            <li>
              <a>প্রতিষ্ঠার পরিকল্পনা</a>
            </li>
          </ul>
        </details>
      </li>
      <li>
        <details>
          <summary>একাডেমিক</summary>
          <ul className="p-2 bg-green-100 w-60 z-1">
            <li>
              <a>আমাদের কার্যক্রম</a>
            </li>
            <li>
              <a>আমাদের পাঠ্যক্রম</a>
            </li>
            <li>
              <a>শ্রেণী শিক্ষক এর তালিকা</a>
            </li>
            <li>
              <a>পরীক্ষার নোটিশ</a>
            </li>
            <li>
              <a>পরীক্ষার রুটিন</a>
            </li>
            <li>
              <a>ফলাফল</a>
            </li>
            <li>
              <a>ছুটির তালিকা</a>
            </li>
          </ul>
        </details>
      </li>
      <li>
        <details>
          <summary>ভর্তি</summary>
          <ul className="p-2 bg-green-100 w-60 z-1">
            <li>
              <Link>ভর্তি বিজ্ঞপ্তি</Link>
            </li>
            <li>
              <Link>ভর্তি প্রক্রিয়া</Link>
            </li>
            <li>
              <Link>শ্রেণী শিক্ষক এর তালিকা</Link>
            </li>
            <li>
              <Link>পরীক্ষার নোটিশ</Link>
            </li>
            <li>
              <Link>পরীক্ষার রুটিন</Link>
            </li>
            <li>
              <Link>ফলাফল</Link>
            </li>
            <li>
              <Link>ছুটির তালিকা</Link>
            </li>
          </ul>
        </details>
      </li>
      <li>
        <details>
          <summary>লগইন</summary>
          <ul
            className="p-2 bg-green-100 w-60 z-1"
            style={{
              backgroundImage: "",
            }}
          >
            <li>
              <Link>এডমিন লগইন</Link>
            </li>
            <li>
              <Link>শিক্ষক লগইন</Link>
            </li>
            <li>
              <Link>শিক্ষার্থী লগইন</Link>
            </li>
          </ul>
        </details>
      </li>
    </>
  );
  return (
    <div className="navbar bg-green-100 text-black font-bold shadow-sm">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-center">
        {/* Center links */}
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal bg-green-100 text-xl gap-2">
            {navItems}
          </ul>
        </div>

        {/* Right hamburger (mobile only) */}
        <div className="lg:hidden absolute right-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-green-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
