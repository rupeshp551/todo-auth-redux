import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from 'react-router-dom'
import axios from "axios"
import { useDispatch } from 'react-redux';
import { updateTodo } from '../features/todo/todoThunks'

const EditModal = () => {
    const { register, setValue, handleSubmit, reset, formState: { errors } } = useForm()

    // get id of todo to edit use this hook
    const { id } = useParams()

    // to navigate back to home page after updating use this hook
    const navigate = useNavigate()

    // to get current text of todo
    const getCurrentTitle = async() => {
        try {
            const response = await axios.get(`http://localhost:8001/todo/getById/${id}`)

            // console.log(response.data.data.title)

            setValue("title", response.data.data.title)

        } catch (error) {
            console.log("Could not fetch the todo title:", error)
        }
    }

    // get current text whenever the id changes, i.e., whenever new item to edit
    useEffect(() => {
        getCurrentTitle()
    }, [id])

    const dispatch = useDispatch()

    const updateNote = (data) => {
        dispatch(updateTodo({id, data}))
        navigate('/home')
    }

    const handleCancel = () => {
        navigate('/home')
    }

    return (
        <div>
            <form onSubmit={handleSubmit(updateNote)}>
                <div className="max-w-xl mx-auto mt-16 flex w-full flex-col border rounded-lg bg-white p-8">
                    <div className="mb-6">
                        <label htmlFor="title" className="text-sm font-semibold leading-7 text-gray-600 mt-3">
                            Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            {...register("title", {
                                required: {
                                    value: true,
                                    message: "Todo cannot be empty"
                                }
                            })}
                            className="w-full rounded border border-gray-300 bg-white py-1 px-3 text-base leading-8 text-gray-700 outline-none transition-colors duration-200 ease-in-out focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        />
                        {errors.title && <p className='text-xs text-red-600 font-semibold'>{errors.title.message}</p>}
                    </div>

                    <div className='flex justify-center gap-5'>

                        <button className="rounded border-0 mt-5 bg-indigo-500 py-2 px-6 text-lg text-white hover:bg-indigo-600 focus:outline-none" type='submit'>
                            Update
                        </button>
                        <button className="rounded border-0 mt-5 bg-indigo-500 py-2 px-6 text-lg text-white hover:bg-indigo-600 focus:outline-none" type='button' onClick={handleCancel}>
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default EditModal