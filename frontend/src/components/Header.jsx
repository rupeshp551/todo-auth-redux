import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Header = () => {
  const username = localStorage.getItem("name")

  const navigate = useNavigate()

  const handleLogout = async() => {
    const token = localStorage.getItem("accessToken")

    const response = await axios.delete("http://localhost:8001/user/logout", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    console.log(response.data)

    localStorage.clear()

    navigate('/') // navigate back to Landing Page
  }

  return (
    <div>
      <div className='bg-gray-200 font-bold pt-2 w-full flex justify-between'>
        <span className='pl-2'>Hi, {username}!</span>
        <button className='pr-2' onClick={handleLogout}>Logout</button>
      </div>
      <Link to='/home'>
        <h1 className='text-center text-3xl p-5 pt-0 font-bold bg-gray-200 ' >To Do App</h1>
      </Link>
    </div>
  )
}

export default Header
