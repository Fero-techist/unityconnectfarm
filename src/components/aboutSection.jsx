import React from "react";
import Timeline from "./timeline";
import farmpics from "../assets/farm-pics.jpeg";
import Statcircle from "./statCircle";

const AboutSection = () => {
  return (
    <section className="bg-[#f7f6ef] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* TOP SECTION */}
        <div className="lg:flex md:flex grid justify-center items-center">
          {/* Image */}
          <div className="overflow-hidden rounded-bl-2xl rounded-tl-2xl">
            <img
              src={farmpics}
              alt="Farmer"
              className="w-125 h-100 object-cover"
            />
          </div>

          {/* Yellow Card */}
          <div className="bg-[#f1e56b] h-100 rounded-tr-2xl rounded-br-2xl p-10 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs bg-white px-3 py-1 rounded-full mb-4">
                🌱 What We Do
              </span>

              <h2 className="text-4xl font-semibold text-[#404A3D] leading-tight mb-4">
                Healthy life with fresh products
              </h2>

              <p className="text-sm text-[#5c5c5c] max-w-md">
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-10">
              <Statcircle
                value="90%"
                label="Eco Farms Worldwide"
              />
              <Statcircle
                value="78%"
                label="Special Equipment"
              />
            </div>
          </div>
        </div>

        {/* HISTORY SECTION */}
        <div className="mt-20">
          <span className="inline-flex items-center gap-2 text-xs bg-white px-3 py-1 rounded-full mb-4">
            🌿 Our History
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <h3 className="text-4xl font-semibold text-[#404A3D]">
              Farming have been since <br /> 1866
            </h3>

            <p className="text-sm text-[#6b6b6b] max-w-md">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form.
            </p>
          </div>

          {/* Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-16 relative">
            <Timeline
              year="1987"
              title="Open my Farm"
              text="Corrupti ut consequatur magni minus culpa odio temporibus."
            />
            <Timeline
              year="1995"
              title="Farm Remodelation"
              text="Majority have suffered alteration in some form."
            />
            <Timeline
              year="2000"
              title="Grainfarmers Formed"
              text="Always parties but trying shewing of moment."
            />
            <Timeline
              year="1910"
              title="Start of Agriculture"
              text="Consequatur magni minus culpa odio temporibus."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
