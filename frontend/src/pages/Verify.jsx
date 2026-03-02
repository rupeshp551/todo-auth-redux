import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Verify = () => {
    const params = useParams()

    const token = params.id 

    console.log(token)

    const [ message, setMessage ] = useState("")

    const [ success, setSuccess ] = useState(false)

    const navigate = useNavigate()

    const verifyEmail = async() => {
        try {
            const response = await axios.get('http://localhost:8001/user/verify', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })

            console.log(response)

            setMessage(response.data.message)

            setSuccess(response.data.success)

            
            setTimeout(() => {
                navigate('/')
            }, 3000)   
            
        } catch (error) {
            setMessage(error.response?.data?.message)
            console.log(error)
        }
    }

    useEffect(() => {
        verifyEmail()
    }, [])

  return (
    <div className='h-screen flex justify-center items-center bg-gray-200'>
        <div className={`bg-white p-5 rounded text-center font-bold text-xl 
          ${success === true ? "text-green-600" : "text-red-500"}`} >
            {message}
        </div>
    </div>
  )
}

export default Verify
