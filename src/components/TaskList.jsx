import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, onToggleTask, onDeleteTask, onUpdateTask }) {
    if (tasks.length === 0) {
        return (
            <p className="empty-message">
                No tasks yet. Add your first study task above.
            </p>
        );
    }

    return (
        <ul className="task-list">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggleTask={onToggleTask}
                    onDeleteTask={onDeleteTask}
                    onUpdateTask={onUpdateTask}
                />
            ))}
        </ul>
    );
}

export default TaskList;