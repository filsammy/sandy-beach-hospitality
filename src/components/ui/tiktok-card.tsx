"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface TikTokCardProps {
  videoUrl: string;
  onClick: () => void;
}

export function TikTokCard({ videoUrl, onClick }: TikTokCardProps) {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchThumbnail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/tiktok-oembed?url=${encodeURIComponent(videoUrl)}`);
        if (!response.ok) {
          throw new Error('Failed to fetch TikTok thumbnail');
        }
        const data = await response.json();
        if (data.error) {
          throw new Error(data.error);
        }
        setThumbnailUrl(data.thumbnail_url);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('An unknown error occurred');
        }
        console.error("TikTok thumbnail fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchThumbnail();
  }, [videoUrl]);

  if (isLoading) {
    return (
      <div className="aspect-[3/4] w-full rounded-xl bg-gray-200 flex items-center justify-center">
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error || !thumbnailUrl) {
    return (
      <div className="aspect-[3/4] w-full rounded-xl bg-gray-100 flex items-center justify-center text-center p-4">
        <p className="text-xs text-red-500">Could not load video thumbnail.</p>
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-200 transition-transform hover:scale-105"
    >
      <div className="relative w-full h-full">
        <Image
          src={thumbnailUrl}
          alt="TikTok video thumbnail"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 280px"
        />
      </div>
      <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
        <div className="rounded-full bg-white/90 p-4">
          <svg
            className="h-8 w-8 sm:h-12 sm:w-12 text-black fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </button>
  );
}
