import React from "react";

const BlogCard = (props) => {
  return (
    <>
      <div className=" relative rounded-lg shadow-md bg-[#F9FBFE] w-[360px] h-[438] flex flex-col cursor-pointer">
        <div className="p-2 pb-0"
        > <img
          className=" rounded-md  "
          src={props.imgSrc}
          alt=""
        /></div>
       
        <p className="font-urbanist m-3 ml-5 font-thin text-[14px] text-[#94959B] leading-[20px] tracking-[0px]">
          {props.date}
        </p>
        <h3 className="ml-5 font-urbanist font-bold text-[24px] leading-[32px] tracking-[0px]">
          {props.title}
        </h3>
        <button className=" font-urbanist  ml-5 text-[14px] flex absolute bottom-3 ">
          <p className="text-[#F7BF0A]"> READ MORE</p>
          <img className="w-[20] h-[20] ml-4" src="/Images/arrow-right.png" alt="" />
        </button>
      </div>
    </>
  );
};

export default BlogCard;
