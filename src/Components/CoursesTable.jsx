import React, { useRef } from "react";
import img1 from "../assets/Hero photo/6112535_7103.jpg";
import img2 from "../assets/Hero photo/6791359_66d8_2.webp";
import img3 from "../assets/Hero photo/1990136_15e0_10.webp";

const baseCourses = [
  {
    title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
    link: "/course/the-ai-engineer-course-complete-ai-engineer-bootcamp/",
    img: img1,
    instructors: "365 Careers",
    rating: 4.6,
    reviews: 11725,
    price: "E£309.99",
    originalPrice: "E£349.99",
    tag: "Bestseller"
  },
  {
    title: "Intro to AI Agents and Agentic AI",
    link: "/course/intro-to-ai-agents-and-agentic-ai/",
    img: img2,
    instructors: "365 Careers",
    rating: 4.4,
    reviews: 1727,
    price: "E£309.99",
    originalPrice: "E£349.99",
    tag: "Bestseller"
  },
  {
    title: "Artificial Intelligence for Business + ChatGPT Prize [2025]",
    link: "/course/ai-for-business/",
    img: img3,
    instructors: "Hadelin de Ponteves, Kirill Eremenko, SuperDataScience Team, Ligency",
    rating: 4.4,
    reviews: 4856,
    price: "E£579.99",
    originalPrice: "E£719.99",
    tag: "Premium"
  }
];

const courses = [...baseCourses, ...baseCourses, ...baseCourses];

const CourseCard = ({ course }) => (
  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "6px",
      padding: "10px",
      width: "300px",
      margin: "0 10px",
      boxSizing: "border-box",
      flexShrink: 0
    }}
  >
    <img
      src={course.img}
      alt={course.title}
      style={{ width: "100%", borderRadius: "4px" }}
    />
    <h3 style={{ fontSize: "1rem", margin: "10px 0" }}>
      <a href={course.link} target="_blank" rel="noopener noreferrer">
        {course.title}
      </a>
    </h3>
    <p style={{ fontSize: "0.9rem", color: "#555" }}>{course.instructors}</p>
    <p style={{ fontSize: "0.9rem", margin: "5px 0" }}>
      ⭐ {course.rating} | {course.reviews.toLocaleString()} ratings
    </p>
    <p style={{ fontSize: "0.9rem", margin: "5px 0" }}>
      {course.price} <s style={{ color: "#999" }}>{course.originalPrice}</s>
    </p>
    <span
      style={{
        display: "inline-block",
        marginTop: "5px",
        padding: "2px 6px",
        fontSize: "0.8rem",
        color: "#fff",
        backgroundColor: course.tag === "Bestseller" ? "#20c997" : "#6c757d",
        borderRadius: "4px"
      }}
    >
      {course.tag}
    </span>
  </div>
);

const CoursesShowcase = () => {
  const containerRef = useRef(null);

  const scroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount = 320;
      containerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const arrowStyle = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 10,
    fontSize: "1.5rem",
    backgroundColor: "#f0f0f0",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#000"
  };

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      <button onClick={() => scroll("left")} style={{ ...arrowStyle, left: 10 }}>
        {"<"}
      </button>

      <div
        ref={containerRef}
        style={{
          display: "flex",
          overflowX: "auto",
          scrollBehavior: "smooth",
          padding: "20px 60px"
        }}
      >
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </div>

      <button onClick={() => scroll("right")} style={{ ...arrowStyle, right: 10 }}>
        {">"}
      </button>
    </div>
  );
};

export default CoursesShowcase;
