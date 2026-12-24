import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Export the interface so Astro can reuse it for typing
export interface Testimonial {
  review: string;
  name?: string;
  relationship?: string;
  headline?: string;
  continuation?: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps): React.JSX.Element | null {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const reviewRef = useRef<HTMLDivElement>(null);
  const [reviewHeight, setReviewHeight] = useState<number>();
  // Return null or a fallback message if Keystatic returns an empty collection
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 10000);

    return () => clearInterval(timer);
  }, [currentIndex, testimonials.length]);

  const handlePrev = (): void => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };
  useEffect(() => {
    const element = reviewRef.current;

    if (!element) return;

    const observer = new ResizeObserver(() => {
      setReviewHeight(element.offsetHeight);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [currentIndex, testimonials.length]);

  const handleNext = (): void => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];
  const continuation = current.continuation?.trim() ?? "";
  const hasContinuation = continuation.length > 0;

  const reviewText =
    isExpanded && hasContinuation
      ? `${current.review.trim()} ${continuation}`
      : current.review;

  console.log({
    review: current.review,
    continuation: current.continuation,
    hasContinuation,
    isExpanded,
    reviewText,
  });
  const paragraphs = reviewText.split("\n").filter(Boolean);

  return (
    <div className="my-6 flex flex-col items-center justify-center md:min-h-72">
      <div className="relative w-full ">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="
        absolute z-10
        hidden md:flex
        left-1 top-1/2 -translate-y-1/2
        w-10 h-10
        items-center justify-center
        rounded-full border border-deep-teal
        text-deep-teal
        hover:border-deeper-teal hover:bg-gray-50
        transition-all cursor-pointer
      "
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Testimonial */}
        <div
          key={currentIndex}
          className="
        min-h-80 md:min-h-40
        flex flex-col justify-center
        px-5 md:px-14
        animate-fade-in
      "
        >
          <div
            className="
        flex flex-col justify-center
        w-full
        md:max-w-2xl
        lg:max-w-6xl
        mx-auto
      "
          >
            <div
              className="
    overflow-hidden
    transition-[height]
    duration-500
    ease-in-out
    motion-reduce:transition-none
  "
              style={{ height: reviewHeight }}
            >
              <div
                ref={reviewRef}
                className="
    space-y-4
    text-xs md:text-lg
    leading-7 md:leading-7
    text-stone-800/90
    pb-4
  "
              >
                {paragraphs.map((paragraph, index, arr) => (
                  <p key={index}>
                    {index === 0 && '"'}
                    {paragraph}

                    {index === arr.length - 1 && (
                      <>
                        {hasContinuation && !isExpanded ? "…" : '"'}

                        {hasContinuation && (
                          <button
                            type="button"
                            onClick={() => setIsExpanded((prev) => !prev)}
                            aria-expanded={isExpanded}
                            className="
              ml-2 inline
              cursor-pointer
              font-semibold
              text-deeper-teal
              underline
              underline-offset-4
              transition-opacity
              hover:opacity-70
            "
                          >
                            {isExpanded ? "Read less" : "Read more"}
                          </button>
                        )}
                      </>
                    )}
                  </p>
                ))}
              </div>
            </div>
            <div className="text-center">
              {current.name && (
                <h4 className="font-bold text-gray-900">{current.name}</h4>
              )}
              {current.relationship && (
                <span className="text-sm text-gray-500">
                  {current.relationship}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="
        absolute
        hidden md:flex
        right-1 top-1/2 -translate-y-1/2
        w-10 h-10
        items-center justify-center
        rounded-full border border-deep-teal
        text-deep-teal
        hover:border-deeper-teal hover:bg-gray-50
        transition-all cursor-pointer
      "
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Mobile Navigation */}
        <div className="flex justify-center gap-4 p-2 md:hidden">
          <button
            onClick={handlePrev}
            className="
          flex w-10 h-10
          items-center justify-center
          rounded-full border border-deep-teal
          text-deep-teal
        "
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="
          flex w-10 h-10
          items-center justify-center
          rounded-full border border-deep-teal
          text-deep-teal
        "
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
