import React from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div 
    className='min-h-screen flex flex-col font-bold'>
        <nav className='w-[100%] flex justify-end bg-blue-500 text-white'>
            <div className='flex gap-5 py-3 px-5 text-xl'>
                <Link to='/register'>Register</Link>
                <Link to='/login'>Login</Link>
            </div>
            
        </nav>

        <section className='text-4xl grow flex items-center justify-center '>
            <div className='w-[50%] flex flex-col gap-5 text-center'>
                <p>Welcome to the Todo App</p>
            </div>
        </section>
    </div>
  )
}

export default LandingPage
