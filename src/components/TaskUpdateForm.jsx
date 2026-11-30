import { useState } from "react";

function TaskUpdateForm({ task, onSave, onCancel }) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || "");

    function handleSubmit(event) {
        event.preventDefault();
        const cleanedTitle = title.trim();
        if (!cleanedTitle) return;

        onSave({
            title: cleanedTitle,
            description: description.trim()
        });
    }

    return (
        <form className="task-update-form" onSubmit={handleSubmit}>
            <label className="task-update-form__field">
                <span>Task title</span>
                <input
                    autoFocus
                    required
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    aria-label={`Update title for ${task.title}`}
                />
            </label>
            <label className="task-update-form__field">
                <span>Details</span>
                <textarea
                    rows="3"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    placeholder="Add notes or details (optional)"
                    aria-label={`Update details for ${task.title}`}
                />
            </label>
            <div className="task-update-form__actions">
                <button className="save-button" type="submit">
                    Save changes
                </button>
                <button
                    className="cancel-button"
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default TaskUpdateForm;
