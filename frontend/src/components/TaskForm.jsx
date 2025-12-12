import React from "react";
import { useTasks } from "../hooks/useTasks";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [title, setTitle] = React.useState("");
  const [dueDate, setDueDate] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask(title, dueDate);

    // Réinitialiser le formulaire
    setTitle("");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
        <div className="todo-form__group">
            <input 
            className="todo-form__input"
            type="text"
            placeholder="Nouvelle tâche"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            />

            <input
            className="todo-form__date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            />

            <button type="submit" className="todo-form__button">
                Ajouter
            </button>
      </div>
    </form>
  );
}
