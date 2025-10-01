import React from "react";

const FooterList = (props) => {
  return (
    <>
      {" "}
      <div className="w-1/3">
        <h1 className="font-urbanist font-semibold text-[24px] leading-[36px] tracking-[0.02em]"
>{props.heading}</h1>
        <ul className="mt-5 flex flex-col gap-4 font-normal text-[#94959B]">
          <li>{props.list1}</li>
          <li>{props.list2}</li>
          <li>{props.list3}</li>
          <li>{props.list4}</li>
          <li>{props.list5}</li>
        </ul>
      </div>
    </>
  );
};

export default FooterList;
