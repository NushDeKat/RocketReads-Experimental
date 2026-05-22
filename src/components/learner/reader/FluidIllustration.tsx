"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Maximize2, Minimize2 } from "lucide-react";
import { DynamicIcon } from "@/components/icons";

interface Props {
  /** Array of image URLs to cross-fade between (one per sentence or scene) */
  images: (string | undefined)[];
  /** Current image index to display */
  activeIndex: number;
  /** Fallback illustration icon name */
  fallbackIcon?: string;
  /** Alt text */
  alt?: string;
  /** Story cover image (used as blurred backdrop when no per-sentence images) */
  coverImageUrl?: string;
  /** When true, renders as a fullscreen absolute background layer (no border/rounding) */
  fullscreen?: boolean;
  /** When true, allows user to tap to expand/collapse the image */
  expandable?: boolean;
}

/**
 * Cross-fading illustration component.
 * Smoothly transitions between images as the reader progresses.
 * Applies a subtle Ken Burns (slow zoom + pan) effect on the active image.
 */
export function FluidIllustration({ images, activeIndex, fallbackIcon, alt, coverImageUrl, fullscreen, expandable }: Props) {
  // Track which image is "front" vs "back" for cross-fade
  const [displayIdx, setDisplayIdx] = useState(activeIndex);
  const [transitioning, setTransitioning] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (activeIndex !== displayIdx) {
      setTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayIdx(activeIndex);
        setTransitioning(false);
      }, 800); // match CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [activeIndex, displayIdx]);

  const currentImage = images[displayIdx];
  const nextImage = images[activeIndex];
  const hasImages = images.some((img) => !!img);

  // Ken Burns animation keyframe offset based on index for variety
  const kenBurnsTransform = (idx: number) => {
    const transforms = [
      "scale(1.05) translate(0%, 0%)",
      "scale(1.08) translate(-1%, -1%)",
      "scale(1.06) translate(1%, 0.5%)",
      "scale(1.07) translate(-0.5%, 1%)",
      "scale(1.05) translate(0.5%, -0.5%)",
    ];
    return transforms[idx % transforms.length];
  };

  if (!hasImages && !coverImageUrl) {
    // No images at all — icon placeholder (never fullscreen)
    return (
      <div
        className="rounded-3xl relative overflow-hidden flex flex-col items-center justify-center gap-3"
        style={{
          background: "linear-gradient(145deg, rgba(28,176,246,0.12) 0%, rgba(14,143,212,0.08) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          height: fullscreen ? "100%" : "min(50vw, 300px)",
        }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(28,176,246,0.12)", border: "1px solid rgba(28,176,246,0.25)" }}
        >
          <DynamicIcon name={fallbackIcon ?? "BookOpen"} size={32} strokeWidth={1.2} className="text-[#1CB0F6]/70" />
        </div>
      </div>
    );
  }

  if (!hasImages && coverImageUrl) {
    // Single cover image with Ken Burns
    return (
      <div
        className={fullscreen ? "absolute inset-0 overflow-hidden" : "rounded-3xl relative overflow-hidden cursor-pointer group"}
        style={fullscreen ? undefined : {
          height: expanded ? "min(100vw, 600px)" : "min(50vw, 300px)",
          border: "1px solid rgba(255,255,255,0.08)",
          transition: "height 0.4s ease",
        }}
        onClick={!fullscreen && expandable ? () => setExpanded((v) => !v) : undefined}
      >
        <Image
          src={coverImageUrl}
          alt={alt ?? "Story illustration"}
          fill
          className={expanded ? "object-contain transition-transform duration-[8s] ease-linear" : "object-cover transition-transform duration-[8s] ease-linear"}
          style={{ transform: kenBurnsTransform(activeIndex), background: "rgba(8,11,34,1)" }}
          sizes="100vw"
          unoptimized={coverImageUrl.startsWith("data:") || coverImageUrl.startsWith("/ai-stories/")}
        />
        <div
          className="absolute inset-0"
          style={{ background: fullscreen
            ? "linear-gradient(180deg, rgba(8,11,34,0.3) 0%, rgba(8,11,34,0.75) 60%, rgba(8,11,34,0.95) 100%)"
            : "linear-gradient(180deg, transparent 60%, rgba(8,11,34,0.7) 100%)"
          }}
        />
        {expandable && !fullscreen && (
          <button
            className="absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center bg-black/40 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            aria-label={expanded ? "Collapse image" : "Expand image"}
          >
            {expanded ? <Minimize2 size={14} className="text-white/80" /> : <Maximize2 size={14} className="text-white/80" />}
          </button>
        )}
      </div>
    );
  }

  // Cross-fading between multiple images
  return (
    <div
      className={fullscreen ? "absolute inset-0 overflow-hidden" : "rounded-3xl relative overflow-hidden cursor-pointer group"}
      style={fullscreen ? undefined : {
        height: expanded ? "min(100vw, 600px)" : "min(50vw, 300px)",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "height 0.4s ease",
      }}
      onClick={!fullscreen && expandable ? () => setExpanded((v) => !v) : undefined}
    >
      {/* Back layer (current image) */}
      {currentImage && (
        <Image
          src={currentImage}
          alt={alt ?? "Story illustration"}
          fill
          className={`${expanded ? "object-contain" : "object-cover"} transition-all duration-[8s] ease-linear`}
          style={{
            transform: kenBurnsTransform(displayIdx),
            opacity: transitioning ? 0 : 1,
            transition: "opacity 0.8s ease-in-out, transform 8s linear",
            background: "rgba(8,11,34,1)",
          }}
          sizes="100vw"
          unoptimized={currentImage.startsWith("data:") || currentImage.startsWith("/ai-stories/")}
        />
      )}

      {/* Front layer (next image fading in) */}
      {transitioning && nextImage && nextImage !== currentImage && (
        <Image
          src={nextImage}
          alt={alt ?? "Story illustration"}
          fill
          className={`${expanded ? "object-contain" : "object-cover"} absolute inset-0`}
          style={{
            transform: kenBurnsTransform(activeIndex),
            opacity: 1,
            transition: "opacity 0.8s ease-in-out",
            background: "rgba(8,11,34,1)",
          }}
          sizes="100vw"
          unoptimized={nextImage.startsWith("data:") || nextImage.startsWith("/ai-stories/")}
        />
      )}

      {/* Fallback if current image is missing */}
      {!currentImage && !nextImage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <DynamicIcon name={fallbackIcon ?? "BookOpen"} size={40} strokeWidth={1.2} className="text-white/20" />
        </div>
      )}

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: fullscreen
          ? "linear-gradient(180deg, rgba(8,11,34,0.3) 0%, rgba(8,11,34,0.7) 50%, rgba(8,11,34,0.92) 100%)"
          : "linear-gradient(180deg, transparent 50%, rgba(8,11,34,0.6) 100%)"
        }}
      />

      {/* Expand/collapse button */}
      {expandable && !fullscreen && (
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center bg-black/40 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"
          aria-label={expanded ? "Collapse image" : "Expand image"}
        >
          {expanded ? <Minimize2 size={14} className="text-white/80" /> : <Maximize2 size={14} className="text-white/80" />}
        </button>
      )}
    </div>
  );
}
