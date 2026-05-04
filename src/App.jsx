import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import Progresstracker from './Components/Progresstracker'

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  }

  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_,i) => i != index));
  }
  const clearTasks = () => {
    setTasks([]);
  }

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>🚀 Reminder Runner</h1>
      <p><i>Stay focused. Finish your tasks.</i></p>
        <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? "🌙 Dark" : "☀️ Light"}</button>
      <Taskform addTask={addTask}/>
      <Tasklist tasks = {tasks}  
      updateTask = {updateTask}
      deleteTask = {deleteTask}/>
      <Progresstracker tasks = {tasks}/>
       {tasks.length> 0 && 
       (<button onClick= {clearTasks} className='clear-btn'> Clear All Tasks</button>)}
    </div>
  )
}
