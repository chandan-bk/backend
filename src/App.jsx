import { useEffect, useState } from "react";
import Header from "./components/header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskSummary from "./components/TaskSummary.jsx";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState(() => {
        try {
            const saved = localStorage.getItem("studentTasks");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });


useEffect(() => {
        localStorage.setItem("studentTasks", JSON.stringify(tasks));
    }, [tasks]);

function addTask(title) {
        const newTask = {
            id: crypto.randomUUID(),
            title: title.trim(),
            description: "",
            completed: false
        };
        setTasks(previous => [...previous, newTask]);
    }

function toggleTask(taskId) {
        setTasks(previous =>
            previous.map(task =>
                task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

function deleteTask(taskId) {
        setTasks(previous =>
            previous.filter(task => task.id !== taskId)
        );
    }

function updateTask(taskId, updates) {
        setTasks(previous =>
            previous.map(task =>
                task.id === taskId
                    ? { ...task, ...updates }
                    : task
            )
        );
    }

return (
        <div className="page">
            <main className="app-card">
                <Header />
                <TaskForm onAddTask={addTask} />
                <TaskList
                    tasks={tasks}
                    onToggleTask={toggleTask}
                    onDeleteTask={deleteTask}
                    onUpdateTask={updateTask}
                />
                <TaskSummary tasks={tasks} />
            </main>
        </div>
    );


}

export default App;