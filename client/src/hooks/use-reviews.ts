import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Review, InsertReview } from "@shared/schema";

export function useReviews() {
  return useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });
}

export function useCreateReview() {
  return useMutation({
    mutationFn: async (review: InsertReview) => {
      const res = await apiRequest("POST", "/api/reviews", review);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
    },
  });
}
