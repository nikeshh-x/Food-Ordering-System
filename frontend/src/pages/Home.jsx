import React from "react";
import PublicLayout from "../components/PublicLayout";

const Home = () => {
  return (
    <PublicLayout>
      {/* hero */}
      <section
        className="w-full h-150 bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      >
        <div className="w-full h-full items-center flex justify-center bg-black/40">
          <div className="text-center text-white space-y-4">
            <h1 className="text-white text-4xl md:text-6xl font-bold">
              Welcome to Our Food Ordering System
            </h1>
            <form method="GET" action={"/search"}>
              <input
                type="text"
                name="q"
                placeholder="Search for food..."
                className="bg-white text-gray-800 placeholder:text-gray-500 border border-gray-300 rounded-l-md  py-2 px-4 focus:outline-none focus:ring-2 focus:ring-neutral-300 md:w-96 placeholder:italic"
              />
              <button
                type="submit"
                className="bg-neutral-700 hover:bg-neutral-800 text-white font-bold py-2.5 px-4 rounded-r-md"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/*  */}
      <section></section>
    </PublicLayout>
  );
};

export default Home;
