"use server";

import AnimeCard from "@/components/AnimeCard";
import { Anime, AnimeQuery } from "@/lib/types/shikimori";
import { makeRequest } from "@/lib/utils";

export async function fetchAnime({
  limit = 8,
  order = "ranked",
  ...rest
}: AnimeQuery) {
  const searhParams = new URLSearchParams(
    parseAnimeQuery({ ...rest, order, limit })
  );
  const url = new URL(
    `https://shikimori.one/api/animes?${searhParams.toString()}`
  );
  // console.log(url.toString());
  const { data } = await makeRequest<Anime[]>(url.toString());

  // console.log(data);

  return data?.map((item: Anime, index: number) => (
    <AnimeCard key={item.id} anime={item} index={index} />
  ));
}

function parseAnimeQuery(query: AnimeQuery) {
  return Object.fromEntries(
    Object.entries(query)
      .map(([key, value]) => {
        if (key === "season") {
          const [season, year] = value.split("_");
          if (!year || isNaN(Number(year))) {
            return [key, undefined];
          }
        }
        return [key, value];
      })
      .filter(([_, value]) => !!value)
  );
}
