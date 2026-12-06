"use client";

import React from "react";
import AnimeCard from "./anime-card";
import {
  AnimeRow,
  AnimeRowItem,
  AnimeRowSkeleton,
  RowPagination,
} from "./anime-row";

import { MediaList } from "@/types/miruro-api";
import { ROUTES } from "@/constants/routes";

type Props = {
  animeList: MediaList[];
  loading: boolean;
  title: string;
  page?: number;
  hasNextPage?: boolean;
  onPageChange?: (newPage: number) => void;
};

const AnimeSections = ({
  animeList,
  loading,
  title: sectionTitle,
  page = 1,
  hasNextPage = false,
  onPageChange,
}: Props) => {
  if (loading || !animeList?.length) return <AnimeRowSkeleton />;

  return (
    <AnimeRow
      title={sectionTitle}
      action={
        onPageChange && (
          <RowPagination
            hasPrevious={page > 1}
            hasNext={hasNextPage}
            onPrevious={() => onPageChange(Math.max(page - 1, 1))}
            onNext={() => onPageChange(page + 1)}
          />
        )
      }
    >
      {animeList.map((anime, idx) => {
        const title =
          anime.title?.english || anime.title?.romaji || anime.title?.native || "Untitled";
        const poster =
          anime.coverImage?.extraLarge || anime.coverImage?.large || "";

        return (
          <AnimeRowItem key={`${anime.id}-${idx}`}>
            <AnimeCard
              variant="row"
              title={title}
              format={anime.format}
              score={anime.averageScore}
              poster={poster}
              href={`${ROUTES.ANIME_DETAILS}/${anime.id}`}
            />
          </AnimeRowItem>
        );
      })}
    </AnimeRow>
  );
};

export default AnimeSections;
