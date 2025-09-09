import { useCategories } from "../hooks/useCategories";
import { Link } from "react-router-dom";

export default function CategoryList() {
  const { data: categories, isLoading } = useCategories({
    pagination: {
      pageSize: 4,
    },
  });

  return (
    <div className="container mx-auto py-3">
      <div className="flex items-center justify-between bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Categories</h3>
        <Link
          to="/categories"
          className="text-gray-600 font-medium hover:text-blue-600"
        >
          View All
        </Link>
      </div>

      <div className="space-y-3">
        {isLoading
          ? // Loading state
            [0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className="w-full h-20 bg-gray-200 animate-pulse"
              ></div>
            ))
          : categories &&
            categories.items.length > 0 &&
            categories.items.map((category) => (
              <div key={category.id} className="relative overflow-hidden h-20">
                <div className="w-full h-20 bg-gray-200"></div>
                <Link
                  to={`/category/${category.id}`}
                  className="absolute inset-0 flex items-center justify-center bg-slate-900 bg-opacity-40 hover:bg-opacity-60 transition-all"
                >
                  <span className="text-xl font-medium text-white">
                    {category.title}
                  </span>
                </Link>
              </div>
            ))}
      </div>
    </div>
  );
}
