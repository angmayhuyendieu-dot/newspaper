import { resolvePublicAssetUrl } from "../../lib/supabase";
import type { Article } from "../../types/article.type";
import { Link } from "react-router-dom";

export function TrendingNews({
  articles,
  isLoading,
}: {
  articles: Array<Article>;
  isLoading: boolean;
}) {
  return (
    <div className="pb-3">
      <div className="bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Trending</h3>
      </div>
      {isLoading
        ? // Loading state
          [0, 1, 2, 3, 4].map((index) => (
            <div key={index} className="flex mb-3">
              <div className="w-[100px] h-[100px] bg-gray-200 animate-pulse"></div>
              <div className="flex-1 h-[100px] bg-gray-100 px-3 ml-1 animate-pulse"></div>
            </div>
          ))
        : // Render articles
          articles.map((article) => (
            <div key={article.id} className="flex mb-3">
              <Link to={`/article/${article.id}`}>
                <img
                  src={
                    article.coverImage
                      ? resolvePublicAssetUrl(article.coverImage)
                      : "https://www.w3schools.com/images/w3schools_green.jpg"
                  }
                  className="w-[100px] h-[100px] object-contain"
                  alt={article.title}
                />
              </Link>
              <div
                className="flex flex-col justify-center bg-gray-100 px-3 flex-1"
                style={{ height: "100px" }}
              >
                <div className="mb-1 text-xs">
                  <Link
                    to={`/category/${article.categories?.[0]?.id || ""}`}
                    className="text-blue-600 hover:underline"
                  >
                    {article.categories?.[0]?.title || "Uncategorized"}
                  </Link>
                  <span className="px-1 text-gray-500">/</span>
                  <span className="text-gray-500">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <Link
                  to={`/article/${article.id}`}
                  className="text-sm font-semibold text-gray-800 hover:text-blue-600 line-clamp-2"
                >
                  {article.title}
                </Link>
              </div>
            </div>
          ))}
    </div>
  );
}
