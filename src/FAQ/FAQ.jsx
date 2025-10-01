import React, { useState } from "react";
import QuestionsList from "./QuestionsList";

const FAQ = () => {

  return (
    <>
      <div
      id="faqs"
       className="absolute top-[4146px]  w-[1300px] opacity-100 ">
        <div className="flex flex-col items-center gap-10 ml-12 ">
          <h1 className="font-poppins font-semibold text-[40px] leading-[100%] tracking-[0.02em]">
            Frequently Asked Questions
          </h1>
          <QuestionsList/>
          <QuestionsList/>
          <QuestionsList/>
          <QuestionsList/>
        </div>
      </div>
    </>
  );
};

export default FAQ;
