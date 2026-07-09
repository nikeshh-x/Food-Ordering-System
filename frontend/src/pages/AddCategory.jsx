import React, { useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

const AddCategory = () => {
  const [categoryName, setCategoryName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/add-category/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category_name: categoryName }),
      });

      const data = await response.json();

      if (response.status === 201) {
        toast.success(data.message);
      } else {
        toast.error('Failed to add Category');
      }
      setCategoryName("")
    } catch (error) {
      console.error(error);
      toast.error("Error Connecting to server");
    }
  };
  return (
    <AdminLayout>
      <ToastContainer position="top-right" />
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8">
          <div className="p-4 shadow-md rounded">
            <h4 className="mb-4">Add Category</h4>

            <form onSubmit={handleSubmit} className="space-y-4 w-full">
              <input
                type="text"
                placeholder="Enter Category Name"
                className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                required
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
              />
              <button
                type="submit"
                className="w-full mt-2 bg-blue-500 py-2 rounded-lg text-white font-semibold"
              >
                Add Category
              </button>
            </form>
          </div>
        </div>
        <div className="col-span-4">Will Add something here later</div>
      </div>
    </AdminLayout>
  );
};

export default AddCategory;
