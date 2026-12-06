"use client";

import React, { useState } from "react";
import AnimeCard from "./anime-card";
import {
  AnimeRow,
  AnimeRowItem,
  AnimeRowSkeleton,
  RowPagination,
} from "./anime-row";
import { ROUTES } from "@/constants/routes";
import { useGetRecentAnime } from "@/query/get-recent-anime";

type Props = {
  loading?: boolean;
};

const LatestEpisodesAnime = ({ loading: initialLoading }: Props) => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useGetRecentAnime(page, 14);

  const episodesList = data?.results || [];
  const hasNextPage = data?.hasNextPage ?? false;

  if (isLoading || isFetching || initialLoading || !episodesList.length) {
    return <AnimeRowSkeleton />;
  }

  return (
    <AnimeRow
      title="Recent Releases"
      action={
        <RowPagination
          hasPrevious={page > 1}
          hasNext={hasNextPage}
          onPrevious={() => setPage((p) => Math.max(p - 1, 1))}
          onNext={() => setPage((p) => p + 1)}
        />
      }
    >
      {episodesList.map((anime, idx) => {
        const title =
          anime.title?.english || anime.title?.romaji || anime.title?.native || "Untitled";
        const poster =
          anime.coverImage?.extraLarge || anime.coverImage?.large || "";
        const epNum = anime.episodes || 1;

        return (
          <AnimeRowItem key={`${anime.id}-${idx}`}>
            <AnimeCard
              variant="row"
              title={title}
              format={anime.format}
              score={anime.averageScore}
              episodes={epNum}
              poster={poster}
              href={`${ROUTES.WATCH}?anime=${anime.id}&ep=${epNum}`}
              episodeCard
            />
          </AnimeRowItem>
        );
      })}
    </AnimeRow>
  );
};

export default LatestEpisodesAnime;
