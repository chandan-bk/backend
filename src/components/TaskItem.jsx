import { useState } from "react";
import TaskUpdateForm from "./TaskUpdateForm.jsx";

function TaskItem({ task, onToggleTask, onDeleteTask, onUpdateTask }) {
    const [isEditing, setIsEditing] = useState(false);

    function handleSave(updates) {
        onUpdateTask(task.id, updates);
        setIsEditing(false);
    }

    return (
        <li className={`task-item ${task.completed ? "completed" : ""}`}>
            <div className="task-item__main">
                <label className="task-label">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleTask(task.id)}
                        aria-label={
                            task.completed
                                ? `Mark ${task.title} incomplete`
                                : `Mark ${task.title} complete`
                        }
                    />
                    <span className="task-item__copy">
                        <span className="task-item__title">{task.title}</span>
                        {task.description && (
                            <span className="task-item__description">
                                {task.description}
                            </span>
                        )}
                    </span>
                </label>

                <div className="task-item__actions">
                    <button
                        className="edit-button"
                        type="button"
                        aria-expanded={isEditing}
                        onClick={() => setIsEditing(editing => !editing)}
                    >
                        {isEditing ? "Cancel" : "Edit"}
                    </button>
                    <button
                        className="delete-button"
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                    >
                        Delete
                    </button>
                </div>
            </div>

            {isEditing && (
                <TaskUpdateForm
                    task={task}
                    onSave={handleSave}
                    onCancel={() => setIsEditing(false)}
                />
            )}
        </li>
    );
}

export default TaskItem;