import { createSlice } from '@reduxjs/toolkit'
import { addTodo, deleteTodo, fetchTodos, updateTodo } from './todoThunks'

const initialState = {
  todos: [],
  loading: false,
  error: null
}

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

        //fetch
            .addCase(fetchTodos.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading = false,
                state.todos = action.payload || []
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.loading = false,
                state.error = action.payload
            })

            //add
            .addCase(addTodo.fulfilled, (state, action) => {
                if(action.payload) {
                    state.todos.push(action.payload)
                }
            })

             //delete
            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.todos = state.todos.filter((item)=> item._id !== action.payload)
            })

               //update
            .addCase(updateTodo.fulfilled, (state, action) => {
                const index = state.todos.findIndex((item)=>item._id === action.payload._id)
                if(index !== -1) state.todos[index] = action.payload
            })



    }
})

export default todoSlice.reducer