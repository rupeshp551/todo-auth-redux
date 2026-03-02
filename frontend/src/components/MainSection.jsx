import React from 'react'
import Card from './Card'
import { useSelector } from 'react-redux'

const MainSection = () => {
  const { todos } = useSelector((state) => state.todo)

  return (
    <section className='flex-1 overflow-y-auto'>
      {
        todos.map((todo) => <Card key={todo._id} todo={todo} /> )
      }
    </section>
  )
}

export default MainSection
