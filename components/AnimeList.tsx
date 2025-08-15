"use client";
import { fetchAnime } from "@/app/action";
import useIntersectionObserver from "@/hooks/use-intersection-observer";
import { AnimeQuery } from "@/lib/types/shikimori";
import { useInfiniteQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimeCard } from "./LoadMore";
import Search from "./Search";

export interface Event {
  target: {
    value: string;
    name?: string;
  };
}

const AnimeList = () => {
  const { intersecting, targetRef } = useIntersectionObserver();
  const [filters, setFilters] = useState<AnimeQuery>({});
  const { isFetchingNextPage, fetchNextPage, data } = useInfiniteQuery<
    AnimeCard[],
    Error
  >({
    queryKey: ["animes", filters],
    queryFn: ({ pageParam = 1 }) =>
      fetchAnime({
        ...filters,
        page: pageParam as number,
        limit: 20,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < 20 ? undefined : allPages.length + 1,
  });

  useEffect(() => {
    // console.log({ intersecting });
    if (intersecting) {
      fetchNextPage();
    }
  }, [intersecting, fetchNextPage]);

  const handleSetFilter = (e: Event) => {
    const { value, name } = e.target;
    if (name)
      setFilters((prev) => ({
        ...prev,
        [name]: value,
      }));
  };

  return (
    <>
      <Search name="search" onSearch={handleSetFilter} />
      <h2 className="text-3xl text-white font-bold">Explore Anime</h2>
      <section className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
        {data?.pages?.flat()}
      </section>
      <section ref={targetRef} className="w-full h-4" />{" "}
      {isFetchingNextPage && (
        <div className="flex justify-center items-center w-full mt-4">
          <Image
            src="./spinner.svg"
            alt="spinner"
            width={56}
            height={56}
            className="object-contain"
          />
        </div>
      )}
    </>
  );
};

export default AnimeList;
