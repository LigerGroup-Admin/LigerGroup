"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

type YoutubeTestimonialProps = {
  /** youtube-nocookie.com video ID only (not a full URL) — kept unlisted, never a hosted file in this repo. */
  videoId: string;
  poster: string;
  posterAlt: string;
  caption: string;
  className?: string;
};

// Click-to-load YouTube embed: nothing from youtube-nocookie.com is requested
// until the viewer clicks play, so the poster image is the only network cost
// on page load. Sized via CSS aspect-ratio (see .learn-participant-videos__embed)
// so a portrait (4:5) recording doesn't get stretched into a 16:9 box on
// either desktop or mobile.
export function YoutubeTestimonial({
  videoId,
  poster,
  posterAlt,
  caption,
  className,
}: YoutubeTestimonialProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={className}>
      <div className="learn-participant-videos__embed">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={caption}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="learn-participant-videos__play"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${caption}`}
          >
            <Image src={poster} alt={posterAlt} fill sizes="(min-width: 900px) 50vw, 100vw" />
            <span className="learn-participant-videos__play-icon" aria-hidden="true">
              <Play size={28} fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
