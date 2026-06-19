import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = ({ cards }) => {
  return (
    <div className="w-[65%] h-full flex gap-6 overflow-x-auto">
      {cards.map((card) => (
        <Rightcard
          key={card.id}
          {...card}
        />
      ))}
    </div>
  )
}

export default Rightcontent