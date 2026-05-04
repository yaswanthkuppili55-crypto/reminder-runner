import React from 'react'

export default function Tasklist({tasks, updateTask, deleteTask}) {
    const toggleComplete = (index) => {
      const updatedTask = {...tasks[index], completed: !tasks[index].completed};
      updateTask(updatedTask, index);
    }



  return (
     <ul className='task-list'>
        {tasks.map((task, index) => (
          <li key={index} className={task.completed ? "completed" : ""}>
            <div>
              <span>{task.text}</span>
                <small>({task.priority}, {task.category}) ⏰ {task.time}</small>
            </div>

            <div>
              <button onClick={() => toggleComplete(index)}>{task.completed ? "undo" : "Complete"}</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>

          </li>
        ))}
     </ul>
  )
}
