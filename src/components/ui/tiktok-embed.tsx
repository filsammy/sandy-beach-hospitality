"use client";

import { useEffect, useState } from "react";
import Image from 'next/image';

interface TikTokEmbedProps {
  url: string;
}

const TIKTOK_SCRIPT_ID = "tiktok-embed-script";
const TIKTOK_SCRIPT_SRC = "https://www.tiktok.com/embed.js";

declare global {
  interface Window {
    tiktok: {
      embed: {
        render: () => void;
      };
    };
  }
}

export function TikTokEmbed({ url }: TikTokEmbedProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchThumbnail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/tiktok-oembed?url=${encodeURIComponent(url)}`);
        if (!response.ok) {
          throw new Error('Failed to fetch TikTok oEmbed data');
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
        console.error("Failed to fetch TikTok thumbnail:", e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchThumbnail();
  }, [url]);

  useEffect(() => {
    if (isClicked) {
      if (document.getElementById(TIKTOK_SCRIPT_ID)) {
        if (window.tiktok && typeof window.tiktok.embed?.render === 'function') {
          window.tiktok.embed.render();
        }
        return;
      }

      const script = document.createElement("script");
      script.id = TIKTOK_SCRIPT_ID;
      script.src = TIKTOK_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        if (window.tiktok && typeof window.tiktok.embed?.render === 'function') {
          window.tiktok.embed.render();
        }
      };
    }
  }, [isClicked]);

  const getTikTokVideoId = (tiktokUrl: string) => {
    try {
      const urlObj = new URL(tiktokUrl);
      const pathSegments = urlObj.pathname.split('/');
      for (let i = pathSegments.length - 1; i >= 0; i--) {
        if (!isNaN(Number(pathSegments[i])) && pathSegments[i].length > 10) {
          return pathSegments[i];
        }
      }
    } catch (e) {
      console.error("Invalid TikTok URL for ID extraction:", tiktokUrl, e);
    }
    return '';
  };
  
  const videoId = getTikTokVideoId(url);

  if (isLoading) {
    return <div className="aspect-[9/16] w-full bg-gray-200 rounded-xl flex items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="aspect-[9/16] w-full bg-gray-200 rounded-xl flex items-center justify-center text-red-500">{error}</div>;
  }

  if (!isClicked) {
    return (
      <div className="relative aspect-[9/16] w-full cursor-pointer group" onClick={() => setIsClicked(true)}>
        {thumbnailUrl && (
          <Image
            src={thumbnailUrl}
            alt="TikTok video thumbnail"
            fill
            className="object-cover rounded-xl"
            sizes="(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 280px"
          />
        )}
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-xl opacity-80 group-hover:opacity-100 transition-opacity">
          <svg className="h-12 w-12 text-white fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    );
  }

  if (!videoId) {
    return <div className="text-red-500">Invalid TikTok URL provided.</div>;
  }

  return (
    <blockquote
      className="tiktok-embed"
      cite={url}
      data-video-id={videoId}
      style={{ maxWidth: "100%", minWidth: "100%", height: "100%", minHeight: "500px" }}
    >
      <section>
        <a target="_blank" rel="noopener noreferrer" href={url}>
          Watch video on TikTok
        </a>
      </section>
    </blockquote>
  );
}