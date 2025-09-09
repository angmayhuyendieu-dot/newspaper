import type { Article } from "../../types/article.type";
import { ArticleCard } from "./ArticleCard";
import { SectionSkeleton } from "./ArticleSkeletonSection";
import { FeaturedArticle } from "./FeaturedArticle";
import { Link } from "react-router-dom";

export function ArticleListSection({
  title,
  articles,
  isLoading,
}: {
  title: string;
  articles: Array<Article>;
  isLoading: boolean;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">{title}</h3>
        <Link
          to="/articles"
          className="text-gray-600 font-medium hover:text-blue-600"
        >
          View All
        </Link>
      </div>

      {isLoading ? (
        <SectionSkeleton />
      ) : articles.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <FeaturedArticle article={articles[0]} />
            {articles.slice(1, 3).map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
          <div>
            {articles.length > 3 ? (
              <>
                <FeaturedArticle article={articles[3]} />
                {articles.slice(4, 6).map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </>
            ) : (
              <div className="w-full h-[280px] flex items-center justify-center bg-gray-200">
                <span className="text-gray-500">Not enough articles</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="w-full h-[280px] flex items-center justify-center bg-gray-200">
          <span className="text-gray-500">No articles available</span>
        </div>
      )}
    </div>
  );
}
