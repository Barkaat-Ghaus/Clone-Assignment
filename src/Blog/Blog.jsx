import React from "react";
import BlogCard from "./BlogCard";

const Blog = () => {
  return (
    <>
      <div 
      id="Blogs"
      
      className="absolute top-[4800px] w-[1350px] h-[680px] rotate-0 opacity-100 flex flex-col bg-[#F6F6F6] ">
        <h1 className="font-urbanist font-bold text-[48px] leading-[120%] tracking-[-1px] pl-36 pt-14">
          Our Blog
        </h1>
        <img className="w-[156px] h-[154px] absolute ml-8 -bottom-16 opacity-100" src="/images/Titik-titik.png" alt="" />
        <div className="w-full h-[420px] rotate-0 opacity-100 rounded-[8px] flex flex-row flex-wrap mt-8 px-20 gap-10">
          <BlogCard
            imgSrc="/Images/BlogImg1.png"
            date="01 feb 2024"
            title="Riding Together: Navigating the Carpool Lane of Life"
          />
          <BlogCard
            imgSrc="/Images/BlogImg2.png"
            date="01 feb 2024"
            title="Riding Together"
          />
          <BlogCard
            imgSrc="/Images/BlogImg3.png"
            date="01 feb 2024"
            title="Riding Together: Navigating the Carpool Lane of Life"
          />
        </div>
       
      </div>
    </>
  );
};

export default Blog;
