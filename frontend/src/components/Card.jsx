import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import toast from "react-hot-toast"
import axios from "axios"
import DeleteModal from './DeleteModal';
import { useDispatch } from 'react-redux';
import { deleteTodo } from '../features/todo/todoThunks';

const Card = ({ todo }) => {
  const [ delModal, setDelModal ] = useState(false)
  const [ todoToDel, setTodoToDel ] = useState(null)

  const handleDelete = (id) => {
    setDelModal(true)
    setTodoToDel(id)
  }

  const cancelDel = () => {
    setDelModal(false)
    setTodoToDel(null)
  }

  const dispatch = useDispatch()

  const confirmDel = async() => {
    dispatch(deleteTodo(todoToDel))
  }
 
  return (
    <div className='py-2 px-4 border-b-2 text-xl flex justify-center items-center'>
      <p className='flex-1'>{todo.title}</p>

      <div className='flex gap-5'>
        <Link to={`/editTodo/${todo._id}`} >
          <button className='bg-blue-500 text-white p-2 rounded hover:bg-blue-300 '><FaEdit /></button>
        </Link>
        
        <button className='bg-red-500 text-white p-2 rounded hover:bg-red-300 ' 
        onClick={() => handleDelete(todo._id)} ><MdDelete /></button>
      </div>
      {delModal && <DeleteModal cancelDel={cancelDel} confirmDel={confirmDel} />}

    </div>
  )
}

export default Card
