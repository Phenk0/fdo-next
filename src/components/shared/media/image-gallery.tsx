"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  LucideChevronLeft,
  LucideChevronRight,
  LucideMaximize,
  LucideMinimize,
  LucidePlay,
  LucidePause,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ImageItem = {
  url: string;
  alt?: string;
};

type Props = {
  images: ImageItem[];
  autoplay?: boolean;
};

export function ImageGallery({ images, autoplay = false }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(autoplay);

  const containerRef = useRef<HTMLDivElement>(null);
  const [slideDirection, setSlideDirection] = useState<"next" | "previous">(
    "next",
  );
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const loadedImages = useRef(new Set<string>());

  const hasMultipleImages = images.length > 1;
  const activeImage = images[activeIndex];

  const preloadImage = useCallback(async (url: string) => {
    if (loadedImages.current.has(url)) return;

    const image = new window.Image();
    image.src = url;

    try {
      await image.decode();
      loadedImages.current.add(url);
    } catch {
      // The browser will still attempt to display the image normally.
    }
  }, []);

  const showPrevious = async () => {
    setIsPlaying(false);
    const nextIndex = activeIndex === 0 ? images.length - 1 : activeIndex - 1;

    await preloadImage(images[nextIndex].url); // <- added
    setSlideDirection("previous");
    setActiveIndex(nextIndex);
  };

  const showNext = async () => {
    setIsPlaying(false);
    const nextIndex = activeIndex === images.length - 1 ? 0 : activeIndex + 1;

    await preloadImage(images[nextIndex].url); // <- added
    setSlideDirection("next");
    setActiveIndex(nextIndex);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    touchStartX.current = event.clientX;
    touchStartY.current = event.clientY;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = event.clientX - touchStartX.current;
    const deltaY = event.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX < 0) showNext();
    else showPrevious();
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await containerRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    if (!isPlaying || !hasMultipleImages) return;

    const timeoutId = window.setTimeout(async () => {
      const nextIndex = (activeIndex + 1) % images.length;

      await preloadImage(images[nextIndex].url); // Preload first

      setSlideDirection("next");
      setActiveIndex(nextIndex);
    }, 5000);
    return () => window.clearTimeout(timeoutId);
  }, [isPlaying, hasMultipleImages, activeIndex, images, preloadImage]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handlePagination = async (index: number) => {
    setIsPlaying(false);
    if (index === activeIndex) return;

    await preloadImage(images[index].url); // <- added
    setSlideDirection(index > activeIndex ? "next" : "previous");
    setActiveIndex(index);
  };

  if (!images.length) return null;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={(event) => {
        if (!hasMultipleImages) return;

        if (event.key === "ArrowLeft") showPrevious();
        if (event.key === "ArrowRight") showNext();
      }}
      className="relative flex flex-col items-center gap-4 rounded-xl bg-muted/30 p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5"
    >
      <div
        className={cn(
          "relative flex w-full items-center justify-center touch-pan-y",
          isFullscreen ? "flex-1" : "min-h-60",
        )}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          touchStartX.current = null;
          touchStartY.current = null;
        }}
      >
        <div
          key={activeIndex}
          className={
            slideDirection === "next"
              ? "animate-[gallery-enter-right_240ms_ease-out] motion-reduce:animate-none"
              : "animate-[gallery-enter-left_240ms_ease-out] motion-reduce:animate-none"
          }
        >
          <Image
            src={activeImage.url}
            alt={activeImage.alt ?? ""}
            width={1600}
            height={1200}
            unoptimized
            priority={activeIndex === 0}
            className="h-auto max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>
        {hasMultipleImages && (
          <>
            <div className="absolute left-2 top-1/2 -translate-y-1/2">
              <Button
                size="icon-lg"
                onClick={showPrevious}
                aria-label="Попереднє зображення"
                className="shadow shadow-primary/20"
              >
                <LucideChevronLeft className="size-5" />
              </Button>
            </div>

            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <Button
                size="icon-lg"
                onClick={showNext}
                aria-label="Наступне зображення"
                className="shadow shadow-primary/20"
              >
                <LucideChevronRight className="size-5" />
              </Button>
            </div>

            {hasMultipleImages && (
              <Button
                variant="secondary"
                size="icon-lg"
                onClick={() => setIsPlaying((current) => !current)}
                aria-label={
                  isPlaying
                    ? "Зупинити автопрокрутку"
                    : "Увімкнути автопрокрутку"
                }
                className="absolute left-2 bottom-2 shadow shadow-secondary-foreground/10"
              >
                {isPlaying ? (
                  <LucidePause className="size-5" />
                ) : (
                  <LucidePlay className="size-5" />
                )}
              </Button>
            )}
          </>
        )}

        <Button
          variant="secondary"
          size="icon-lg"
          onClick={toggleFullscreen}
          aria-label={
            isFullscreen ? "Вийти з повноекранного режиму" : "На весь екран"
          }
          className="absolute right-2 top-2 shadow shadow-secondary-foreground/10"
        >
          {isFullscreen ? (
            <LucideMinimize className="size-5" />
          ) : (
            <LucideMaximize className="size-5" />
          )}
        </Button>
      </div>

      {hasMultipleImages && (
        <div className="flex items-center justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => handlePagination(index)}
              aria-label={`Перейти до зображення ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={cn(
                "size-2.5 rounded-full transition-colors",
                activeIndex === index
                  ? "bg-primary"
                  : "bg-secondary-foreground/50 hover:bg-primary/60",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
