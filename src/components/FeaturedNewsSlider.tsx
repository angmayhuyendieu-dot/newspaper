import { useState, useRef } from "react";
import { useArticles } from "../hooks/useArticles";
import { resolvePublicAssetUrl } from "../lib/supabase";
import { Link } from "react-router-dom";

export default function FeaturedNewsSlider() {
  const { data: featuredNews } = useArticles({
    pagination: { pageSize: 5 },
  });

  const [scrollPosition, setScrollPosition] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const container = sliderRef.current;
    const cardWidth = container.querySelector("div")?.clientWidth || 300;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;

    const newPosition = scrollPosition + scrollAmount;
    if (
      newPosition >= 0 &&
      newPosition <= container.scrollWidth - container.clientWidth
    ) {
      setScrollPosition(newPosition);
      container.scrollTo({
        left: newPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="container mx-auto py-3">
      <div className="flex items-center justify-between bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Featured</h3>
        <Link
          to="/category/featured"
          className="text-gray-600 font-medium hover:text-blue-600"
        >
          View All
        </Link>
      </div>

      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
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

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex overflow-x-hidden scroll-smooth gap-4 py-2"
        >
          {featuredNews?.items &&
            featuredNews.items.map((item) => (
              <div key={item.id} className="flex-shrink-0 w-[300px]">
                <Link
                  to={`/article/${item.id}`}
                  className="relative block overflow-hidden h-[300px] group"
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={
                      item.coverImage
                        ? resolvePublicAssetUrl(item.coverImage)
                        : "https://www.w3schools.com/images/w3schools_green.jpg"
                    }
                    alt={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 p-4 text-white">
                    <div className="mb-1 text-sm">
                      {item.categories?.[0]?.id ? (
                        <Link
                          to={`/category/${item.categories[0].id}`}
                          className="text-white hover:text-blue-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.categories[0].title}
                        </Link>
                      ) : (
                        <span className="text-gray-300">Uncategorized</span>
                      )}
                      <span className="px-1 text-white">/</span>
                      <span className="text-white">
                        {item.publishedAt
                          ? new Date(item.publishedAt).toLocaleDateString()
                          : new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="block text-xl font-bold text-white hover:text-blue-300">
                      {item.title}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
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
      </div>
    </div>
  );
}
