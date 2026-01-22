// import React from "react";
// import Daadyf from "../assets/videos/daddyf.mp4";

// export default function HeroVideo({
//   videoSrc = { Daadyf }, // place file in public/videos/hero.mp4 or use remote URL
//   poster = "/images/hero-poster.jpg",
//   title = "Welcome to Our Site",
//   subtitle = "Beautiful background video hero with Tailwind CSS",
//   ctaText = "Get Started",
//   ctaHref = "#",
// }) {
//   return (
//     <section className="relative w-full h-[75vh] md:h-screen overflow-hidden">
//       {/* Video (hidden on small screens; show poster instead) */}
//       <video
//         className="hidden sm:block absolute inset-0 w-full h-full object-cover"
//         src={videoSrc}
//         poster={poster}
//         autoPlay
//         muted
//         loop
//         playsInline
//         preload="metadata"
//         aria-hidden="true"
//       />

//       {/* Poster / image fallback for small screens */}
//       <div
//         className="sm:hidden absolute inset-0 bg-center bg-cover"
//         style={{ backgroundImage: `url(${poster})` }}
//         aria-hidden="true"
//       />

//       {/* Overlay for contrast */}
//       <div className="absolute inset-0 bg-black/40 sm:bg-black/30" />

//       {/* Content */}
//       <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">
//         <h1 className="text-white text-3xl md:text-5xl font-extrabold drop-shadow-lg">
//           {title}
//         </h1>
//         <p className="text-white/90 mt-4 max-w-xl text-sm md:text-lg">
//           {subtitle}
//         </p>
//         <a
//           href={ctaHref}
//           className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-md shadow-lg transition"
//         >
//           {ctaText}
//         </a>
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef } from "react";

export default function HeroVideo({
  videoSrc,
  poster,
  overlay = true,
  overlayClass = " bg-black/50",
  className = "",
  children,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    const forcePlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    // 🔁 Ensure full playback & restart
    const handleEnded = () => {
      video.currentTime = 0;
      forcePlay();
    };

    // ▶️ Resume if paused unexpectedly
    const handlePause = () => {
      forcePlay();
    };

    // 👁 Resume when tab becomes active
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        forcePlay();
      }
    };

    // 📱 iOS / power-saving fallback
    const handleTimeUpdate = () => {
      if (video.currentTime > 0 && video.paused) {
        forcePlay();
      }
    };

    forcePlay();

    video.addEventListener("ended", handleEnded);
    video.addEventListener("pause", handlePause);
    video.addEventListener("timeupdate", handleTimeUpdate);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <section className={`relative w-full h-175 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={poster}
        aria-hidden="true"
      >
        {/* Multiple sources = better compatibility */}
        <source
          src={videoSrc}
          type="video/mp4"
        />
      </video>

      {overlay && (
        <div
          className={`absolute inset-0 ${overlayClass}`}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex items-center justify-center h-full">
        {children}
      </div>
    </section>
  );
}
