import React from "react";
import Header from "../Header/Header2";
import Footer from "./ContactPageFooter";

const Contactus = () => {
  return (
    <>
      <div>
        <div>
          {" "}
          <Header />
          <img src="./Images/contactusImg.png" alt="" />
        </div>
        <div className="w-[1300px] h-[861px] opacity-100 rotate-0 absolute top-[580px] left-[4px]">
          <div class="w-[491px] h-[647px] opacity-100 rotate-0 absolute top-[107px] left-[120px] z-5">
            <img src="/Images/Frame 1.png" class="absolute top-0 left-0 z-0" />
            <img src="/Images/get2.png" class="absolute top-12 left-12 z-5" />
          </div>
          <div className="form flex flex-col gap-12 w-[537px] h-[566px] opacity-100 rotate-0 absolute top-[146px] left-[691px]">
            <input
              className="p-3 w-[537px] h-[62px] opacity-100 rounded-[10px] border-[0.3px] border-black"
              type="text"
              placeholder="Your Name"
            />
            <input
              className="p-3 w-[537px] h-[62px] opacity-100 rounded-[10px] border-[0.3px] border-black"
              type="email"
              placeholder="Email Address"
            />
            <input
              className="p-3 w-[537px] h-[62px] opacity-100 rounded-[10px] border-[0.3px] border-black"
              type="phone"
              placeholder="Phone Number "
            />
            <textarea
              className=" p-3 w-[537px] h-[132px] opacity-100 rounded-[10px] border-[0.3px] border-black"
              type="text"
              placeholder="Message"
            />
              <input
              className="  w-[537px] h-[62px] text-xl cursor-pointer bg-[#F7BF0A] text-white opacity-100 rounded-[10px]"
              type="submit"
            value="Submit"
            />
          </div>
        </div>
        <div className="relative"> <Footer/></div>
       
      </div>
    </>
  );
};

export default Contactus;
