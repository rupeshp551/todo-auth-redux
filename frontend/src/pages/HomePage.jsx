import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { IoIosAdd } from "react-icons/io"
import Footer from '../components/Footer'
import MainSection from '../components/MainSection'
import { useDispatch } from 'react-redux'
import { addTodo, fetchTodos } from '../features/todo/todoThunks'

const HomePage = () => {
    const [ inputValue, setInputValue ] = useState("")

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchTodos())
    }, [dispatch])

    const handleAdd = () => {
        dispatch(addTodo({title: inputValue}))
        setInputValue("")
    }

  return (
    <div className='flex flex-col min-h-screen'>

        <div className='sticky top-0'>

            <Header />

            <section className='text-center bg-gray-200 pb-5 flex justify-center items-center '>
                <input type="text" placeholder='Enter your task here...' 
                className='border-2 border-gray-300 text-xl p-2 rounded outline-none w-[35%] mr-3 '
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} />

                <button className='bg-green-500 p-2 text-2xl border-gray-300 rounded text-white hover:bg-green-300 '
                onClick={handleAdd} >
                    <IoIosAdd />
                </button>
            </section>

        </div>
        
        <MainSection />

        <Footer />
        
    </div>
  )
}

export default HomePage
