import React from "react";
import AppList from "../AppList";

const StudentApp = () => {
  return (
    <>
      <div className="absolute top-[1850px] w-[1300px] h-[900px] rotate-0 opacity-100 flex">
        <div className="flex flex-row gap-280 ">
          <div className="relative  w-[640px]  h-[540px] ">
            <img
              className="w-[540px] h-[540px] absolute top-0 left-0  object-cover "
              src="./images/image.png"
              alt=""
            />
            <img
              className="absolute bottom-0 left-32"
              src="./images/iphone 4.png"
              alt=""
            />
          </div>
          <div>
            <div className="text-wrap flex flex-col gap-6 pl-14">
              <h1 className="font-poppins font-semibold text-[40px] leading-[150%] tracking-[0.02em]">
                Students App
              </h1>
              <p className=" text-[#94959B] font-urbanist text-wrap font-thin text-[20px] leading-[100%] tracking-[0.02em] ">
                The Smart Sage Student App offers personalized learning
                experiences tailored to individual needs.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <AppList
                imgSrc="./OtherIcons/SA icon(1).png"
                title="Interactive Lessons"
                text="Engaging learning experiences tailored to individual student needs.."
              />
              <AppList
                imgSrc="./OtherIcons/SA icon(2).png"
                title="AI-Driven Tutoring"
                text="Personalized guidance and support powered by artificial intelligence algorithms."
              />
              <AppList
                imgSrc="./OtherIcons/SA icon (3).png"
                title="Adaptive Assessments, and Real-Time Feedback"
                text="Continuous evaluation and immediate insights tailored to student progress."
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentApp;
