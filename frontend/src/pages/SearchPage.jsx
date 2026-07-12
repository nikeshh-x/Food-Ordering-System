import React, { useEffect, useState } from "react";
import PublicLayout from "../components/PublicLayout";
import {
  Link,
  useParams,
  useLocation,
  useSearchParams,
} from "react-router-dom";

const SearchPage = () => {
  const query = new URLSearchParams(useLocation().search).get("q") || "";

  const [foods, setFoods] = useState([]);
  useEffect(() => {
    if (query) {
      fetch(`http://127.0.0.1:8000/api/food_search/?q=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setFoods(data);
        });
    }
  }, [query]);

  return (
    <PublicLayout>
      <div className="container mx-auto px-8 py-6">
        <h3 className="text-center text-gray-600 font-bold text-3xl">
          Results for: {query}
        </h3>

        {foods.length === 0 ? (
          <p className="text-center font-semibold mt-8">No foods Found</p>
        ) : (
          <div className="grid grid-cols-4 gap-4 my-4">
            {foods.map((food) => (
              <div
                key={food.id}
                className="bg-white shadow rounded hover:scale-105 hover:shadow-2xl transition duration-150"
              >
                <img
                  src={`http://127.0.0.1:8000/${food.image}`}
                  className="h-50 w-full object-cover rounded-t"
                />
                <div className="p-3">
                  <h4 className="font-semibold text-2xl">
                    <Link>{food.item_name}</Link>
                  </h4>

                  <p className="text-gray-400">
                    {food.item_description?.slice(0, 40)}...
                  </p>

                  <div className="flex items-center justify-between pt-6">
                    <span className="font-bold text-2xl">
                      {food.item_price}
                    </span>
                    {food.is_available ? (
                      <Link className="px-4 py-2 bg-gray-700 text-white font-semibold rounded hover:bg-white hover:text-gray-700 hover:border border-gray-700">
                        Order Now
                      </Link>
                    ) : (
                      <buton disabled className="px-4 py-2 bg-gray-700 text-white font-semibold rounded  border-gray-700 cursor-not-allowed">
                        Unavailable
                      </buton>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
};

export default SearchPage;
