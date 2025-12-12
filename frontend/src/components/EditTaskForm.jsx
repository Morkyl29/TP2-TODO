import React from "react";
import { useTasks } from "../hooks/useTasks";

export default function EditTaskForm({ task, onClose }) {
  const { editTask } = useTasks();

  const [title, setTitle] = React.useState(task.title);
  const [dueDate, setDueDate] = React.useState(task.due_date || "");

  const handleSubmit = (event) => {
    event.preventDefault();

    editTask(task.id, title, dueDate);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form edit-form">
      <h2>Modifier la tâche</h2>

      <div className="todo-form__group">
        <input
          type="text"
          className="todo-form__input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <input
          type="date"
          className="todo-form__date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />

        <button type="submit" className="todo-form__button">Enregistrer</button>
        <button
          type="button"
          className="todo-form__button task-form__button--cancel"
          onClick={onClose}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
