import React from "react";
import aiIcon from "../assets/icons/ai.png";
import itIcon from "../assets/icons/it.png";

const Skills = () => {
  return (
    <section className="px-6 py-16 md:py-20 bg-white min-h-[550px] flex flex-col md:flex-row items-center gap-12">
      {/* Left Column: Text */}
      <div className="md:w-1/2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Learn essential career and life skills
        </h2>
        <p className="text-lg text-gray-700 mt-4">
          Udemy helps you build in-demand skills fast and advance your career in a changing job market
        </p>
      </div>

      {/* Right Column: Skill Images */}
      <div className="md:w-1/2 flex gap-8 justify-center">
        <div className="relative w-100 h-100">
          <img
            src={aiIcon}
            alt="Generative AI"
            className="w-full h-full object-cover rounded-lg"
          />
          <span className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-5 py-2 rounded text-sm font-semibold shadow-md">
            Generative AI
          </span>
        </div>

        <div className="relative  w-100 h-100">
          <img
            src={itIcon}
            alt="IT Certifications"
            className="w-full h-full object-cover rounded-lg"
          />
          <span className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded text-sm font-semibold shadow-md">
            IT Certifications
          </span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
