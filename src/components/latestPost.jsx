// import { useState } from "react";
// import PostCard from "./post-card";
// import Abu from "../assets/abuu.jpeg";
// import farmvideo from "../assets/videos/farm.mp4";
// import garri from "../assets/videos/garri.mp4";
// import blackCow from "../assets//black-cow.jpeg";
// const posts = [
//   {
//     id: 1,
//     type: "image",
//     category: "Food Crops",
//     src: Abu,
//     title: "What technology is used in vertical farming?",
//   },
//   {
//     id: 2,
//     type: "video",
//     category: "Organic Farm",
//     src: farmvideo,
//     title: "Which type of farming is more prevalent today?",
//   },
//   {
//     id: 3,
//     type: "video",
//     category: "Farming Tips",
//     src: garri,
//     title: "The Farmers Sentiment Darkens Hopes Fade",
//   },
//   {
//     id: 4,
//     type: "image",
//     category: "Agriculture",
//     src: blackCow,
//     title: "Modern irrigation methods explained",
//   },
// ];

// const CARD_WIDTH = 360;

// export default function LatestPosts() {
//   const [index, setIndex] = useState(0);

//   const maxIndex = posts.length - 3;

//   return (
//     <section className="bg-[#f7f6ef] py-20 px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-10">
//           <div>
//             <span className="text-xs bg-white px-3 py-1 rounded-full">
//               Latest Blog
//             </span>
//             <h2 className="text-4xl font-semibold text-[#404A3D] mt-3">
//               Latest posts & articles
//             </h2>
//           </div>

//           <div className="flex gap-2">
//             <button
//               onClick={() => setIndex((i) => Math.max(i - 1, 0))}
//               className="w-10 h-10 border rounded-md flex items-center justify-center hover:bg-white"
//             >
//               ‹
//             </button>
//             <button
//               onClick={() => setIndex((i) => Math.min(i + 1, maxIndex))}
//               className="w-10 h-10 border rounded-md flex items-center justify-center hover:bg-white"
//             >
//               ›
//             </button>
//           </div>
//         </div>

//         {/* Carousel */}
//         <div className="overflow-hidden">
//           <div
//             className="flex gap-6 transition-transform duration-500"
//             style={{
//               transform: `translateX(-${index * (CARD_WIDTH + 24)}px)`,
//             }}
//           >
//             {posts.map((post) => (
//               <PostCard
//                 key={post.id}
//                 post={post}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/* Assets */
// import blog1 from "../assets/images/blog-1.jpg";
// import blog3 from "../assets/images/blog-3.jpg";
// import blog4 from "../assets/images/blog-4.jpg";
// import farmVideo from "../assets/videos/farm-video.mp4";
import Abu from "../assets/abuu.jpeg";
import farmvideo from "../assets/videos/farm.mp4";
import garri from "../assets/videos/garri.mp4";
import garri2 from "../assets/videos/garri2.mp4";
import blackCow from "../assets//black-cow.jpeg";
import Abu2 from "../assets/abu2.jpeg";
import Cassavastore from "../assets/casava-store.jpeg";
import PostCard from "./post-card";
const posts = [
  {
    id: 1,
    type: "image",
    category: "Food Crops",
    src: Abu,
    title: "What technology is used in vertical farming?",
  },
  {
    id: 2,
    type: "video",
    category: "Organic Farm",
    src: farmvideo,
    title: "Which type of farming is more prevalent today?",
  },
  {
    id: 3,
    type: "video",
    category: "Farming Tips",
    src: garri,
    title: "The Farmers Sentiment Darkens Hopes Fade",
  },
  {
    id: 4,
    type: "image",
    category: "Agriculture",
    src: blackCow,
    title: "A healthy Sokoto Budadi Black Cow",
  },

  {
    id: 5,
    type: "image",
    category: "Agriculture",
    src: Abu2,
    title: "Modern irrigation methods explained",
  },
  {
    id: 5,
    type: "image",
    category: "Agriculture",
    src: blackCow,
    title: "Modern irrigation methods explained",
  },
  {
    id: 6,
    type: "video",
    category: "Agriculture",
    src: garri2,
    title: "Grinding process in the making of Garri (Cassava Flakes)",
  },
  {
    id: 4,
    type: "image",
    category: "Agriculture",
    src: Cassavastore,
    title: "Cassava Flakes (Garri) Storehouse",
  },
];

export default function LatestPosts() {
  return (
    <section className="bg-[#f7f6ef] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-xs bg-white px-3 py-1 rounded-full">
              Latest Blog
            </span>
            <h2 className="text-4xl font-semibold text-[#404A3D] mt-3">
              Latest posts & articles
            </h2>
          </div>

          <div className="hidden md:flex gap-2">
            <button className="swiper-prev w-10 h-10 border rounded-md flex items-center justify-center">
              ‹
            </button>
            <button className="swiper-next w-10 h-10 border rounded-md flex items-center justify-center">
              ›
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          loop={true}
          spaceBetween={24}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000, // ⏱ 4 seconds
            disableOnInteraction: false, // keep autoplay after swipe
            pauseOnMouseEnter: true, // pause on hover (desktop)
          }}
          onSlideChange={(swiper) => {
            document.querySelectorAll("video").forEach((video) => {
              video.pause();
              video.currentTime = 0;
            });

            const activeSlide = swiper.slides[swiper.activeIndex];
            const video = activeSlide.querySelector("video");

            if (video) {
              video.play().catch(() => {});
            }
          }}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.1,
            },
            640: {
              slidesPerView: 1.5,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {posts.map((post) => (
            <SwiperSlide key={post.id}>
              <PostCard post={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
