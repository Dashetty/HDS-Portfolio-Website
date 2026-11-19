import { FloatingDoodles } from "./floating-doodles";
import { NotebookCard } from "./notebook-card";
import { PosterWall } from "./poster-wall";

export function Hero() {
  return (
    <main
      id="home"
      className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-start px-4 pt-24 pb-16 sm:px-6 sm:pt-32"
    >
      <div className="relative flex min-h-[560px] w-full items-start justify-center">
        <FloatingDoodles />
        <NotebookCard />
        <PosterWall />
      </div>
    </main>
  );
}
