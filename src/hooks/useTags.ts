import { useQuery } from "@tanstack/react-query";
import { getTags, type GetTagFilter } from "../apis/tags";

export function useTags(filter?: GetTagFilter) {
  return useQuery({
    queryKey: ["tags", filter],
    queryFn: async () => getTags(filter),
  });
}
