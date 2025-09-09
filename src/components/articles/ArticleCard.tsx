import { resolvePublicAssetUrl } from "../../lib/supabase";
import type { Article } from "../../types/article.type";
import { Link } from "react-router-dom";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="flex mb-4">
      <Link to={`/article/${article.id}`}>
        <img
          src={
            article.coverImage
              ? resolvePublicAssetUrl(article.coverImage)
              : "https://www.w3schools.com/images/w3schools_green.jpg"
          }
          className="w-[100px] h-[100px] object-cover"
          alt={article.title}
        />
      </Link>
      <div
        className="flex flex-col justify-center bg-gray-100 px-3 flex-1"
        style={{ height: "100px" }}
      >
        <div className="mb-1 text-xs">
          {article.categories?.[0]?.id ? (
            <Link
              to={`/category/${article.categories[0].id}`}
              className="text-blue-600 hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              {article.categories[0].title}
            </Link>
          ) : (
            <span className="text-blue-600">Uncategorized</span>
          )}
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
  );
}
