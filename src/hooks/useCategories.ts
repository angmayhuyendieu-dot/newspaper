import { useQuery } from "@tanstack/react-query";
import { getCategories, type GetCategoriesFilter } from "../apis/categories";

export function useCategories(filter?: GetCategoriesFilter) {
  return useQuery({
    queryKey: ["categories", filter],
    queryFn: async () => getCategories(filter),
  });
}
