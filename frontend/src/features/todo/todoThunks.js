import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import toast from 'react-hot-toast'

const getAccessToken = () => {
    const token = localStorage.getItem("accessToken")
    return token
}

// fetch
export const fetchTodos = createAsyncThunk("todo/fetchAll", async (_, ThunkApi) => {
    try {
        const token = getAccessToken()

        const response = await axios.get("http://localhost:8001/todo/getAll", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        
        return response.data.data
    } catch (error) {
        toast.error(error.response.data.message)
        return ThunkApi.rejectWithValue(error.response.data)
    }
})

//create todo
export const addTodo = createAsyncThunk("todo/add", async (data, ThunkApi) => {
    try {
        const token = getAccessToken()

        const response = await axios.post("http://localhost:8001/todo/create", data, {
            headers: {
                Authorization: `Bearer ${token}` 
            }
        })

        toast.success(response.data.message)

        return response.data.data
    } catch (error) {
        // toast.error(error.response.data.message)
        // return ThunkApi.rejectWithValue(error.response.data)

        const errData = error.response?.data;

        console.log("API Error:", errData);

        if (errData?.errors) {
            errData.errors.forEach((err) => toast.error(err));
        } else {
            toast.error(errData?.message || "Something went wrong");
        }

        return ThunkApi.rejectWithValue(errData);
    }
})

//delete
export const deleteTodo = createAsyncThunk("todo/delete", async (id, ThunkApi) => {
    try {
        const token = getAccessToken()

        const response = await axios.delete(`http://localhost:8001/todo/delete/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        toast.success(response.data.message)

        return id
    } catch (error) {
        toast.error(error.response.data.message)
        return ThunkApi.rejectWithValue(error.response.data)
    }
})

//update
export const updateTodo = createAsyncThunk("todo/update", async ({id,data}, ThunkApi) => {
    try {
        const token = getAccessToken()

        const response = await axios.put(`http://localhost:8001/todo/update/${id}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        toast.success(response.data.message)

        return response.data.data
    } catch (error) {
        // toast.error(error.response.data.message)
        // return ThunkApi.rejectWithValue(error.response.data)

        const errData = error.response?.data;

        console.log("API Error:", errData);

        if (errData?.errors) {
            errData.errors.forEach((err) => toast.error(err));
        } else {
            toast.error(errData?.message || "Something went wrong");
        }

        return ThunkApi.rejectWithValue(errData);
    }
})

