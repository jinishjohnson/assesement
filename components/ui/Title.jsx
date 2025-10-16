import React from 'react'

const Title = (props) => {
  return (
    <div className="w-full my-6 md:my-12 bg-[#f5f5f5]/20">
      <p className="text-lg md:text-2xl font-medium text-center text-[#333] pt-6 md:pt-12">{props.title}</p>
      <h1 className="text-2xl md:text-4xl font-bold mt-2 text-center text-[#333]">{props.subtitle}</h1>
      <p className="text-center w-11/12 md:w-3/4 lg:w-1/2 mx-auto mt-4 text-[#666] text-base md:text-lg">
        {props.description}
      </p>
    </div>
  )
}

export default Title
