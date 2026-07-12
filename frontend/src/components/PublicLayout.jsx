import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoFastFood, IoMenu } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";
import { LuLogIn } from "react-icons/lu";
import { RiAdminLine } from "react-icons/ri";
import { TiUserAdd } from "react-icons/ti";

const PublicLayout = ({ children }) => {
  const [isMobile, setIsMobile] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobile(!isMobile);
  };
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex shrink-0 items-center justify-between">
          <div>
            <h2 className="font-bold text-2xl hover:text-yellow-500 cursor-pointer transition">Food Ordering System</h2>
          </div>

          <ul className="md:flex items-center gap-6 hidden">
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <FaHome size={20} />
                Home
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <IoFastFood size={20} />
                Menu
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <TbTruckDelivery size={20} />
                Track
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <TiUserAdd size={20} />
                Register
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <LuLogIn size={20} />
                Login
              </Link>
            </li>
            <li>
              <Link
                to={"/admin-login"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <RiAdminLine size={20} />
                Admin
              </Link>
            </li>
          </ul>

          {/* hamburger */}
          <button onClick={toggleMobileMenu} className="md:hidden">
            <IoMenu size={25} />
          </button>
        </div>

        {/* mobile menu */}
        <div
          className={`md:hidden ${isMobile ? "block" : "hidden"} bg-white shadow`}
        >
          <ul className="flex items-center gap-6 md:hidden flex-col">
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <FaHome size={20} />
                Home
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <IoFastFood size={20} />
                Menu
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <TbTruckDelivery size={20} />
                Track
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <TiUserAdd size={20} />
                Register
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <LuLogIn size={20} />
                Login
              </Link>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center gap-2 text-lg font-semibold"
              >
                {" "}
                <RiAdminLine size={20} />
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="grow">{children}</div>
      {/* footer */}
      <footer className="bg-gray-800 text-white py-4 shrink-0">
        <div className="container mx-auto px-4 text-center">
          <p>
            &copy; {new Date().getFullYear()} Food Ordering System. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
