import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'


const Register = () => {
    const { register, setValue, handleSubmit, reset, formState: { errors } } = useForm()

    const navigate = useNavigate()

    const handleRegister = async(data) => {
        try {
            console.log(data)
            const response = await axios.post("http://localhost:8001/user/register", data)

            console.log(response.data.message)

            if(response.status === 201) {
                reset()
                navigate('/login')
                toast.success(response.data.message)
            }
        } catch (error) {
            // toast.error(error.response.data.message || "There was an unexpected error")
            // console.log("There was an unexpected error:", error.response.data)

            const errData = error.response?.data;
            
            console.log("API Error:", errData);
            
            if (errData?.errors) {
                errData.errors.forEach((err) => toast.error(err));
            } else {
                toast.error(errData?.message || "Something went wrong");
            }
        }
    }

    return (
        <div>
            <section className="flex flex-col items-center pt-6">
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Create an account
                        </h1>
                        <form className="space-y-4 md:space-y-6" method="POST" onSubmit={handleSubmit(handleRegister)}>
                            <div>
                                <label
                                    htmlFor="username"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Enter an username
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="username"
                                    required=""
                                    {...register("username", {
                                        required: {
                                            value: true,
                                            message: "Username cannot be empty"
                                        },
                                        minLength: {
                                            value: 3,
                                            message: "Username must be atleast 3 characters",
                                        },
                                        maxLength: {
                                            value: 20,
                                            message: "Username cannot be longer than 20 characters"
                                        }
                                    })}
                                />
                                {errors.username && <p className='text-xs text-red-600 font-semibold'>{errors.username.message}</p>}
                            </div>
                            
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="example@email.com"
                                    required=""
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
                                <label
                                    htmlFor="password"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    
                                    {...register("password", {
                                        required: {
                                            value: true,
                                            message: "Password cannot be empty"
                                        },
                                        minLength: {
                                            value: 5,
                                            message: "Password must be atleast 5 characters"
                                        },
                                        maxLength: {
                                            value: 15,
                                            message: "Password cannot be longer than 15 characters"
                                        }
                                    })}
                                />
                                {errors.password && <p className='text-xs text-red-600 font-semibold'>{errors.password.message}</p>}
                            </div>
                            <button
                                type="submit"
                                className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            >
                                Create an account
                            </button >
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Already have an account?{" "}
                                <Link
                                    className="font-medium text-blue-600 hover:underline dark:text-blue-500"
                                    to='/login'
                                >
                                    Sign in here
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Register
