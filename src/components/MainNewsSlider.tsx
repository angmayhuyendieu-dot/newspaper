import { useState, useEffect } from "react";
import { useArticles } from "../hooks/useArticles";
import { resolvePublicAssetUrl } from "../lib/supabase";
import { Link } from "react-router-dom";

export default function MainNewsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: articles, isLoading: loadingArticles } = useArticles({
    pagination: { pageSize: 5 },
  });

  // Calculate slides count based on available articles
  const slidesCount =
    articles?.items && articles.items.length > 0 ? articles.items.length : 1;

  useEffect(() => {
    const interval = setInterval(() => {
      if (articles?.items && articles.items.length > 0) {
        setCurrentSlide((prev) => (prev + 1) % slidesCount);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [articles, slidesCount]);

  return (
    <div className="container mx-auto py-3">
      <div className="relative overflow-hidden h-[435px]">
        {loadingArticles ? (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <div className="animate-pulse text-gray-400">
              Loading articles...
            </div>
          </div>
        ) : articles?.items ? (
          articles.items.map((article, index) => (
            <div
              key={article.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="relative overflow-hidden h-full">
                <img
                  className="object-contain w-full h-full bg-gray-200"
                  src={
                    article.coverImage
                      ? resolvePublicAssetUrl(article.coverImage)
                      : "https://www.w3schools.com/images/w3schools_green.jpg"
                  }
                  alt={article.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <div className="mb-2">
                    <Link
                      to={`/article/${article.id}`}
                      className="text-white hover:text-blue-300"
                    >
                      {article.categories?.[0]?.title || "Uncategorized"}
                    </Link>
                    <span className="px-2 text-white">/</span>
                    <Link
                      to={`/article/${article.id}`}
                      className="text-white hover:text-blue-300"
                    >
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString()
                        : new Date(article.createdAt).toLocaleDateString()}
                    </Link>
                  </div>
                  <Link
                    to={`/article/${article.id}`}
                    className="block text-2xl md:text-3xl font-bold text-white hover:text-blue-300"
                  >
                    {article.title}
                  </Link>
                  {article.excerpt && (
                    <p className="text-white text-opacity-90 mt-2 line-clamp-2">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="relative overflow-hidden h-full">
            <img
              className="object-cover w-full h-full"
              src="/img/news-700x435-1.jpg"
              alt="Default Article"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <div className="mb-2">
                <span className="text-white">Featured</span>
                <span className="px-2 text-white">/</span>
                <span className="text-white">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <span className="block text-2xl md:text-3xl font-bold text-white">
                Welcome to our News Portal
              </span>
              <p className="text-white text-opacity-90 mt-2 line-clamp-2">
                Stay tuned for the latest news and updates from around the
                world.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Dots */}
        {articles?.items && (
          <div className="absolute bottom-4 right-4 flex space-x-2">
            {articles.items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 w-3 rounded-full transition-all duration-300 transform 
        ${
          currentSlide === index
            ? "bg-white scale-125 shadow-md"
            : "bg-gray-400 hover:bg-gray-300 hover:scale-110"
        }`}
              ></button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
