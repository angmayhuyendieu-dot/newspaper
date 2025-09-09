import type { Article } from "../../types/article.type";

export default function DetailedArticle({
  article,
}: {
  article: Article;
}): React.JSX.Element {
  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div>{article.seoDescription}</div>
    </div>
  );
}
