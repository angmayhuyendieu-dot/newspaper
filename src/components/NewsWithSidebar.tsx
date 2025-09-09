import { useArticles } from "../hooks/useArticles";
import { Advertisement } from "./Advertisement";
import { ArticleListSection } from "./articles/ArticleListSection";
import { TrendingNews } from "./articles/TrendingNews";
import { Newsletter } from "./NewsLetter";
import { SocialFollow } from "./SocialFollow";
import { Tags } from "./Tags";

export default function NewsWithSidebar() {
  const { data: popularArticle, isLoading: popularArticleLoading } =
    useArticles({
      pagination: { pageSize: 6 },
    });
  const { data: latestArticles, isLoading: latestArticleLoading } = useArticles(
    {
      pagination: { pageSize: 6 },
      sort: { sortKeys: ["publishedAt"], order: "desc" },
    },
  );
  const { data: trendingNews, isLoading: trendindLoading } = useArticles({
    pagination: { pageSize: 5 },
    sort: { sortKeys: ["createdAt"], order: "desc" },
  });

  return (
    <div className="container mx-auto py-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-8">
          <ArticleListSection
            title="Popular"
            articles={popularArticle?.items || []}
            isLoading={popularArticleLoading}
          />
          <ArticleListSection
            title="Latest"
            articles={latestArticles?.items || []}
            isLoading={latestArticleLoading}
          />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
          <SocialFollow />
          <Newsletter />
          <Advertisement />
          <TrendingNews
            articles={trendingNews?.items || []}
            isLoading={trendindLoading}
          />
          <Tags />
        </div>
      </div>
    </div>
  );
}
