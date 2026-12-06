import React, { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Container from "./container";
import { Button } from "./ui/button";

type AnimeRowProps = {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
};

export const AnimeRow = ({ title, icon, action, children }: AnimeRowProps) => (
  <Container className="flex flex-col gap-4 py-8">
    <div className="flex items-center justify-between gap-4">
      <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
        {icon}
        {title}
      </h2>
      {action}
    </div>
    <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:-mx-6 md:scroll-px-6 md:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8">
      {children}
    </div>
  </Container>
);

export const AnimeRowItem = ({ children }: { children: ReactNode }) => (
  <div className="w-[9.5rem] shrink-0 snap-start sm:w-[11rem] lg:w-[12.5rem]">
    {children}
  </div>
);

type RowPaginationProps = {
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
};

export const RowPagination = ({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}: RowPaginationProps) => (
  <div className="flex shrink-0 items-center gap-2">
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Previous page"
      onClick={onPrevious}
      disabled={!hasPrevious}
      className="h-9 w-9 rounded-full border-border bg-card p-0 text-foreground hover:bg-secondary disabled:opacity-40"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
    </Button>
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Next page"
      onClick={onNext}
      disabled={!hasNext}
      className="h-9 w-9 rounded-full border-border bg-card p-0 text-foreground hover:bg-secondary disabled:opacity-40"
    >
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Button>
  </div>
);

export const AnimeRowSkeleton = () => (
  <Container className="flex flex-col gap-4 py-8" aria-busy="true">
    <div className="h-7 w-48 animate-pulse rounded-md bg-secondary" />
    <div className="-mx-4 flex gap-3 overflow-hidden px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
      {Array.from({ length: 6 }, (_, idx) => (
        <AnimeRowItem key={idx}>
          <div className="aspect-[2/3] w-full animate-pulse rounded-md bg-card" />
        </AnimeRowItem>
      ))}
    </div>
  </Container>
);
