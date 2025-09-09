import { useQuery } from "@tanstack/react-query";
import {
  getArticles,
  getArtileById,
  type GetArticleFilter,
} from "../apis/articles";

export function useArticles(filter?: GetArticleFilter) {
  return useQuery({
    queryKey: ["articles", filter],
    queryFn: async () => getArticles(filter),
  });
}

export function useArticle(id: string, filter?: Omit<GetArticleFilter, "id">) {
  return useQuery({
    queryKey: ["article", id, filter],
    queryFn: async () => getArtileById(id, filter),
  });
}
