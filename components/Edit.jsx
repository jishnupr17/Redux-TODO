import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask } from "../redux/TaskSlice";


const Edit = ({ task }) => {
  const [isEdit, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);

  const dispatch = useDispatch();

  const handleEdit=()=>{
    dispatch(editTask({id:task.id,title,description,status}))
    setIsEditing(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    
   
  };

  return (
    <div>
      {isEdit ? (
        // Modal Overlay
        <div className="absolute bg-white p-4 border rounded-md shadow-lg z-10">
          {/* Modal Box */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-md shadow-lg w-full max-w-md space-y-4"
          >
            <h2 className="text-xl font-semibold mb-2 text-indigo-500 text-center">
              Edit Task
            </h2>

            {/* Task Name */}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task Name"
              required
              className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            {/* Task Description */}
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task Description"
              rows="3"
              required
              className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            ></textarea>

            {/* Task Status */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border rounded-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Buttons */}
            <div className="flex justify-between space-x-2">
              <button
                type="submit"
                className="flex-1 bg-green-500 text-white py-2 rounded-md hover:bg-green-600 font-semibold"
                 onClick={handleEdit}
             >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-500 text-white py-2 rounded-md hover:bg-gray-600 font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      )}
    </div>
  );
};

export default Edit;
