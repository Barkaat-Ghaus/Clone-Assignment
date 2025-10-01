import React from "react";

const CardAboutus = (props) => {
  return (
    <>
      <div className="flex gap-10  ml-16">
        <div className="flex flex-col gap-5">
          <h1  className="font-urbanist font-semibold text-[40px] leading-[150%] tracking-[0.02em]">{props.head}</h1>
          <p  className="font-urbanist text-[#94959B] font-normal text-[20px] leading-[110%] tracking-[0.02em] text-justify mb-5" >{props.text}</p>
            <p  className="font-urbanist text-[#94959B] font-normal text-[20px] leading-[110%] tracking-[0.02em] text-justify" >{props.text}</p>
        </div>
        <img  className="w-[536px] h-[507px]" src={props.ImgSrc} alt="" />
      </div>
    </>
  );
};

export default CardAboutus;
