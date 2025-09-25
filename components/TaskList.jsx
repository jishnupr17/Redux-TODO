import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask, fetchTodo } from "../redux/TaskSlice";
import Edit from "./Edit";

const TaskList = () => {
  const { tasks, loading, error } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();



  useEffect(() => {
    dispatch(fetchTodo());
  }, [dispatch]);

  const handleDelete=(id)=>{
    dispatch(deleteTask(id))
  }

  if (loading) return <p>Tasks are loading...</p>;
  if (error) return <p>There was an error: {error}</p>;
  if (tasks.length === 0) return <p>No tasks found.</p>;

  return (
      <div className="flex items-center justify-center ">
    <div className="w-full max-w-md"> {/* limit width and center content */}
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-400">Tasks</h2>
      <ul className="space-y-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className=" rounded-md shadow-sm flex justify-between items-center p-4"
          >
            <div>
              <h3 className="text-lg font-medium text-gray-600">{task.title}</h3>
              {task.description && <p className="text-gray-300">{task.description}</p>}
              <p className="mt-1 text-sm font-semibold">Status: {task.status}</p>
            </div>
            <div className="flex space-x-2">
                <Edit task={task}/>
             
              <button className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-red-600"
              onClick={()=>handleDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};

export default TaskList;

