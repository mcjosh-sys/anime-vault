"use client";

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import "../app/globals.css";
import search from "../assets/search.svg";
import { useDebounce } from "@/hooks/use-debounce";
import { Event } from "./AnimeList";

type SearchProps = {
  onSearch?: (e: Event) => void;
  name?: string
  delay?: number
}

const Search = ({name, onSearch = ()=>{}, delay = 300}: SearchProps) => {
  const debounceSearch = useDebounce(onSearch, delay)
  
  return (
    <>
      <div className="search">
        <Image src={search} alt="search" className="search__icon" />
        <input type="text" placeholder="Search" onChange={debounceSearch} name={name}/>
      </div>
    </>
  );
};

export default Search;
