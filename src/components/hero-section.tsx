"use client";

import React from "react";
import { ArrowLeft, ArrowRight, Play, Star } from "lucide-react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";

import Container from "./container";
import { Button } from "./ui/button";
import { ButtonLink } from "./common/button-link";
import { Badge } from "./ui/badge";

import { ROUTES } from "@/constants/routes";
import { MediaList } from "@/types/miruro-api";
import { cn } from "@/lib/utils";

type IHeroSectionProps = {
  spotlightAnime: MediaList[];
  isDataLoading: boolean;
};

const HeroSection = (props: IHeroSectionProps) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const syncActiveIndex = () => setActiveIndex(api.selectedScrollSnap());
    syncActiveIndex();
    api.on("select", syncActiveIndex);

    return () => {
      api.off("select", syncActiveIndex);
    };
  }, [api]);

  if (props.isDataLoading || !props.spotlightAnime?.length)
    return <LoadingSkeleton />;

  return (
    <section aria-label="Spotlight" className="relative w-full">
      <Carousel className="w-full" setApi={setApi} opts={{ loop: true }}>
        <CarouselContent>
          {props.spotlightAnime.map((anime, index) => (
            <CarouselItem key={anime.id || index}>
              <HeroCarouselItem anime={anime} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <Container className="absolute inset-x-0 bottom-5 z-30 flex justify-center gap-2 md:justify-start md:bottom-8">
        <div className="flex items-center gap-2">
          {props.spotlightAnime.map((anime, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={anime.id || index}
                type="button"
                aria-label={`Show spotlight ${index + 1}`}
                aria-current={isActive}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  isActive
                    ? "w-6 bg-primary"
                    : "w-1.5 bg-foreground/40 hover:bg-foreground/70",
                )}
              />
            );
          })}
        </div>
      </Container>

      <div className="absolute hidden md:flex items-center gap-3 right-10 bottom-8 z-30">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous spotlight"
          onClick={() => api?.scrollPrev()}
          className="h-10 w-10 rounded-full border-foreground/40 bg-background/50 text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next spotlight"
          onClick={() => api?.scrollNext()}
          className="h-10 w-10 rounded-full border-foreground/40 bg-background/50 text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Button>
      </div>
    </section>
  );
};

const HeroCarouselItem = ({ anime }: { anime: MediaList }) => {
  const bgImage =
    anime.bannerImage ||
    anime.coverImage?.extraLarge ||
    anime.coverImage?.large ||
    "";
  const title =
    anime.title?.english || anime.title?.romaji || anime.title?.native || "Untitled";
  const meta = [anime.seasonYear, ...(anime.genres?.slice(0, 3) ?? [])]
    .filter(Boolean)
    .join(" • ");

  return (
    <div
      className="relative h-[72svh] min-h-[460px] w-full overflow-hidden bg-cover bg-center bg-no-repeat md:h-[80vh]"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-background/10" />
      <div className="absolute inset-0 z-10 hidden bg-gradient-to-r from-background/90 via-background/50 to-transparent md:block" />

      <Container className="relative z-20 flex h-full flex-col justify-end pb-14 md:justify-center md:pb-0">
        <div className="flex max-w-xl flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {anime.status === "RELEASING" && (
              <Badge className="rounded-sm bg-primary px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                Airing now
              </Badge>
            )}
            {anime.format && (
              <Badge
                variant="secondary"
                className="rounded-sm px-2 py-0.5 text-xs font-semibold text-foreground"
              >
                {anime.format}
              </Badge>
            )}
            {!!anime.averageScore && (
              <span className="flex items-center gap-1 text-xs font-semibold text-foreground">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden />
                {anime.averageScore}%
              </span>
            )}
          </div>

          <h1 className="line-clamp-2 text-balance text-4xl font-black leading-tight text-foreground md:text-6xl">
            {title}
          </h1>

          {meta && (
            <p className="text-sm font-medium text-muted-foreground">{meta}</p>
          )}

          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={`${ROUTES.WATCH}?anime=${anime.id}&ep=1`}
              className="h-12 gap-2 rounded-md px-6 text-base font-bold"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden />
              Start Watching
            </ButtonLink>
            <ButtonLink
              href={`${ROUTES.ANIME_DETAILS}/${anime.id}`}
              variant="outline"
              className="h-12 rounded-md border-foreground/30 bg-background/40 px-6 text-base font-bold text-foreground hover:bg-secondary"
            >
              More Info
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
};

const LoadingSkeleton = () => {
  return (
    <div
      className="relative h-[72svh] min-h-[460px] w-full bg-card md:h-[80vh]"
      aria-busy="true"
      aria-label="Loading spotlight"
    >
      <Container className="flex h-full flex-col justify-end pb-14 md:justify-center md:pb-0">
        <div className="flex max-w-xl flex-col gap-4">
          <div className="h-6 w-28 animate-pulse rounded-sm bg-secondary" />
          <div className="h-12 w-[80%] animate-pulse rounded-md bg-secondary md:h-16" />
          <div className="h-4 w-1/2 animate-pulse rounded-md bg-secondary" />
          <div className="flex gap-3">
            <div className="h-12 w-44 animate-pulse rounded-md bg-secondary" />
            <div className="h-12 w-36 animate-pulse rounded-md bg-secondary" />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HeroSection;
