import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

const Login = () => {
    const { register, setValue, handleSubmit, reset, formState: { errors } } = useForm()

    const navigate = useNavigate()

    const handleLogin = async(data) => {
        try {
            const response = await axios.post("http://localhost:8001/user/login", data)

            console.log(response)

            if(response.status === 200) {
                localStorage.setItem("accessToken", response.data.accessToken)

                localStorage.setItem("refreshToken", response.data.refreshToken)

                localStorage.setItem("name", response.data.data.username)

                localStorage.setItem("loginStatus", "true")

                toast.success(response.data.message)

                navigate('/home')
            }

        } catch (error) {
            toast.error(error.response.data.message)
            console.log("There was an unexpected error:", error.response.data.message)
        }
    }

    return (
        <div>
            <main className="w-full h-screen flex flex-col items-center justify-center px-4">
                <div className="max-w-sm w-full text-gray-600 space-y-5">
                    <div className="text-center pb-8">
                        <div className="mt-5">
                            <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">
                                Log in to your account
                            </h3>
                        </div>
                    </div>
                    <form onsubmit="event.preventDefault()" className="space-y-5" onSubmit={handleSubmit(handleLogin)}>
                        <div>
                            <label className="font-medium"> Email </label>
                            <input
                                type="email"
                                required=""
                                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-red-600 shadow-sm rounded-lg"
                                {...register("email", {
                                    required: {
                                        value: true,
                                        message: "Email cannot be empty"
                                    }
                                })}
                            />
                            {errors.email && <p className='text-xs text-red-600 font-semibold'>{errors.email.message}</p>}
                        </div>
                        <div>
                            <label className="font-medium"> Password </label>
                            <input
                                type="password"
                                required=""
                                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-red-600 shadow-sm rounded-lg"
                                {...register("password", {
                                    required: {
                                        value: true,
                                        message: "Password cannot be empty"
                                    },
                                })}
                            />
                            {errors.password && <p className='text-xs text-red-600 font-semibold'>{errors.password.message}</p>}
                        </div>
                        {/* <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-x-3">
                                <input
                                    type="checkbox"
                                    id="remember-me-checkbox"
                                    className="checkbox-item peer hidden"
                                />
                                <label
                                    htmlFor="remember-me-checkbox"
                                    className="relative flex w-5 h-5 bg-white peer-checked:bg-red-600 rounded-md border ring-offset-2 ring-red-600 duration-150 peer-active:ring cursor-pointer after:absolute after:inset-x-0 after:top-[3px] after:m-auto after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45"
                                />
                                <span>Remember me</span>
                            </div>
                            <a
                                href="javascript:void(0)"
                                className="text-center text-red-600 hover:text-red-500"
                            >
                                Forgot password?
                            </a>
                        </div> */}
                        <button className="w-full px-4 py-2 text-white font-medium bg-red-600 hover:bg-red-500 active:bg-red-600 rounded-lg duration-150">
                            Sign in
                        </button>
                    </form>
                    
                    <p className="text-center">
                        Don't have an account?
                        <Link
                            to='/register'
                            className="font-medium text-red-600 hover:text-red-500"
                        >
                            Sign up
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    )
}

export default Login
