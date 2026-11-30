function TaskSummary({ tasks }) {
    const completedCount =
        tasks.filter(task => task.completed).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <footer className="task-summary">
            <span>Total: {tasks.length}</span>
            <span>Completed: {completedCount}</span>
            <span>Pending: {pendingCount}</span>
        </footer>
    );
}

export default TaskSummary;