import React from 'react'
import AppList from "../AppList";

const TeacherApp = () => {
  return (
     <>
      <div className="absolute top-[3450px] w-[1300px] h-[900px] rotate-0 opacity-100
 flex">
        <div className="flex flex-row gap-280 ">
          <div className="relative  w-[640px]  h-[540px] ">
            <img
              className="w-[540px] h-[540px] absolute top-0 left-0  object-cover "
              src="./images/image.png"
              alt=""
            />
            <img
              className="absolute bottom-0 left-32"
              src="./images/iphone 5.png"
              alt=""
            />
          </div>
          <div>
            <div className="text-wrap flex flex-col gap-6 pl-14">
              <h1 className="font-poppins font-semibold text-[40px] leading-[150%] tracking-[0.02em]">
                Teacher App
              </h1>
              <p className=" text-[#94959B] font-urbanist text-wrap font-thin text-[20px] leading-[100%] tracking-[0.02em] ">
               Empowering educators with AI-enhanced tools for personalized instruction and assessment.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <AppList
                imgSrc="./OtherIcons/TA icon1.png"
                title="AI-driven Tools"
                text="Collaborative Tools for Personalized Lesson Planning."
              />
              <AppList
                imgSrc="./OtherIcons/TA icon2.png"
                title="Student Monitoring"
                text="Continuous assessment and observation of student progress."
              />
              <AppList
                imgSrc="./OtherIcons/TA icon3.png"
                title="Seamless Communication"
                text="Effortless and fluid interaction channels with students and parents"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TeacherApp