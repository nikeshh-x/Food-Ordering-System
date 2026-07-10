import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuUsers,
  LuSearch,
  LuStar,
  LuBellDot,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import { GrInProgress } from "react-icons/gr";
import { TbLogout2 } from "react-icons/tb";
import { MdOutlineDeliveryDining, MdOutlineCancel } from "react-icons/md";

import {
  IoFastFoodSharp,
  IoDocument,
  IoCheckmarkDoneSharp,
} from "react-icons/io5";
import { TbCategoryPlus, TbCategory, TbBasketCancel } from "react-icons/tb";
import { MdOutlineCategory } from "react-icons/md";

const AdminSidebar = ({ collapsed = false, onToggleCollapse }) => {
  const [openMenus, setopenMenus] = useState({
    category: false,
    food: false,
    orders: false,
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate("/admin-login/");
  };

  const toggleMenu = (menu) => {
    setopenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const labelClass = collapsed ? "hidden" : "inline";

  return (
    <aside
      className={`bg-neutral-700 text-white h-screen shrink-0 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Sidebar Upper Group */}
      <div>
        {/* top logo and toggle */}
        <div className="mb-6 flex items-center justify-between border-b border-neutral-300 p-4">
          <h3 className={`font-bold ${collapsed ? "text-sm" : "text-lg"}`}>
            {collapsed ? "FOS" : "Food Ordering System"}
          </h3>

          <button
            type="button"
             onClick={onToggleCollapse}
            className="rounded-md bg-neutral-600 p-2 transition hover:bg-neutral-500"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <LuChevronRight size={18} /> : <LuChevronLeft size={18} />}
          </button>
        </div>

        {/* Sidebar Items */}
        <div className="px-3">
          <ul className="flex flex-col gap-2">
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <LuLayoutDashboard />
                <span className={labelClass}>Dashboard</span>
              </Link>
            </li>
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <LuUsers />
                <span className={labelClass}>Users</span>
              </Link>
            </li>
            {/* DropDown 1 */}
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <button
                onClick={() => toggleMenu("category")}
                className="text-white no-underline flex items-center gap-2 w-full"
              >
                <MdOutlineCategory />
                <span className={labelClass}>Food Category</span>
              </button>
            </li>
            {!collapsed && openMenus.category && (
              <div className="flex flex-col gap-2 ml-6">
                <Link to='/add-category' className="flex items-center gap-2">
                  <TbCategoryPlus />
                  <span className={labelClass}>Add Category</span>
                </Link>
                <Link to='/manage-category' className="flex items-center gap-2">
                  <TbCategory />
                  <span className={labelClass}>Manage Category</span>
                </Link>
              </div>
            )}

            {/* DropDown 2 */}
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <button
                onClick={() => toggleMenu("food")}
                className="text-white no-underline flex items-center gap-2 w-full"
              >
                <IoFastFoodSharp />
                <span className={labelClass}>Food Item</span>
              </button>
            </li>
            {!collapsed && openMenus.food && (
              <div className="flex flex-col gap-2 ml-6">
                <Link to={'/add-food'} className="flex items-center gap-2">
                  <TbCategoryPlus />
                  <span className={labelClass}>Add FoodItem</span>
                </Link>
                <Link to={'/manage-food'} className="flex items-center gap-2">
                  <TbCategory />
                  <span className={labelClass}>Manage FoodItem</span>
                </Link>
              </div>
            )}
            {/* DropDown 3 */}
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <button
                onClick={() => toggleMenu("orders")}
                className="text-white no-underline flex items-center gap-2 w-full"
              >
                <IoFastFoodSharp />
                <span className={labelClass}>Orders</span>
              </button>
            </li>
            {!collapsed && openMenus.orders && (
              <div className="flex flex-col gap-2 ml-6">
                <Link className="flex items-center gap-2">
                  <MdOutlineCancel />
                  <span className={labelClass}>Not Confirmed</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <IoCheckmarkDoneSharp />
                  <span className={labelClass}>Confirmed</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <GrInProgress />
                  <span className={labelClass}>Being Prepared</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <TbCategory />
                  <span className={labelClass}>Food Pickup</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <MdOutlineDeliveryDining />
                  <span className={labelClass}>Delivered</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <TbBasketCancel />
                  <span className={labelClass}>Cancelled</span>
                </Link>
                <Link className="flex items-center gap-2">
                  <TbCategory />
                  <span className={labelClass}>All Orders</span>
                </Link>
              </div>
            )}

            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <LuSearch />
                <span className={labelClass}>Search</span>
              </Link>
            </li>
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <LuStar />
                <span className={labelClass}>Manage Reviews</span>
              </Link>
            </li>
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <LuBellDot />
                <span className={labelClass}>Notifications</span>
              </Link>
            </li>
            <li className="bg-neutral-600 p-2 rounded-md hover:bg-neutral-500">
              <Link className="text-white no-underline flex items-center gap-2">
                <IoDocument />
                <span className={labelClass}>Reports</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Sidebar lower part */}
      <div className="border-t flex p-3 mb-1 px-4 items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className={`w-8 h-8 rounded-full bg-neutral-100 ${collapsed ? 'hidden' : 'block'}`}></div>
          <div className={`flex justify-between items-center overflow-hidden transition-all ${labelClass}`}>
            <div className="leading-4">
              <h4 className="font-semibold">Admin</h4>
              <p className="text-xs text-neutral-100">fms@admin.com</p>
            </div>
          </div>
        </div>
        <button onClick={handleLogout}><TbLogout2 size={28} /></button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
