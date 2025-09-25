import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/TaskSlice';


const AddTask = () => {

    const[title,setTitle]=useState('')
    const[description,setDescription]=useState('')
    const [status,setStatus]=useState('')
    const dispatch=useDispatch()

    const HandleSubmit=(e)=>{
        e.preventDefault()

        const newtask={
            id:Date.now(),
            title,
            description,
            status
        }
        dispatch(addTask(newtask))
        setTitle('')
        setDescription('')
        setStatus('to do')

    }
  return (

    <form onSubmit={HandleSubmit} className="w-full max-w-md mx-auto bg-white p-6 rounded-md shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-indigo-500 text-center">
        Add New Task
      </h2>

      {/* Task Name */}
      <div className="mb-4">
        <input
          type="text"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          placeholder="Task Name"
          required
          className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Task Description */}
      <div className="mb-4">
        <textarea
          placeholder="Task Description"
          rows="3"
           value={description}
          onChange={(e)=>setDescription(e.target.value)}
          required
          className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        ></textarea>
      </div>

      {/* Task Status */}
      <div className="mb-4">
        <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
          className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-indigo-500 text-white py-2 rounded-md hover:bg-indigo-600 font-semibold"
      >
        Add Task
      </button>
    </form>
  );
};

export default AddTask;
