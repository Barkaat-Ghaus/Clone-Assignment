import React from "react";
import Header from "../Header/Header2";
import CardAboutus from "./cardAboutus";
import Abtlist from "../../Abtlist";
import Footer from "./AbtFooter";

const Aboutus = () => {
  return (
    <>
      <div className="relative">
        <div>
          {" "}
          <Header />
          <img src="./Images/aboutusImg.png" alt="" />
        </div>

        <div className="w-[1300px] h-[339px] opacity-100 rotate-0 absolute top-[602px]">
          <CardAboutus
            head="Welcome to Smart Sage–Where Knowledge Thrives!"
            text="At Smart Sage, we believe that education should be dynamic, engaging, and accessible to all. Our e-learning portal is designed to revolutionize the way students learn, teachers teach, and parents engage with their children's education.
          "
            ImgSrc="./Images/abtImg1.png"
          />
        </div>
        <div className="w-[1300px] h-[900px] opacity-100 rotate-0 absolute top-[1313px] flex gap-14">
          <div className="size-full ml-5">
            <img src=".\Images\abtImg2.png" alt="" />
          </div>

          <div>
            <h1 className="text-center font-urbanist font-bold text-[50px] leading-[150%] tracking-[0.02em]">
              OurMission
            </h1>
            <div>
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Empower Students"
                text="Smart Sage is dedicated to providing students with a dynamic and personalized learning experience. We strive to ignite curiosity, foster creativity, and instill a lifelong love for learning by offering innovative courses, interactive content, and tailored support."
              />
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Support Teachers"
                text="We are committed to equipping educators with the tools and resources they need to inspire and empower their students. Through our platform, teachers can access customizable lesson plans, collaborate with peers, and leverage data-driven insights to enhance teaching effectiveness."
              />
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Engage Parents"
                text="Smart Sage recognizes the vital role parents play in their children's education. That's why we've developed a dedicated parent module to foster meaningful involvement and support. From tracking academic progress to accessing resources, we empower parents to be active partners in their children's learning journey."
              />
            </div>
          </div>
        </div>

        <div className="w-[1300px] h-[900px] opacity-100  rotate-0 absolute top-[2150px] flex gap-10">
          <div>
            <h1 className="text-center font-urbanist font-bold text-[50px] leading-[150%] tracking-[0.02em]">
             Our Core Values
            </h1>
            <div>
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Innovation "
                text="We embrace innovation as the driving force behind everything we do, constantly seeking new ways to enhance the learning experience and meet the evolving needs of our users.."
              />
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Excellence"
                text="We are committed to excellence in education, setting high standards for ourselves and our community to ensure that every student, teacher, and parent receives the highest quality of service and support."
              />
              <Abtlist
                ImgSrc="/Images/checkmark-circle.png"
                title="Inclusivity"
                text="We believe that education should be inclusive and accessible to all, regardless of background or circumstance. We are dedicated to creating a diverse and welcoming learning environment where everyone has the opportunity to succeed."
              />
            </div>
          </div>{" "}
          <div className="size-full">
            <img src=".\Images\abtImg2.png" alt="" />
          </div>
        </div>
            <div className="relative">
              <Footer/>
            </div>
      </div>
    </>
  );
};

export default Aboutus;
