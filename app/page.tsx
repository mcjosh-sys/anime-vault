import AnimeList from "@/components/AnimeList";
import getQueryClient from "@/lib/get-query-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { fetchAnime } from "./action";
import "./globals.css";

async function Home() {
  const queryClient = getQueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: ["animes", {}],
    queryFn: ({ pageParam = 1 }) =>
      fetchAnime({ page: pageParam, limit: 20}),
    initialPageParam: 1,
  });

  const dehydratedState = dehydrate(queryClient)

  return (
    <main className="sm:p-16 py-16 px-8 flex flex-col gap-10">
      <HydrationBoundary state={dehydratedState}>
        <AnimeList />
      </HydrationBoundary>
    </main>
  );
}

export default Home;
