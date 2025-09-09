import React, { useState } from "react";
import { FaSearch, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCategories } from "../hooks/useCategories";

export default function Navbar(): React.JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: categories } = useCategories();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="w-full p-0 mb-3">
      <nav className="relative flex flex-wrap items-center justify-between bg-gray-100 py-2 px-4 lg:px-5">
        <Link
          to="/"
          className="text-2xl font-bold text-gray-800 uppercase lg:hidden"
        >
          <span className="text-blue-500">News</span>Room
        </Link>
        <button
          type="button"
          className="lg:hidden text-gray-800"
          onClick={toggleMenu}
        >
          <FaBars size={24} />
        </button>
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } w-full lg:flex lg:justify-between lg:px-3`}
        >
          <div className="flex flex-col lg:flex-row lg:mr-auto py-0">
            <Link
              to="/"
              className="block lg:inline-block px-3 py-2 text-gray-800 hover:text-blue-500 active:text-blue-500 font-medium"
            >
              Home
            </Link>
            <div className="relative group">
              <button className="block w-full text-left lg:inline-block px-3 py-2 text-gray-800 hover:text-blue-500 font-medium focus:outline-none">
                Categories
              </button>
              <div className="absolute left-0 hidden group-hover:block lg:top-full z-10">
                <div className="mt-2 lg:bg-white lg:rounded-lg lg:shadow-md max-h-60 overflow-y-auto p-2">
                  {categories &&
                    categories.items.length > 0 &&
                    categories.items.map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.id}`}
                        className="block px-4 py-2 text-gray-800 hover:bg-gray-200 rounded"
                      >
                        {category.title}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
            <Link
              to="/contact"
              className="block lg:inline-block px-3 py-2 text-gray-800 hover:text-blue-500 font-medium"
            >
              Contact
            </Link>
          </div>
          <div className="relative w-full lg:w-auto max-w-xs ml-auto">
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              placeholder="Keyword"
            />
            <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-600">
              <FaSearch size={20} />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
