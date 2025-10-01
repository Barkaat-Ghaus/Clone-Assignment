import React from "react";

const Abtlist = (props) => {
  return (
    <>
      <div>
        <div className="flex gap-7 justify-center items-center px-24 my-8">
          <div className="w-[72px] h-[72px] rotate-0 opacity-100 bg-[#98FB98] rounded-full flex items-center justify-center overflow-hidden">
            <img className="size-32" src={props.ImgSrc} alt="" />
          </div>
          <div className="flex flex-col gap-5">
            <h3 className="font-urbanist font-medium text-[24px] leading-[100%] tracking-[0.02em] ">
              {props.title}
            </h3>
            <p className="font-urbanist font-thin text-[#94959B] text-wrap text-[20px] leading-[150%] tracking-[0em] ">
              {props.text}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Abtlist;
