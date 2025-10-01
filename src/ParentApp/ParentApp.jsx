import React from 'react'
import AppList from "../AppList";

const ParentApp = () => {
  return (
     <>
      <div className=" absolute top-[2650px] w-[1300px] h-[900px]  rotate-0 opacity-100 flex justify-center">
        <div>
            <div className="text-wrap flex flex-col gap-6 pl-14">
              <h1 className="font-poppins font-semibold text-[40px] leading-[150%] tracking-[0.02em]">
                Parent App
              </h1>
              <p className=" text-[#94959B] font-urbanist text-wrap font-thin text-[20px] leading-[100%] tracking-[0.02em] ">
                A window to your child's education, fostering collaboration and support for their academic success.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <AppList
                imgSrc="./OtherIcons/pA icon1.png"
                title="Real-Time Progress Tracking"
                text="nstantaneous monitoring of your child's academic advancement."
              />
              <AppList
                imgSrc="./OtherIcons/PA icon2.png"
                title="Parent-Teacher Collaboration"
                text="Communicate with mentors via Calls and chat options."
              />
              <AppList
                imgSrc="./OtherIcons/PA icon3.png"
                title="Engage with the chatbot."
                text="Interact with the chatbot and engage for inputs."
              />
            </div>
          </div>
        <div className="flex flex-row gap-280 ">
          <div className="relative  w-[640px]  h-[540px] ">
            <img
              className="w-[540px] h-[540px] absolute top-0 left-0  object-cover "
              src="./images/image.png"
              alt=""
            />
            <img
              className="absolute bottom-0 left-32"
              src="./images/iphone 6.png"
              alt=""
            />
          </div>
          
        </div>
      </div>
    </>
  )
}

export default ParentApp