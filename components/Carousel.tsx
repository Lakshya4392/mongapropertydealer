"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  children: React.ReactNode[];
  className?: string;
}

export function Carousel({ children, className = "" }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Navigation Buttons */}
      <div className="absolute -top-16 right-0 flex items-center space-x-2">
        <button 
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`p-3 rounded-full border transition-all ${
            canScrollLeft ? "border-black text-black hover:bg-black hover:text-white" : "border-gray-100 text-gray-200 cursor-not-allowed"
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button 
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`p-3 rounded-full border transition-all ${
            canScrollRight ? "border-black text-black hover:bg-black hover:text-white" : "border-gray-100 text-gray-200 cursor-not-allowed"
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Area */}
      <div 
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex space-x-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
      >
        {children.map((child, index) => (
          <div key={index} className="flex-shrink-0 snap-start">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
