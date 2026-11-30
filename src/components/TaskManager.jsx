import { useRef, useState } from 'react'
import TaskForm from './TaskForm.jsx'
import TaskSummary from './TaskSummary.jsx'

function TaskManager() {
  const [tasks, setTasks] = useState([])
  const nextTaskId = useRef(0)

  function onAddTask(title) {
    const id = nextTaskId.current
    nextTaskId.current += 1
    setTasks((currentTasks) => [
      ...currentTasks,
      { id, title, completed: false },
    ])
  }

  function onToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function onDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <>
      <TaskSummary tasks={tasks} />
      <TaskForm
        tasks={tasks}
        onAddTask={onAddTask}
        onToggleTask={onToggleTask}
        onDeleteTask={onDeleteTask}
      />
    </>
  )
}

export default TaskManager
