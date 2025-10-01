import React from "react";
import FeaturesList from "./featuresList.jsx";

const Features = () => {
  return (
    <div
    id="features"
     className="absolute top-[928px] w-[1300px] h-[1013px] rotate-0 opacity-100">
      <div className="flex flex-col justify-center">
        <div className="flex flex-col items-center justify-center">
          {" "}
          <h1 className="font-urbanist font-bold text-[40px] leading-[150%] tracking-[0.02em]">
            Features
          </h1>
          <p className="font-urbanist font-medium text-[20px] leading-[100%] tracking-[0.02em] ">
            Explore the latest enhancements in Smart Sage now available for you
            to discover!
          </p>
        </div>
        <div className=" flex justify-evenly flex-wrap mt-8 px-20 gap-10">
          <FeaturesList
            imgSrc="./featuresicons/f1.png"
            title="AI Brilliance"
            text=".Elevate Education Together: Smart Sage, 
Where AI Unites Teachers, Students, and Parents!"
          />
          <FeaturesList
            imgSrc="./featuresicons/f2.png"
            title="Personalized Learning"
            text="Tailored lessons to suit individual 
needs."
          />
          <FeaturesList
            imgSrc="./featuresicons/f3.png"
            title="Enhanced Communication"
            text="Foster stronger teacher-student-parent relationships."
          />
          <FeaturesList
            imgSrc="./featuresicons/f4.png"
            title="Enhanced Parental Involvement"
            text="Smart Sage fosters deeper parental engagement, enriching the educational journey."
          />
          <FeaturesList
            imgSrc="./featuresicons/f5.png"
            title="Dynamic Assessments and Feedback"
            text="Smart Sage delivers dynamic assessments and real-time feedback for continuous learning."
          />
        </div>
      </div>
    </div>
  );
};

export default Features;
