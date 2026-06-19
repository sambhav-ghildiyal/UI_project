import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const cards = [
    {
      id: 1,
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop',
      title: 'Satisfied',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=688&auto=format&fit=crop',
      title: 'Engaged',
      description:
        'Quisquam beatae nemo provident laudantium officiis.'
    },
    {
      id: 3,
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=688&auto=format&fit=crop',
      title: 'Interested',
      description:
        'Potential users exploring the platform and services.'
    }
  ]

  return (
    <>
      <Section1 cards={cards} />
      <Section2 />
    </>
  )
}

export default App