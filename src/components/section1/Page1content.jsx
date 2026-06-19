import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = ({ cards }) => {
  return (
    <div className="w-[92%] mx-auto py-10 h-[90%] flex gap-10">
      <Leftcontent />
      <Rightcontent cards={cards} />
    </div>
  )
}

export default Page1content