export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
    return (
      <div className={task.is_completed === 1 ? "todo-item todo-item--completed" : "todo-item"}>
        <input
            type="checkbox"
            checked={task.is_completed === 1}
            onChange={onToggle}
            className="todo-item__checkbox"
          />
        <div className="todo-item__content">
          <div className={task.is_completed === 1 ? "todo-item__title texte-barrer" : "todo-item__title"}>
            {task.title}
          </div>
  
          <div className="todo-item__date">{task.due_date}</div>
        </div>
  
        <div className="todo-item__actions">
          <button
            className="todo-item__button todo-item__button--edit"
            onClick={onEdit}
          >
            Modifier
          </button>
  
          <button
            className="todo-item__button todo-item__button--delete"
            onClick={onDelete}
          >
            Supprimer
          </button>
        </div>
      </div>
    );
  }
  