import { useParams } from "react-router-dom";
import { useArticle } from "../hooks/useArticles";
import DetailedArticle from "../components/articles/DetailedArticle";

export default function ArticleDetail(): React.JSX.Element {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <div>Article not found</div>;
  }

  const { data: article } = useArticle(id);
  return (
    <>{article && <DetailedArticle article={article}></DetailedArticle>}</>
  );
}
