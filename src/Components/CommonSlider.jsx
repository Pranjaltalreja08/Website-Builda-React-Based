import React from 'react'
import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
console.log("SliderCard Value:", Slider);
console.log("SliderCard Type:", typeof Slider);

const CommonSlider = ({data,CardComponent}) => {
    const defaultSettings={
    slidesToShow: 2,
    slidesToScroll: 1,
    infinite: true,
    arrows: true,
    dots:true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
    
  };
  return (
    <div className="w-full mx-auto max-w-[1200px] ">
      <Slider {...defaultSettings}>
      {data.map((items,index) => (
            <div key={index}>
                <CardComponent {...items}/>
            </div>
      )
      )}
      </Slider>
    </div>
  )
}

export default CommonSlider
