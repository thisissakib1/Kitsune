import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";

import { cn, formatSecondsToMMSS } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { WatchHistory } from "@/hooks/use-get-bookmark";
import { Progress } from "./ui/progress";

type Props = {
  className?: string;
  poster: string;
  title: string;
  episodeCard?: boolean;
  episodes?: number | null;
  score?: number | null;
  format?: string | null;
  subTitle?: string;
  displayDetails?: boolean;
  variant?: "sm" | "lg" | "row";
  href?: string;
  showGenre?: boolean;
  watchDetail?: WatchHistory | null;
};

const AnimeCard = ({
  displayDetails = true,
  variant = "sm",
  ...props
}: Props) => {
  const safeCurrent =
    typeof props.watchDetail?.current === "number"
      ? props.watchDetail.current
      : 0;
  const safeTotal =
    typeof props.watchDetail?.timestamp === "number" &&
    props.watchDetail.timestamp > 0
      ? props.watchDetail.timestamp
      : 0;

  const clampedCurrent = Math.min(safeCurrent, safeTotal);
  const percentage = safeTotal > 0 ? (clampedCurrent / safeTotal) * 100 : 0;

  return (
    <Link
      href={props.href as string}
      className={cn([
        "group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "row" && "block",
      ])}
    >
      <div
        className={cn([
          "relative overflow-hidden rounded-md bg-card transition duration-300 group-hover:scale-[1.03] group-hover:shadow-lg group-hover:shadow-black/50",
          variant === "sm" &&
            "h-[12rem] min-[320px]:h-[16.625rem] sm:h-[18rem] max-w-[12.625rem] md:min-w-[12rem]",
          variant === "lg" &&
            "max-w-[12.625rem] md:max-w-[18.75rem] h-auto md:h-[25rem] shrink-0 lg:w-[18.75rem]",
          variant === "row" && "aspect-[2/3] w-full",
          props.className,
        ])}
      >
        <Image
          src={props.poster}
          alt={props.title}
          height={100}
          width={100}
          className={cn([
            "h-full w-full object-cover",
            variant === "row" && "absolute inset-0",
          ])}
          unoptimized
        />
        {displayDetails && (
          <>
            <div className="absolute inset-0 m-auto h-full w-full bg-gradient-to-t from-background via-background/30 to-transparent"></div>
            <div className="absolute bottom-0 flex w-full flex-col gap-1 px-3 pb-3">
              <h5 className="line-clamp-1 text-sm font-bold text-foreground">
                {props.title}
              </h5>
              {props.watchDetail && (
                <>
                  <p className="text-xs text-muted-foreground">
                    Episode {props.watchDetail.episodeNumber} -{" "}
                    {formatSecondsToMMSS(props.watchDetail.current)} /{" "}
                    {formatSecondsToMMSS(props.watchDetail.timestamp)}
                  </p>
                  <Progress value={percentage} />
                </>
              )}
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                {props.episodeCard && !!props.episodes && (
                  <Badge className="bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground">
                    Ep {props.episodes}
                  </Badge>
                )}
                {props.format && (
                  <Badge
                    variant="outline"
                    className="border-border px-1.5 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {props.format}
                  </Badge>
                )}
                {!!props.score && (
                  <span className="ml-auto flex items-center gap-0.5 text-[11px] font-semibold text-foreground">
                    <Star className="h-3 w-3 fill-primary text-primary" aria-hidden />
                    {props.score}%
                  </span>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Link>
  );
};

export default AnimeCard;
