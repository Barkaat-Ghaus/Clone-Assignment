import React from "react";
import Header from "../Header/Header";

const Home = () => {
  return (
    <div
      className="w-[1300px] rotate-0 opacity-100 
"
    >
      <Header />
      <div id="home" className="flex">
        <div className=" w-[692px] h-[264px] absolute top-[345px] left-[60px] rotate-0 opacity-100 gap-10">
          <p className="font-poppins font-semibold flex-wrap text-[47px] leading-[100%] tracking-[0em]">
            Join the Future of Education with SmartSage's AI-Integrated Platform
          </p>
          <p className=" mt-10 text-[#94959B] font-urbanist font-medium text-[20px] leading-[100%] tracking-[0.02em]">
            Connect Students, Teachers, and Parents effortlessly!
          </p>
        </div>

        <div>
          <img
            className="w-[156px] h-[154px] absolute top-[150px] left-[1057.85px] rotate-0 opacity-100 rounded-[20px]
"
            src="/images/Titik-titik.png"
            alt=""
          />
          <div className="absolute top-[266px] left-[790px] w-[33px] h-[33px] bg-[#FFC042] rounded-full rotate-0 opacity-100"></div>
          <div
            className=" bg-[#FF4F60] w-[68px] h-[68px] absolute top-[369px] left-[1220px] -rotate-[30deg] opacity-100 z-20 rounded-[70px]
"
          ></div>
          <div className="w-[540px] h-[540px] absolute top-[251px] left-[732px] rotate-0 opacity-100 bg-[#F7BF0A] rounded-full flex items-center justify-center overflow-hidden">
            <img
              src="/images/Mask group.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute top-[580px] left-[710px] w-[101.35px] h-[101.66px] rotate-0 opacity-100 ">
            <img src="./images/vector 1.png" alt="" />
          </div>

          <div
            className=" bg-[#44D39C] w-[60px] h-[60px] absolute top-[730px] left-[1220px] rotate-0 opacity-100 rounded-full
"
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Home;
