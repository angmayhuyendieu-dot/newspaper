import { useState, useRef } from "react";
import { useCategories } from "../hooks/useCategories";
import { useArticles } from "../hooks/useArticles";
import { resolvePublicAssetUrl } from "../lib/supabase";
import { Link } from "react-router-dom";

interface CategoryNewsProps {
  categoryName: string;
  categoryId?: string;
}

const CategoryNewsSection = ({
  categoryName,
  categoryId,
}: CategoryNewsProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const { data: articles } = useArticles({ categoryId });

  // Use articles length or default to 1 if empty
  const slidesCount =
    articles?.items && articles.items.length > 0 ? articles.items.length : 1;

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slidesCount - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev < slidesCount - 1 ? prev + 1 : 0));
  };

  return (
    <div className="lg:w-1/2 py-3 px-3">
      <div className="bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">{categoryName}</h3>
      </div>
      <div className="relative">
        {/* Navigation Buttons only if there's article */}
        {articles?.items && articles.items.length > 0 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-1 rounded-full"
            >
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
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-1 rounded-full"
            >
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
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Slider */}
        <div ref={sliderRef} className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {articles?.items ? (
              // Render actual articles if available
              articles.items.map((article) => (
                <div key={article.id} className="w-full flex-shrink-0">
                  <div className="relative">
                    <Link to={`/article/${article.id}`}>
                      <img
                        className="w-full h-[280px] object-contain bg-gray-200"
                        src={
                          article.coverImage
                            ? resolvePublicAssetUrl(article.coverImage)
                            : "https://www.w3schools.com/images/w3schools_green.jpg"
                        }
                        alt={article.title}
                      />
                    </Link>
                    <div className="bg-gray-100 p-4">
                      <div className="mb-2 text-sm">
                        {categoryId ? (
                          <Link
                            to={`/category/${categoryId}`}
                            className="text-blue-600 hover:underline"
                          >
                            {categoryName}
                          </Link>
                        ) : (
                          <span className="text-gray-600">{categoryName}</span>
                        )}
                        <span className="px-1 text-gray-500">/</span>
                        <span className="text-gray-500">
                          {article.publishedAt
                            ? new Date(article.publishedAt).toLocaleDateString()
                            : new Date(article.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <Link
                        to={`/article/${article.id}`}
                        className="block text-lg font-bold text-gray-800 hover:text-blue-600"
                      >
                        {article.title}
                      </Link>
                      {article.excerpt && (
                        <p className="text-gray-600 mt-1 line-clamp-2">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Placeholder slides when no articles are available
              <div key="1" className="w-full flex-shrink-0">
                <div className="relative">
                  <div className="w-full h-[280px] bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">No image available</span>
                  </div>
                  <div className="bg-gray-100 p-4">
                    <div className="mb-2 text-sm">
                      {categoryId ? (
                        <Link
                          to={`/category/${categoryId}`}
                          className="text-blue-600 hover:underline"
                        >
                          {categoryName}
                        </Link>
                      ) : (
                        <span className="text-gray-600">{categoryName}</span>
                      )}
                      <span className="px-1 text-gray-500">/</span>
                      <span className="text-gray-500">No date</span>
                    </div>
                    <span className="block text-lg font-bold text-gray-800">
                      No articles available
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-3">
          {articles?.items &&
            articles.items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 w-2 mx-1 rounded-full transition-all duration-300 transform 
          ${
            currentSlide === index
              ? "bg-blue-600 scale-125"
              : "bg-gray-300 hover:bg-gray-400 hover:scale-110"
          }`}
              ></button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default function CategoryNewsSlider() {
  const {
    data: categories,
    isLoading: loadingCategories,
    error: categoriesError,
  } = useCategories({
    pagination: { pageSize: 4 },
  });

  // Loading state
  if (loadingCategories) {
    return (
      <div className="container mx-auto py-8 text-center">
        <div className="animate-pulse">Loading categories...</div>
      </div>
    );
  }

  // Error state
  if (categoriesError || !categories) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-red-500">Error loading categories</div>
      </div>
    );
  }

  // Get main categories for display
  const mainCategories = categories.items;

  return (
    <div className="container mx-auto">
      <div className="flex flex-wrap -mx-3">
        {mainCategories.slice(0, 2).map((category) => (
          <CategoryNewsSection
            key={category.id}
            categoryName={category.title}
            categoryId={category.id}
          />
        ))}
      </div>
      <div className="flex flex-wrap -mx-3">
        {mainCategories.slice(2, 4).map((category) => (
          <CategoryNewsSection
            key={category.id}
            categoryName={category.title}
            categoryId={category.id}
          />
        ))}
      </div>
    </div>
  );
}
