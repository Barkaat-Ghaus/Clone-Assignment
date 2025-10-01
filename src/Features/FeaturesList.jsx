import React from "react";

const FeaturesList = (props) => {
  return (
    <div>
      <div className="flex flex-col gap-7 justify-center items-center  w-72">
        <div className="w-[140px] h-[140px] rotate-0 opacity-100 bg-[#fff9f9] rounded-full flex items-center justify-center overflow-hidden">
          <img src={props.imgSrc} alt="" />
        </div>
        <div className="flex flex-col gap-7">
          <h3 className="font-urbanist font-medium text-[20px] leading-[100%] tracking-[0.02em] text-center">
            {props.title}
          </h3>
          <p className="font-urbanist font-thin text-[#94959B] text-wrap text-[20px] leading-[150%] tracking-[0em] text-center">
            {props.text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturesList;
