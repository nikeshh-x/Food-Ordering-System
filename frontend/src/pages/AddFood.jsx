import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

const AddFood = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category: "",
    item_name: "",
    item_price: "",
    item_description: "",
    image: null,
    item_quantity: "",
  });

  const resetForm = () => {
    setFormData({
      category: "",
      item_name: "",
      item_price: "",
      item_description: "",
      image: null,
      item_quantity: "",
    });
    // Reset file input
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = "";
  };

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/categories/")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData()
    data.append('category',formData.category)
    data.append('item_name',formData.item_name)
    data.append('item_description',formData.item_description)
    data.append('item_price',formData.item_price)
    data.append('item_quantity',formData.item_quantity)
    data.append('image',formData.image)
    try {
      const response = await fetch("http://127.0.0.1:8000/api/add-food-item/", {
        method: "POST",
        body: data
      });

      const result = await response.json();

      if (response.status === 201) {
        toast.success(result.message);
        resetForm()
      } else {
        toast.error(result.message);
      }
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
            <h4 className="mb-4">Add FoodItem</h4>

            <form
              onSubmit={handleSubmit}
              encType="multipart/form-data"
              className="space-y-4 w-full"
            >
              {/* Category */}
              <div>
                <label>Food Category</label>
                <select
                  name="category"
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  onChange={handleChange}
                  value={formData.category}
                >
                  <option value="">Select Category</option>
                  {categories.map((category, index) => (
                    <option key={category.id} value={category.id}>
                      {category.category_name}
                    </option>
                  ))}
                </select>
              </div>
              {/* Name */}
              <div>
                <label>FoodItem Name</label>
                <input
                  name="item_name"
                  type="text"
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  placeholder="Food Name"
                  onChange={handleChange}
                  value={formData.item_name}
                />
              </div>
              {/* Desc */}
              <div>
                <label>Description</label>
                <textarea
                  name="item_description"
                  rows={4}
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  placeholder="Food Description ..."
                  onChange={handleChange}
                  value={formData.item_description}
                />
              </div>
              {/* Quantity */}
              <div>
                <label>Food Quantity</label>
                <input
                  name="item_quantity"
                  type="text"
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  placeholder="Eg. Two Pieces, Large, Small"
                  onChange={handleChange}
                  value={formData.item_quantity}
                />
              </div>
              {/* Price */}
              <div>
                <label>Item Price</label>
                <input
                  name="item_price"
                  type="number"
                  step={"any"}
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  placeholder="Item Price"
                  onChange={handleChange}
                  value={formData.item_price}
                />
              </div>
              {/* Image */}
              <div>
                <label>Item Image</label>
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
                  onChange={handleFileChange}
                />
              </div>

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

export default AddFood;
