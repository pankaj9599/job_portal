import React from "react";
import {Carousel}from "@mantine/carousel";
import {Category}from"../../Data/Data";
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';

const JobCategory = () => {
  return (
    <div className=" flex flex-col items-center mt-20 pb-5">
      
      <div className="text-4xl text-center font-semibold mb-5 text-mine-shaft-100">
        Browse <span className="text-bright-sun-400">Job</span> Categories
      </div>
      <div className="text-center text-mine-shaft-200 text-lg w-1/2 mx-auto">
        Find diverse job opportunities tailored to your skills. Start your career journey today!
      </div>

       



<div className="mt-10 w-full flex justify-center overflow-hidden px-4">
  <Carousel
    slideSize="20%"
    // height={320}
    slideGap="md"
    // align="start"
    loop
    className="w-full max-w-7xl"
  >
    {Category.map((category, index) => (
      <Carousel.Slide key={index}>
        <div className="flex flex-col items-center w-48 h-60 border-2 border-bright-sun-500 rounded-xl gap-2 justify-centerhover:shadow-md transition hover:scale-105 ">
          <div className="w-12 h-12 bg-bright-sun-500 rounded-full mt-4 flex items-center justify-center">
            <img
              src={category.icon}
              alt={category.title}
              className="w-8 h-8 object-contain"
            />
          </div>
          <div className="text-xl text-mine-shaft-200 font-semibold text-center px-2">
            {category.title}
          </div>
          <div className="text-sm text-mine-shaft-200 text-center px-3">
            {category.description}
          </div>
          <div className="text-lg text-bright-sun-400 mb-4">{category.jobs}</div>
        </div>
      </Carousel.Slide>
    ))}
  </Carousel>
</div>






     
    </div>
  );
};

export default JobCategory;
