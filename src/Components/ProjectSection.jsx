import React, { useState } from "react";
import { motion } from "framer-motion";
import { Variants } from "./data/constants";

const ProjectSection = () => {
  const projects = [
    {
      id: 1,
      title: "Employee Management System",
      description:
        "Designed a full-stack performance tracking and analytics system with structured data entry, storage, and reporting features.Demonstrated ability to build maintainable, well-structured codebases and deliver user-facing data management tools.",
      picture:"/project1.jpg",
      tools: ["react", "frammer-motion"],
    },
    {
      id: 2,
      title: "Sentiment Analysis for Movie Reviews",
      description:
        "Built and compared multiple ML models — SVM, Random Forest, Logistic Regression, Naive Bayes — for binary sentiment classification.Executed full data preprocessing pipeline: tokenization, stemming, vectorization, encoding, and train/test splits.Analyzed and reported on performance metrics across models to identify the most accurate and reliable solution.",
      picture: "/project2.png",
      tools: ["react", "frammer-motion"],
    },
    {
      id: 3,
      title: "Real-Time Object Detection",
      description:
        "Implemented a real-time object detection model using YOLOv5, filtering and preprocessing the COCO128 dataset for targeted 'person' and 'car' classes.Executed feature engineering, train/test splits, and fine-tuned the model over 5 epochs with custom inference scripting.Applied data cleansing and quality validation to ensure clean, model-ready dataset preparation.",
      picture:"/project3.jpg",
      tools: ["react", "frammer-motion"],
    },
  ];
  const [[page,direction], setPage] = useState([0, 0]);
  const projectIndex = (page + projects.length) % projects.length;

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };
  return (
    <div id="projects" className="container max-w-screen-xl mx-auto mt-40 px-4">
      <motion.h1
        variants={Variants}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.8 }}
        className="pt-4 text-white font-bold text-4xl md:text-5xl lg:text-6xl text-center lg:text-left"
      >
        My Projects
      </motion.h1>
      <div
        key={page}
        className="w-full flex flex-col items-center mt-20 border-2 border-primary bg-white/30 p-8 rounded-3xl
      "
      >
        <div className="w-full justify-end flex z-[100] relative">
          <button
            className="text-white text-3xl"
            onClick={() => paginate(-1)}
            aria-label="Previous Slide"
          >
            <img
              width={50}
              height={50}
              src="https://img.icons8.com/?size=100&id=UvB8U3ZA3fhL&format=png&color=66c61c"
              alt="circled-chevron-left"
            />
          </button>
          <button
            className="text-white text-3xl"
            onClick={() => paginate(1)}
            aria-label="Next Slide"
          >
            <img
              width={50}
              height={50}
              src="https://img.icons8.com/?size=100&id=RIcoG1mZwUGt&format=png&color=66c61c"
              alt="circled-chevron-right"
            />
          </button>
        </div>
        {/**Project Image */}
        <img
          src={projects[projectIndex].picture}
          alt="projects[projectIndex].title"
          className="max-w-[100%] md:max-w-[65%] h-[200px] md:h-[500px] object-cover rounded-lg"
        />
        {/**Project Title */}
        <h2 className="text-white text-3xl mt-4 font-semibold">
          {projects[projectIndex].title}
        </h2>

        {/**Project Description */}
        <p className="text-white mt-2 text-lg text-center max-w-lg">
          {projects[projectIndex].description}
        </p>

        {/**Tools Used */}
        <div className="text-primary text-md mt-2 font-bold">
          <strong className="mr-5">Tools :</strong>
          {projects[projectIndex].tools.join(", ")}
        </div>
        <div className="flex justify-center mt-10 z-[100] relative">
          {projects.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full mx-1 ${
                index === projectIndex ? "bg-primary" : "bg-white/50"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
