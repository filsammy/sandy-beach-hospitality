"use client";

import { PlaneTraceImage } from "@/components/ui/plane-trace-image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { TikTokCard } from "@/components/ui/tiktok-card";

interface TikTokModalProps {
  videoUrl: string;
  onClose: () => void;
}

const SOCIAL_POSTS = [
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7579185065507261717?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7576976374116650260?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7574351763193466128?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7571752784219901202?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7569182185400438033?is_from_webapp=1&sender_device=pc ",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7566937097500691730?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7563997589830389000?is_from_webapp=1&sender_device=pc",
  },
  {
    videoUrl:
      "https://www.tiktok.com/@sbh_ph/video/7561672988697890069?is_from_webapp=1&sender_device=pc",
  },
];

const getTikTokVideoId = (tiktokUrl: string) => {
  if (typeof tiktokUrl !== "string" || !tiktokUrl) {
    return "";
  }
  try {
    const urlObj = new URL(tiktokUrl);
    const pathSegments = urlObj.pathname.split("/");
    for (let i = pathSegments.length - 1; i >= 0; i--) {
      if (!isNaN(Number(pathSegments[i])) && pathSegments[i].length > 10) {
        return pathSegments[i];
      }
    }
  } catch (e) {
    console.error("Invalid TikTok URL for ID extraction:", tiktokUrl, e);
  }
  return "";
};

function TikTokModal({ videoUrl, onClose }: TikTokModalProps) {
  const videoId = getTikTokVideoId(videoUrl);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!videoId) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        onClick={onClose}
      >
        <div className="bg-white p-6 rounded-lg">
          <p className="text-red-600">Invalid TikTok video URL</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[95vw] sm:max-w-[400px] bg-black rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{ maxHeight: "95vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-20 rounded-full bg-black/70 p-1.5 sm:p-2 text-white hover:bg-black/90 transition-colors backdrop-blur-sm"
          aria-label="Close modal"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* TikTok Embed Container - Scrollable */}
        <div className="relative bg-black overflow-auto flex-1">
          <div
            className="w-full h-full min-h-[500px] sm:min-h-[600px]"
            style={{ aspectRatio: "9/16" }}
          >
            <iframe
              src={`https://www.tiktok.com/embed/v2/${videoId}?lang=en-US`}
              className="w-full h-full border-0"
              allowFullScreen
              scrolling="no"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              title="TikTok video player"
            />
          </div>
        </div>

        {/* View on TikTok Button */}
        <div className="p-3 sm:p-4 bg-gray-900 border-t border-gray-800 flex-shrink-0">
          <Link
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full rounded-full bg-white px-4 sm:px-6 py-2.5 sm:py-3 text-black text-sm sm:text-base font-semibold transition-all hover:bg-gray-100 active:scale-95"
          >
            <svg
              className="h-4 w-4 sm:h-5 sm:w-5 fill-current flex-shrink-0"
              viewBox="0 0 24 24"
            >
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
            <span className="truncate">Open in TikTok</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SocialFeed() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleVideoClick = (post: { videoUrl: string }) => {
    setSelectedVideo(post.videoUrl);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setSelectedVideo(null), 300);
  };

  return (
    <>
      <section
        className="w-full py-6 sm:py-8 md:py-12 lg:py-16 bg-[url('/images/sandy-beach-hospitality-bg.png')]"
        id="social"
      >
        <PlaneTraceImage
        className="top-0 left-0"
        width={150}
        height={150}
        rotation={-20}
      />
        <div className="relative flex justify-center px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="w-full max-w-7xl">
            <FadeIn>
              <div className="flex flex-col items-center justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end mb-6 sm:mb-8 lg:mb-10">
                <div className="text-center lg:text-left">
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
                    Check us out on TikTok
                  </h2>
                  <p className="mt-1.5 sm:mt-2 text-base sm:text-lg md:text-xl font-bold text-gray-600">
                    ..experience our hotels through reels
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    href="https://www.tiktok.com/@sbh_ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-black px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 text-white transition-all hover:bg-gray-800 active:scale-95"
                  >
                    <svg
                      className="h-4 w-4 sm:h-5 sm:w-5 fill-current flex-shrink-0"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                    <span className="font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap">
                      @sbh_ph
                    </span>
                  </Link>
                </div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {SOCIAL_POSTS.map((post, index) => (
                <div key={index} className="w-full">
                  <FadeIn delay={index * 0.1} className="h-full">
                    <TikTokCard
                      videoUrl={post.videoUrl}
                      onClick={() => handleVideoClick(post)}
                    />
                  </FadeIn>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && selectedVideo && (
        <TikTokModal videoUrl={selectedVideo} onClose={closeModal} />
      )}
    </>
  );
}
