import React from 'react'
import Herotxt from './Herotxt'
import Arrow from './Arrow'

const Leftcontent = () => {
  return (
    <div className="w-[35%] h-full flex flex-col justify-between">
      <Herotxt />
      <Arrow />
    </div>
  )
}

export default Leftcontent