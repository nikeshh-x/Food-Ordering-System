import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Link } from "react-router-dom";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { IoMdSearch } from "react-icons/io";
import { CSVLink } from "react-csv";
import { FaFileCsv } from "react-icons/fa6";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/categories/")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setAllCategories(data);
      });
  }, []);

  const handleSearch = (e) => {
    const keyword = e.toLowerCase();
    if (!keyword) {
      setCategories(allCategories);
    } else {
      const filterd = allCategories.filter((c) =>
        c.category_name.toLowerCase().includes(keyword),
      );
      setCategories(filterd);
    }
  };
  return (
    <AdminLayout>
      <div className="p-4 shadow-md rounded">
        <div className="flex justify-between items-start">
          {/* Right */}
          <div>
            <h4 className="text-2xl font-bold text-gray-600">
              Manage Category
            </h4>
            <p className="text-sm text-gray-400 pt-3">
              Total Categories:{" "}
              <span className="font-bold text-white bg-gray-600 px-2 py-1 ml-2 rounded">
                {categories.length}
              </span>
            </p>
          </div>
          {/* Left */}
          <div className="flex items-center justify-between border border-gray-300 rounded-lg px-3">
            <input
              type="text"
              className="rounded-lg p-2 focus:outline-none"
              placeholder="Search Category"
              onChange={(e) => handleSearch(e.target.value)}
            />
            <IoMdSearch size={22} />
          </div>
        </div>

        <div className="flex mt-4 justify-end ">
          <CSVLink
            data={categories}
            filename={'Category_List'}
            className="bg-green-400 px-4 py-2 rounded-xl text-white font-bold flex gap-2 items-center"
          >
            <FaFileCsv size={20} />
            Export to CSV
          </CSVLink>
        </div>

        <div className="mt-10 ">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  S.No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Creation Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categories.map((category, index) => (
                <tr key={category.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {category.category_name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(category.creation_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Link
                        to="/edit-category/"
                        className="inline-flex items-center justify-center rounded bg-blue-500 p-2 text-white hover:bg-blue-700"
                        aria-label="Edit category"
                      >
                        <LuPencil size={16} />
                      </Link>
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded bg-red-500 p-2 text-white hover:bg-red-700"
                        aria-label="Delete category"
                      >
                        <LuTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManageCategory;
