import React from "react";
import FooterList from "../Footer/FooterList";


const Footer = () => {
  return (
    <>
      <div className="absolute flex gap-60 top-[2358px] w-[1350px] h-[420px] bg-[#ffff] p-10 opacity-100">
        <div className="flex flex-col gap-8 w-1/5">
          <img className="w-[204px] h-[57px] " src="./Images/Layer_1.png" alt="" />
          <p className="font-urbanist font-semibold text-[#94959B] text-wrap text-[20px] leading-[150%] tracking-[0em] ">Connect Students, Teachers, and Parents effortlessly!</p>
          <img className="size-12"
          src="./Images/Sosmed.png" alt="" />
        </div>
        <div className="w-3/4 gap-5 flex">
        <FooterList heading="Landing" list1="About us" list2="Contact Us" list3="Features" list4="FAQs" list5="Blogs"/>
        <FooterList heading="Apps" list1="Student App" list2="Parent App" list3="Teacher App"/>
        <FooterList heading="Utility" list1="FAQ" list2="Terms and Conditions"/>
        </div>
     
      </div>
    </>
  );
};

export default Footer;