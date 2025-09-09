import { resolvePublicAssetUrl } from "../../lib/supabase";
import type { Article } from "../../types/article.type";
import { Link } from "react-router-dom";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <div className="mb-4">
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
            className="block text-xl font-bold text-gray-800 hover:text-blue-600 mb-2"
          >
            {article.title}
          </Link>
          {article.excerpt && (
            <p className="text-gray-600 m-0">{article.excerpt}</p>
          )}
        </div>
      </div>
    </div>
  );
}
