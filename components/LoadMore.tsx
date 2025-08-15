"use client";
import Image from "next/image";
import { useEffect } from "react";
//import { useInView } from "react-intersection-observer";
import { fetchAnime } from "@/app/action";
import { useRef, useState } from "react";
import useIntersectionObserver from "@/hooks/use-intersection-observer";

let page = 2;

export type AnimeCard = JSX.Element;

function LoadMore() {
  const {intersecting, targetRef} = useIntersectionObserver()

  const [data, setData] = useState<AnimeCard[]>([]);

  useEffect(() => {
    if (intersecting) {
      fetchAnime({page}).then((res) => setData((prev) => [...prev, ...res]));
      page++;
    }
  }, [intersecting]);

  return (
    <>
      <section className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
        {data}
      </section>
      <section
        className="flex justify-center items-center w-full"
        ref={targetRef}
      >
        <div>
          <Image
            src="./spinner.svg"
            alt="spinner"
            width={56}
            height={56}
            className="object-contain"
          />
        </div>
      </section>
    </>
  );
}

export default LoadMore;
