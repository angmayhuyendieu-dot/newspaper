import { useEffect, useState } from "react";
import { useArticles } from "../hooks/useArticles";
import { resolvePublicAssetUrl } from "../lib/supabase";
import { Link } from "react-router-dom";
import type { Article } from "../types/article.type";

export default function NewsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: articles } = useArticles({
    pagination: { pageSize: 8 }, // request up to 8, but could be less
  });

  const items = articles?.items ?? [];

  // Split dynamically into two halves
  const mid = Math.ceil(items.length / 2);
  const firstHalf = items.slice(0, mid);
  const secondHalf = items.slice(mid);

  // Find max slides count (so both sides scroll together)
  const slidesCount = Math.max(firstHalf.length, secondHalf.length) || 1;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesCount);
    }, 5000);
    return () => clearInterval(interval);
  }, [slidesCount]);

  const renderSlide = (item: Article, i: number) => (
    <Link
      to={`/article/${item.id}`}
      key={i}
      className="flex-shrink-0 w-full flex cursor-pointer"
    >
      <img
        src={
          item.coverImage
            ? resolvePublicAssetUrl(item.coverImage)
            : "https://www.w3schools.com/images/w3schools_green.jpg"
        }
        alt={item.title}
        className="w-20 h-20 object-cover bg-gray-200"
      />
      <div className="flex items-center bg-gray-100 px-3 h-20 flex-1">
        <span className="text-gray-600 font-semibold hover:text-blue-600 line-clamp-2">
          {item.title}
        </span>
      </div>
    </Link>
  );

  return (
    <div className="w-full py-1">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Slider */}
          <div className="overflow-hidden">
            <div
              className="relative w-full h-20 flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {firstHalf.map(renderSlide)}
            </div>
          </div>

          {/* Second Slider */}
          <div className="overflow-hidden">
            <div
              className="relative w-full h-20 flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {secondHalf.map(renderSlide)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
