import { useState } from "react";

function TaskForm({ onAddTask }) {
    const [taskTitle, setTaskTitle] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        const cleanedTitle = taskTitle.trim();
        if (cleanedTitle === "") return;

        onAddTask(cleanedTitle);
        setTaskTitle("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                value={taskTitle}
                onChange={event => setTaskTitle(event.target.value)}
                placeholder="What do you need to do?"
                aria-label="New task"
            />
            <button type="submit">Add task</button>
        </form>
    );
}

export default TaskForm;