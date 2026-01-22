import React from "react";
import Background from "../assets/Gemini_Generated_Image_e17tl1e17tl1e17t.png";
import Navbar from "../components/navbar";
import AboutSection from "../components/aboutSection";
import HeroVideo from "../components/video";
import LatestPosts from "../components/latestPost";
import Daddyf from "../assets/videos/daddyf.mp4";
import Footer from "../components/footer";
import sideImg from "../assets/Gemini_Generated_Image_8ocor38ocor38oco (1).png";
import Corn from "../assets/corn.png";
import Cow from "../assets/cow.jpg";
import {
  Leaf,
  Carrot,
  Wheat,
  ShieldCheck,
  ArrowUpRight,
  Sprout,
} from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Marquee from "react-fast-marquee";

const Home = () => {
  const features = [
    {
      title: "Professional Farmers",
      desc: "Nullam porta enim vel tellus commodo, eget laoreet odio ultrices.",
      icon: Leaf,
    },
    {
      title: "Fresh Vegetables",
      desc: "Nullam porta enim vel tellus commodo, eget laoreet odio ultrices.",
      icon: Carrot,
    },
    {
      title: "Agriculture Products",
      desc: "Nullam porta enim vel tellus commodo, eget laoreet odio ultrices.",
      icon: Wheat,
    },
    {
      title: "100% Guaranteed",
      desc: "Nullam porta enim vel tellus commodo, eget laoreet odio ultrices.",
      icon: ShieldCheck,
    },
  ];

  const services = [
    {
      tag: "FERTILIZER",
      title: "Harvest Concepts",
      desc: "Farming and animal husbandry and discuss with farmers and scientists.",
      img: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae",
    },
    {
      tag: "FRUITS",
      title: "Farming Products",
      desc: "Farming and animal husbandry and discuss with farmers and scientists.",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854",
    },
    {
      tag: "FERTILIZER",
      title: "Soil Fertilization",
      desc: "Farming and animal husbandry and discuss with farmers and scientists.",
      img: Cow,
    },
  ];

  function Feature({ icon, title }) {
    return (
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 rounded-full bg-yellow-400 flex items-center justify-center">
          {icon}
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[#3F4F3A] mb-2">{title}</h4>
          <p className="text-gray-500 text-sm max-w-xs">
            Nullam porta enim vel tellus commodo, eget laoreet odio ultrices.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className=" Roboto bg-[#F8F7F0]">
      <div
        style={{
          backgroundImage: `url(${Background})`,
          backgroundSize: "cover",
          height: "600px",
          backgroundPosition: "center",
          // clipPath: "polygon(0 10%, 100% 0, 100% 100%, 0 100%)",
        }}
      >
        <Navbar />
        <div className=" pt-40 lg:px-12 md:px-10 px-6 mx-auto ">
          <button className=" text-white text-sm mb-2 px-2 py-1 border border-white rounded-full">
            BELIEVE IN QUALITY
          </button>
          s
          <h1 className=" text-5xl mb-2 font-semibold leading-tight  text-white">
            Unity Connect: <br /> Direct to the Farm
          </h1>
          <p className=" text-white">
            We all need a little space to grow. Give yourself the space you need
            to find your inner you.
          </p>
        </div>
      </div>

      <section className="bg-[#FAFAF2] py-12">
        <div className="lg:px-12 md:px-10 px-6 mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className=" flex items-center gap-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#EDDD5E] mb-4">
                    <Icon className="w-6 h-6 text-gray-800" />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>

                {/* Arrow */}
                <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">
                  <ArrowUpRight className="w-4 h-4 text-gray-700" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className=" lg:flex mb-4 md:flex grid items-center py-12 justify-between lg:px-12 md:px-10 px-8">
        <div className=" max-w-xl">
          <img
            src={sideImg}
            alt=""
          />
        </div>
        <div>
          <button className=" bg-white rounded-full px-6">Who We are</button>
          <h1 className=" lg:text-6xl md:text-4xl text-4xl py-4 text-[#404A3D] font-semibold">
            Currently we are growing <br /> and selling organic food
          </h1>

          <p className=" text-lg text-[#404A3D] font-light">
            There are many variations of passages of Lorem Ipsum available, but
            the majority <br /> have suffered alteration in some form, by
            injected humour, or randomised words which don't look even.
          </p>
        </div>
      </section>

      <div className=" py-12 ">
        <Marquee
          speed={80}
          pauseOnHover
          gradient={false}
        >
          <span
            className="mx-6 text-4xl font-semibold text-transparent   [-webkit-text-stroke:1px_#404A3D]
             [text-shadow:0_2px_6px_rgba(255,255,255,0.35)]"
          >
            🌿 Agriculture
          </span>
          <span
            className="mx-6 text-4xl font-semibold text-transparent      [-webkit-text-stroke:1px_#404A3D]
             [text-shadow:0_2px_6px_rgba(255,255,255,0.35)]"
          >
            🌿 Farming
          </span>
          <span
            className="mx-6 text-4xl font-semibold text-transparent      [-webkit-text-stroke:1px_#404A3D]
          [text-shadow:0_2px_6px_rgba(255,255,255,0.35)]"
          >
            🌿 Organic
          </span>
          <span
            className="mx-6 text-4xl font-semibold text-transparent      [-webkit-text-stroke:1px_#404A3D]
             [text-shadow:0_2px_6px_rgba(255,255,255,0.35)]"
          >
            🌿 Vegetables
          </span>
        </Marquee>
      </div>

      <section className="bg-[#5E8C4E] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/90 text-sm px-4 py-1 rounded-full mb-4">
                🌿 Our Services
              </span>
              <h2 className="text-4xl font-semibold text-white">
                Best Agriculture Services
              </h2>
            </div>

            {/* Navigation */}
            <div className="flex gap-2">
              <button className="h-10 w-10 rounded-md border border-white/50 flex items-center justify-center text-white hover:bg-white/10">
                <ChevronLeft size={18} />
              </button>
              <button className="h-10 w-10 rounded-md border border-white/50 flex items-center justify-center text-white hover:bg-white/10">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-3xl p-4 pb-12"
              >
                {/* Image */}
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="px-2">
                  <span
                    mentions="rounded-pill"
                    className="text-xs text-gray-400 flex items-center gap-2 mb-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-yellow-400"></span>
                    {item.tag}
                  </span>

                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Floating Button */}
                <button className="absolute bottom-[-18px] left-6 h-10 w-10 rounded-full bg-yellow-400 flex items-center justify-center hover:scale-105 transition">
                  <ArrowUpRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6EF] py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* Tag */}
          <span className="inline-flex items-center gap-2 bg-white px-4 py-1 rounded-full text-sm text-green-700 mb-6">
            🌱 Grow Naturally
          </span>

          {/* Heading */}
          <h2 className="text-4xl font-semibold text-[#3F4F3A] mb-20 leading-tight">
            Choose What's Perfect <br />
            For Your Field
          </h2>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-12">
            {/* Left features */}
            <div className="space-y-14 text-left">
              <Feature
                icon={<Leaf />}
                title="Agriculture Products"
              />
              <Feature
                icon={<Sprout />}
                title="Quality Products"
              />
            </div>

            {/* Center Image */}
            <div className="flex justify-center">
              <img
                src={Corn}
                alt="Corn"
                className="h-105 object-contain"
              />
            </div>

            {/* Right features */}
            <div className="space-y-14 text-left">
              <Feature
                icon={<Carrot />}
                title="Fresh Vegetables"
              />
              <Feature
                icon={<Wheat />}
                title="Pure & Organic"
              />
            </div>
          </div>
        </div>
      </section>

      <HeroVideo
        videoSrc={Daddyf}
        poster="/images/hero-poster.jpg"
      >
        <div className="text-white text-center">
          <h1 className="text-5xl font-bold mb-4">UNITY CONNECT FARMS</h1>
          <p className="text-lg mb-6">
            High-impact hero using a lightweight background video.
          </p>
          <a
            href="/explore"
            className="inline-block px-6 py-3 bg-white text-black rounded-lg"
          >
            Explore
          </a>
        </div>
      </HeroVideo>

      <AboutSection />

      <LatestPosts />

      <Footer />
    </div>
  );
};

export default Home;
