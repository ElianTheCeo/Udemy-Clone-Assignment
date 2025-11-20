import React from "react";
import heroImage from "../assets/Hero photo/WideGirlPhoto.jpg"; 

const heroData = {
  headline: "Learn more, spend less — Black Friday Sale from E£279.99",
  subtext: "Sitewide savings on thousands of courses. Ends Nov 28.",
  buttonText: "Explore Courses",
};

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center h-[500px] flex items-start px-6 pt-16"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
 
      <div className="max-w-lg bg-white bg-opacity-70 p-6 rounded-md">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {heroData.headline}
        </h1>
        <p className="text-lg text-gray-700 mt-2">{heroData.subtext}</p>
        <button className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 mt-4">
          {heroData.buttonText}
        </button>
      </div>
    </section>
  );
};

export default Hero;
