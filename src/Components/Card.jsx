import React from 'react'

const Card = ({TagImage,MainTitle,MainText,image}) => {
  return (
    <div className="bg-white gap-[30px] w-[407px] py-[30px] px-[30px] rounded-4xl">
     <img src={TagImage}/>
     <h3 className='text-[22px] font-bold pt-[15px]'>{MainTitle}</h3>
     <p className='text-[#555555] text-[16px] pt-[20px] pb-[46px]'>{MainText}</p>
     <img src={image}/>
    </div>
  )
}

export default Card
