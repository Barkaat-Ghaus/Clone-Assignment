import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header>
        <div>
          <img
            className="w-[204px] h-[57px] absolute top-[46px] left-[72px] rotate-0 opacity-100"
            src="/images/whitelogo.png"
            alt=""
          />
        </div>
        <nav className="w-[702px] h-[40px] absolute top-[54px] left-[656px] rotate-0 opacity-100 p-2 gap-[56px] flex list-none">
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
           <Link to="/"> Home</Link>
          </li>
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
            About us
          </li>
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
            Features
          </li>
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
            FAQs
          </li>
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
            Blogs
          </li>
          <li className=" cursor-pointer font-urbanist font-semibold text-[18px] leading-[24px] tracking-[0.02em] transition-colors text-gray-100 hover:text-[#F7BF0A]">
              <Link to="/contactus"> Contact us</Link>
          </li>
        </nav>
      </header>
    </>
  );
};

export default Header;
