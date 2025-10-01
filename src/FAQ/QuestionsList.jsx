import React,{useState,useRef} from "react";

const QuestionsList = () => {

    const [isOpen, setIsOpen] = useState(false); // State to track toggle
const BGref = useRef();
const ShowRef = useRef();


    const handleToggle = () => {
      setIsOpen(!isOpen);
      BGref.current.style.backgroundColor = isOpen ? '#F7F7F7' : '#F7BF0A';
      ShowRef.current.style.display = isOpen ? 'none' : 'block';
    };

  return (
    <>
      <div className="flex flex-col  ">
        <div className="flex  pt-3 w-[1300px]  h-[60px] rotate-0 opacity-100 border-t-2 border-[#DEDEDE] justify-between">
          <h2 className="font-dm-sans font-normal text-[26px] leading-[46px] tracking-[0em]">
            Quisque eu mattis risus. Phasellus justo sem
          </h2>
          <div  
          onClick={handleToggle}
          ref= {BGref}
          className="w-[65px] h-[65px]  cursor-pointer rounded-full flex items-center justify-center  rotate-0 opacity-100 text-center bg-[#F7F7F7]">
            <img
              className="w-[20px] h-[20px] "
             src= {isOpen ? "./OtherIcons/cut.png": "./OtherIcons/plus.png"}
              alt=""
            />
          </div>
        </div>
         <p 
           ref={ShowRef}
          className=" pr-10 font-dm-sans font-semibold text-wrap text-[20px] leading-[46px] tracking-[0em] text-[#786F77] hidden">
            Quisque eu mattis risus. Phasellus justo sem, ultricies ut dignissim sit amet, gravida in est. Aenean ullamcorper aliquam maximus. Curabitur facilisis felis vel nunc condimentum, vel ullamcorper lacus ultrices. Sed dictum sed augue id commodo. 

        </p>
       
      </div>
    </>
  );
};

export default QuestionsList;
