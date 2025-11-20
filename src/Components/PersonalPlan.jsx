import React from "react";
import aiBanner from "../assets/Hero photo/imgi_3_ai-career@1x.webp";

const PersonalPlan = () => {
  return (
    <section className="px-6 py-16 bg-[#202230]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left Column: Text */}
        <div className="md:w-1/2 flex flex-col gap-6">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Reimagine your career in the AI era
          </h3>
          <p className="text-lg text-gray-200">
            Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.
          </p>

          {/* Features Grid */}
          <ul className="grid grid-cols-2 gap-4">
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-400">
                <span>✨</span>
              </div>
              <span className="text-white font-semibold"><strong>Learn</strong> AI and more</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-400">
                <span>🏆</span>
              </div>
              <span className="text-white font-semibold"><strong>Prep</strong> for a certification</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-400">
                <span>💬</span>
              </div>
              <span className="text-white font-semibold"><strong>Practice</strong> with AI coaching</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-400">
                <span>💡</span>
              </div>
              <span className="text-white font-semibold"><strong>Advance</strong> your career</span>
            </li>
          </ul>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <button className="bg-gray-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-purple-700">
              Learn more
            </button>
           
          </div>

          {/* Price Text */}
          <div className="mt-4">
            <span className="text-gray-200 font-medium">Starting at E£204.00/month</span>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="md:w-1/2">
          <img
            src={aiBanner}
            alt="Role play interface showing AI conversation practice"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default PersonalPlan;
